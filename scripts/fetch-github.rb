#!/usr/bin/env ruby
# frozen_string_literal: true

# Fetches live signals for every tool with a repo and every skill source. CI caches the completed
# snapshots for the current week and catalog, so a warm pull request does not call GitHub.
#   GITHUB_TOKEN=... ruby scripts/fetch-github.rb
require "json"
require "net/http"
require "time"
require "yaml"

ROOT = File.expand_path("..", __dir__)
OUT = File.join(ROOT, "_data/github.json")
TOKEN = ENV["GITHUB_TOKEN"].to_s
API = URI("https://api.github.com")
WORKERS = 4
RateLimited = Class.new(StandardError)

def get(http, uri, hops = 0)
  req = Net::HTTP::Get.new(uri)
  req["Accept"] = "application/vnd.github+json"
  req["User-Agent"] = "flisk-roadmap"
  req["Authorization"] = "Bearer #{TOKEN}"
  res = http.request(req)
  code = res.code.to_i
  if code == 429 || (code == 403 && (res["retry-after"] || res["x-ratelimit-remaining"] == "0" || /rate limit/i.match?(res.body)))
    raise RateLimited, "GitHub rate limit (HTTP #{code}); keeping the previous snapshots."
  end

  # The connection is only for GitHub's API. Renamed repositories redirect within this origin.
  if [301, 302, 307].include?(code) && res["location"] && hops < 3
    target = URI.join(uri, res["location"])
    return get(http, target, hops + 1) if target.is_a?(URI::HTTPS) && target.host == API.host && target.port == API.port
  end
  [code, code == 200 ? JSON.parse(res.body) : nil]
end

def fetch_in_order(items)
  return [] if items.empty?

  limited = Queue.new
  chunk_size = (items.length + WORKERS - 1) / WORKERS
  jobs = items.each_slice(chunk_size).map do |chunk|
    Thread.new do
      Net::HTTP.start(API.host, API.port, use_ssl: true, open_timeout: 10, read_timeout: 20) do |http|
        fetch = lambda do |path|
          raise RateLimited, "GitHub collection already stopped." unless limited.empty?
          get(http, URI.join(API, path))
        end
        chunk.map { |item| yield item, fetch }
      end
    rescue RateLimited => error
      limited << error
      []
    end
  end
  results = jobs.flat_map(&:value)
  raise limited.pop unless limited.empty?

  results
end

def metadata(repo)
  { "stars" => repo["stargazers_count"], "archived" => repo["archived"], "pushed" => repo["pushed_at"] }
end

# GitHub can deny access to individual repositories even while the rest of the catalog is readable.
def cacheable?(code)
  [200, 403, 404, 410, 451].include?(code)
end

if TOKEN.empty?
  warn "GITHUB_TOKEN is not set; keeping #{File.basename(OUT)} as it is."
  exit 0
end

begin
  tools = Dir[File.join(ROOT, "_data/tools/*.yml")].flat_map { |f| YAML.load_file(f) }.select { |tool| tool["repo"] }
  start = Process.clock_gettime(Process::CLOCK_MONOTONIC)
  tool_rows = fetch_in_order(tools) do |tool, fetch|
    code, repo = fetch.call("/repos/#{tool['repo']}")
    release_code, release = fetch.call("/repos/#{tool['repo']}/releases/latest") if code == 200
    [tool, code, repo, release_code, release]
  end
  tool_elapsed = Process.clock_gettime(Process::CLOCK_MONOTONIC) - start
  out = {}
  failed = 0
  cacheable = true
  tool_rows.each do |tool, code, repo, release_code, release|
    cacheable &&= cacheable?(code) && (release_code.nil? || cacheable?(release_code))
    if code != 200
      failed += 1
      warn "#{tool['id']}: #{tool['repo']} answered #{code}"
      next
    end
    out[tool["id"]] = metadata(repo).merge("release" => release && release["published_at"], "version" => release && release["tag_name"])
  end
  out = { "fetched" => Time.now.utc.iso8601, "tools" => out }

  sources = Dir[File.join(ROOT, "_data/skills/*.yml")].flat_map { |f| YAML.load_file(f) || [] }.map { |s| s["source"] }.compact.uniq
  start = Process.clock_gettime(Process::CLOCK_MONOTONIC)
  skill_rows = fetch_in_order(sources) do |source, fetch|
    [source, *fetch.call("/repos/#{source}")]
  end
  skill_elapsed = Process.clock_gettime(Process::CLOCK_MONOTONIC) - start
  repos = {}
  skill_rows.each do |source, code, repo|
    cacheable &&= cacheable?(code)
    next warn("skill source #{source}: #{code}") unless code == 200

    repos[source] = metadata(repo)
  end

  File.write(OUT, JSON.pretty_generate(out) + "\n")
  File.write(File.join(ROOT, "_data/skill_repos.json"), JSON.pretty_generate({ "fetched" => Time.now.utc.iso8601, "repos" => repos }) + "\n")
  puts format("%d tool repos fetched in %.1fs, %d failed", out["tools"].size, tool_elapsed, failed)
  puts format("%d skill repos fetched in %.1fs", repos.size, skill_elapsed)
  has_tool_data = tools.empty? || !out["tools"].empty?
  has_skill_data = sources.empty? || !repos.empty?
  if cacheable && has_tool_data && has_skill_data && ENV["GITHUB_OUTPUT"]
    File.open(ENV["GITHUB_OUTPUT"], "a") { |file| file.puts "cacheable=true" }
  end
rescue RateLimited => error
  warn error.message
end
