# frozen_string_literal: true

require "fileutils"
require "json"
require "minitest/autorun"
require "open3"
require "rbconfig"
require "tmpdir"
require "yaml"

class FetchGithubTest < Minitest::Test
  FAKE_HTTP = <<~'RUBY'
    require "json"
    require "net/http"
    require "time"

    def Time.now
      Time.utc(2026, 12, 6, 9, 0, 0)
    end

    module Fixture
      LOCK = Mutex.new
      Response = Struct.new(:code, :body, :headers) do
        def [](name)
          headers[name]
        end
      end

      def self.record(line)
        LOCK.synchronize { File.open(ENV.fetch("ROADMAP_HTTP_LOG"), "a") { |f| f.puts(line) } }
      end

      def request(req)
        path = req.path
        Fixture.record("request #{path}")
        case path
        when "/repos/demo/moved"
          Response.new("301", "", { "location" => "https://api.github.com/repos/demo/renamed" })
        when "/repos/demo/missing", "/repos/demo/no-release/releases/latest"
          Response.new("404", "", {})
        when "/repos/demo/temporarily-unavailable/releases/latest"
          Response.new("503", "", {})
        when "/repos/demo/denied"
          Response.new("403", "", { "x-ratelimit-remaining" => "200" })
        when "/repos/demo/limited"
          Response.new("403", "", { "x-ratelimit-remaining" => "0" })
        when %r{/releases/latest\z}
          Response.new("200", { published_at: "2026-12-01", tag_name: "v1.2.3" }.to_json, {})
        else
          Response.new("200", { stargazers_count: path.length, archived: false, pushed_at: "2026-12-02" }.to_json, {})
        end
      end
    end

    class << Net::HTTP
      def start(host, _port, **options)
        raise "unexpected destination #{host}" unless host == "api.github.com" && options[:use_ssl]
        Fixture.record("open")
        yield Object.new.extend(Fixture)
      ensure
        Fixture.record("close")
      end
    end
  RUBY

  def fixture(names, skill_names)
    Dir.mktmpdir("roadmap signals ") do |root|
      scripts = File.join(root, "scripts")
      data = File.join(root, "_data")
      FileUtils.mkdir_p([scripts, File.join(data, "tools"), File.join(data, "skills")])
      FileUtils.cp(File.expand_path("../scripts/fetch-github.rb", __dir__), scripts)
      stub = File.join(root, "http-fixture.rb")
      File.write(stub, FAKE_HTTP)
      log = File.join(root, "requests.log")
      output = File.join(root, "workflow-output.txt")
      tools = names.map { |name| { "id" => name, "repo" => "demo/#{name}" } }
      skills = skill_names.map { |name| { "source" => "demo/#{name}" } }
      File.write(File.join(data, "tools", "tools.yml"), tools.to_yaml)
      File.write(File.join(data, "skills", "skills.yml"), skills.to_yaml)
      [File.join(data, "github.json"), File.join(data, "skill_repos.json")].each do |file|
        File.write(file, "previous snapshot\n")
      end

      env = { "GITHUB_TOKEN" => "fixture", "GITHUB_OUTPUT" => output, "ROADMAP_HTTP_LOG" => log }
      stdout, stderr, status = Open3.capture3(env, RbConfig.ruby, "-r", stub, File.join(scripts, "fetch-github.rb"))
      assert File.exist?(log), stderr
      yield data, File.readlines(log, chomp: true), output, stdout, stderr, status
    end
  end

  def test_preserves_exact_snapshot_order_and_reuses_connections
    names = %w[long moved no-release missing short a bb ccc dddd eeeee ffffff ggggggg]
    skills = %w[short alpha beta gamma delta short]
    fixture(names, skills) do |data, log, output, _stdout, _stderr, status|
      assert status.success?
      tool_data = names.reject { |name| name == "missing" }.to_h do |name|
        repo_path = "/repos/demo/#{name == "moved" ? "renamed" : name}"
        row = { "stars" => repo_path.length, "archived" => false, "pushed" => "2026-12-02" }
        row["release"] = name == "no-release" ? nil : "2026-12-01"
        row["version"] = name == "no-release" ? nil : "v1.2.3"
        [name, row]
      end
      skill_data = skills.uniq.to_h do |name|
        ["demo/#{name}", { "stars" => "/repos/demo/#{name}".length, "archived" => false, "pushed" => "2026-12-02" }]
      end
      fetched = "2026-12-06T09:00:00Z"
      assert_equal JSON.pretty_generate({ "fetched" => fetched, "tools" => tool_data }) + "\n", File.read(File.join(data, "github.json"))
      assert_equal JSON.pretty_generate({ "fetched" => fetched, "repos" => skill_data }) + "\n", File.read(File.join(data, "skill_repos.json"))

      active = 0
      peak = 0
      log.each do |event|
        active += 1 if event == "open"
        active -= 1 if event == "close"
        peak = [peak, active].max
      end
      assert_equal 0, active
      assert_operator peak, :<=, 4
      assert_operator log.count("open"), :<=, 8
      assert_includes File.read(output), "cacheable=true"
    end
  end

  def test_can_cache_healthy_results_when_one_repo_is_denied
    fixture(%w[denied healthy], %w[denied healthy]) do |data, _log, output, _stdout, _stderr, status|
      assert status.success?
      assert_equal ["healthy"], JSON.parse(File.read(File.join(data, "github.json")))["tools"].keys
      assert_equal ["demo/healthy"], JSON.parse(File.read(File.join(data, "skill_repos.json")))["repos"].keys
      assert_includes File.read(output), "cacheable=true"
    end
  end

  def test_does_not_cache_when_a_nonempty_catalog_returns_no_data
    fixture(%w[denied], %w[denied]) do |_data, _log, output, _stdout, _stderr, status|
      assert status.success?
      refute File.exist?(output)
    end
  end

  def test_does_not_cache_a_partial_snapshot_after_a_server_error
    fixture(%w[temporarily-unavailable], []) do |data, _log, output, _stdout, _stderr, status|
      assert status.success?
      tool = JSON.parse(File.read(File.join(data, "github.json")))["tools"]["temporarily-unavailable"]
      assert_nil tool["release"]
      refute File.exist?(output)
    end
  end

  def test_rate_limit_does_not_replace_or_cache_existing_snapshots
    fixture(%w[limited], []) do |data, _log, output, _stdout, stderr, status|
      assert status.success?
      assert_match(/rate limit/i, stderr)
      assert_equal "previous snapshot\n", File.read(File.join(data, "github.json"))
      assert_equal "previous snapshot\n", File.read(File.join(data, "skill_repos.json"))
      refute File.exist?(output)
    end
  end
end
