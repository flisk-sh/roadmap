#!/usr/bin/env ruby
# frozen_string_literal: true

# Writes the list of tools in README.md, between the two "tools" comments, from _data/. Needs Ruby and nothing else.
#   ruby scripts/build-readme.rb          write README.md
#   ruby scripts/build-readme.rb --check  exit 1 when README.md is not what this script would write
# The job "readme" in .github/workflows/site.yml runs it on main, so a contributor never has to (docs/adr/0004).
require "json"
require "yaml"

ROOT = ENV.fetch("ROADMAP_ROOT", File.expand_path("..", __dir__))
README = File.join(ROOT, "README.md")
START = "<!-- tools:start (made by scripts/build-readme.rb, do not change it here) -->"
STOP = "<!-- tools:end -->"

def data(path)
  YAML.load_file(File.join(ROOT, "_data", path))
end

# GitHub's address for a heading: lowercase, punctuation dropped, each space a hyphen.
def anchor(heading)
  "##{heading.downcase.gsub(/[^\p{L}\p{N}\s_-]/, '').gsub(/\s/, '-')}"
end

def cell(text)
  text.to_s.gsub(/[\\|\[\]*_`<>]/) { |c| "\\#{c}" }
end

# 36939 is 36.9k: precise enough to compare, and a week without news does not change the file.
def stars(count)
  return count.to_s if count < 1000

  k = (count / 1000.0).round(1)
  "#{k >= 100 || k == k.to_i ? k.round : k}k"
end

def by_name(tools)
  tools.sort_by { |t| [t["name"].downcase, t["id"]] }
end

config = YAML.load_file(File.join(ROOT, "_config.yml"))
repo_url = config.fetch("repo_url")
site = config.fetch("url")
families = data("families.yml")
rubric = data("rubric.yml")
rings = rubric["rings"].to_h { |r| [r["id"], r["label"]] }
signals = JSON.parse(File.read(File.join(ROOT, "_data/github.json")))["tools"]
lists = families.to_h { |f| [f["id"], data("tools/#{f['id']}.yml")] }

table = lambda do |tools|
  rows = by_name(tools).map do |t|
    count = signals.dig(t["id"], "stars")
    star = count && t["repo"] ? "[#{stars(count)}](https://github.com/#{t['repo']})" : ""
    "| [#{cell(t['name'])}](#{t['url'].gsub('|', '%7C').gsub('(', '%28').gsub(')', '%29')}) | #{cell(t['tagline'])} | #{rubric['licenses'][t['license']]} | #{star} | #{rings[t['ring']]} |"
  end
  ["| Tool | What it is | License | Stars | Our advice |", "| --- | --- | --- | ---: | --- |", *rows].join("\n")
end

total = lists.values.sum(&:size)
out = []
out << "**#{total} tools in #{families.size} topics:** #{families.map { |f| "[#{f['name']}](#{anchor(f['name'])}) (#{lists[f['id']].size})" }.join(' · ')}"

families.each do |f|
  tools = lists[f["id"]]
  hold, live = tools.partition { |t| t["ring"] == "hold" }
  out << "## #{f['name']}"
  out << "#{f['blurb']} [Add a tool here](#{repo_url}/edit/main/_data/tools/#{f['id']}.yml) · [See them on the radar](#{site}/radar/#{f['id']}/)"
  f["cats"].each do |cat|
    in_cat = live.select { |t| t["cat"] == cat }
    next if in_cat.empty?

    out << "### #{cat}"
    out << table.call(in_cat)
  end
  next if hold.empty?

  out << "<details>\n<summary>Avoid for now: #{by_name(hold).map { |t| t['name'].gsub('&', '&amp;') }.join(', ')}</summary>\n\n#{table.call(hold)}\n\n</details>"
end

old = File.read(README, encoding: "UTF-8")
head, rest = old.split(START, 2)
tail = rest&.split(STOP, 2)&.last
abort "README.md: the lines '#{START}' and '#{STOP}' must both be there" unless tail && rest.include?(STOP)
new = "#{head}#{START}\n\n#{out.join("\n\n")}\n\n#{STOP}#{tail}"

if ARGV.include?("--check")
  abort "README.md is behind _data/. Run: ruby scripts/build-readme.rb" unless new == old
  puts "OK: README.md lists #{total} tools"
else
  File.write(README, new)
  puts "README.md lists #{total} tools"
end
