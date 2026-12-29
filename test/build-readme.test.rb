# frozen_string_literal: true

require "fileutils"
require "minitest/autorun"
require "open3"
require "rbconfig"
require "tmpdir"

class BuildReadmeTest < Minitest::Test
  REPO = File.expand_path("..", __dir__)
  SCRIPT = File.join(REPO, "scripts/build-readme.rb")

  def setup
    @root = Dir.mktmpdir
    %w[README.md _config.yml _data].each { |f| FileUtils.cp_r(File.join(REPO, f), @root) }
  end

  def teardown
    FileUtils.remove_entry(@root)
  end

  def run_script(*args)
    Open3.capture2e({ "ROADMAP_ROOT" => @root }, RbConfig.ruby, SCRIPT, *args)
  end

  def readme
    File.read(File.join(@root, "README.md"), encoding: "UTF-8")
  end

  def add_tool(ring: "adopt")
    File.open(File.join(@root, "_data/tools/foundations.yml"), "a") do |f|
      f.puts "", "- {id: aaa-pipe, name: AAA | Pipe, sym: Zzq, cat: Package managers, tagline: Uses a | sign, url: 'https://example.com/a', license: oss, ring: #{ring}, evidence: 'https://example.com'}"
    end
  end

  def test_every_tool_is_listed_once
    out, status = run_script
    assert status.success?, out
    tools = Dir[File.join(REPO, "_data/tools/*.yml")].sum { |f| File.read(f).scan(/^- id:/).size }
    assert_equal tools, readme.lines.count { |l| l.match?(/\A\| \[/) }
    assert_includes readme, "**#{tools} tools in 8 topics:**"
  end

  def test_a_new_tool_makes_the_check_fail_until_the_list_is_written
    run_script
    assert run_script("--check").last.success?
    add_tool
    refute run_script("--check").last.success?
    run_script
    assert run_script("--check").last.success?
    assert_includes readme, "| [AAA \\| Pipe](https://example.com/a) | Uses a \\| sign | Open source |  | Adopt |"
  end

  def test_a_tool_on_hold_is_folded_away
    add_tool(ring: "hold")
    run_script
    topic = readme[/^## Package & build$.*?^## Containers/m]
    assert_operator topic.index("AAA \\| Pipe"), :>, topic.index("<details>")
  end

  def test_the_text_around_the_list_stays
    before = readme
    run_script
    assert_equal before.split("<!-- tools:start").first, readme.split("<!-- tools:start").first
    assert_equal before.split("<!-- tools:end -->").last, readme.split("<!-- tools:end -->").last
  end

  def test_a_readme_without_the_marks_is_refused
    File.write(File.join(@root, "README.md"), "# Nothing here\n")
    out, status = run_script
    refute status.success?
    assert_includes out, "tools:start"
    assert_equal "# Nothing here\n", readme
  end

  def test_links_to_topics_reach_their_headings
    run_script
    headings = readme.scan(/^## (.+)$/).flatten.map { |h| "##{h.downcase.gsub(/[^a-z0-9\s-]/, '').tr(' ', '-')}" }
    readme[/^\*\*\d+ tools in.*$/].scan(/\((#[^)]+)\)/).flatten.each { |a| assert_includes headings, a }
  end
end
