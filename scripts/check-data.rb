#!/usr/bin/env ruby
# frozen_string_literal: true

# Checks the data in _data/ before the site is built. Needs Ruby 2.6 or newer and nothing else.
#   ruby scripts/check-data.rb          structure, ids, symbols, criteria, journey references
#   ruby scripts/check-data.rb --stats  also print counts per family and ring
require "json"
require "yaml"

ROOT = File.expand_path("..", __dir__)
def load(path)
  YAML.load_file(File.join(ROOT, path))
end

families = load("_data/families.yml")
rubric = load("_data/rubric.yml")
journeys = load("_data/journeys.yml")

errors = []
dx_ids = rubric["dx"]["criteria"].map { |c| c["id"] }
parity_ids = rubric["parity"]["criteria"].map { |c| c["id"] }
rings = rubric["rings"].map { |r| r["id"] }
licenses = rubric["licenses"].keys
ids = {}
syms = {}
counts = Hash.new { |h, k| h[k] = Hash.new(0) }

families.each do |fam|
  path = "_data/tools/#{fam['id']}.yml"
  unless File.exist?(File.join(ROOT, path))
    errors << "#{path}: missing"
    next
  end
  tools = load(path)
  errors << "#{path}: must be a list" unless tools.is_a?(Array)
  Array(tools).each_with_index do |t, i|
    at = "#{path}[#{i}] #{t['id'] || '?'}"
    %w[id name sym cat tagline url license ring evidence].each do |k|
      errors << "#{at}: missing #{k}" if t[k].to_s.strip.empty?
    end
    errors << "#{at}: id must be kebab-case" unless t["id"].to_s.match?(/\A[a-z0-9]+(-[a-z0-9]+)*\z/)
    errors << "#{at}: duplicate id (also in #{ids[t['id']]})" if ids[t["id"]]
    ids[t["id"]] = path
    errors << "#{at}: sym must be a capital and one or two lowercase letters or digits, like Fl or Cln" unless t["sym"].to_s.match?(/\A[A-Z][a-z0-9]{1,2}\z/)
    errors << "#{at}: sym #{t['sym']} already used by #{syms[t['sym']]}" if syms[t["sym"]]
    syms[t["sym"]] = t["id"]
    errors << "#{at}: cat '#{t['cat']}' is not one of #{fam['cats'].join(', ')}" unless fam["cats"].include?(t["cat"])
    errors << "#{at}: tagline over 60 characters" if t["tagline"].to_s.length > 60
    errors << "#{at}: note over 120 characters" if t["note"].to_s.length > 120
    %w[url evidence].each do |k|
      errors << "#{at}: #{k} must start with https://" unless t[k].to_s.start_with?("https://")
    end
    # The Liquid pages print these values unescaped (href="{{ t.url }}", {{ t.tagline }}), so a
    # community edit must not be able to carry markup or close an attribute.
    %w[url evidence].each do |k|
      errors << "#{at}: #{k} must not contain quotes, < > or spaces" if t[k].to_s.match?(/["'<>\s]/)
    end
    t.each { |k, v| errors << "#{at}: #{k} must not contain < or >" if v.is_a?(String) && v.match?(/[<>]/) }
    errors << "#{at}: repo must look like owner/name" if t["repo"] && !t["repo"].match?(%r{\A[\w.-]+/[\w.-]+\z})
    errors << "#{at}: license must be one of #{licenses.join(', ')}" unless licenses.include?(t["license"])
    errors << "#{at}: ring must be one of #{rings.join(', ')}" unless rings.include?(t["ring"])
    Array(t["dx"]).each { |c| errors << "#{at}: unknown dx criterion #{c}" unless dx_ids.include?(c) }
    Array(t["parity"]).each { |c| errors << "#{at}: unknown parity criterion #{c}" unless parity_ids.include?(c) }
    counts[fam["id"]][t["ring"]] += 1
  end
end

# A logo file must belong to a tool, so a renamed tool does not leave an orphan behind.
card_skills = load("_data/market/skills.yml")
skill_logos = card_skills.values.map { |s| s["logo"] }.compact
card_skills.each do |name, s|
  errors << "market skill #{name}: unknown tool #{s['tool']}" if s["tool"] && !ids[s["tool"]]
  errors << "market skill #{name}: unknown family #{s['fam']}" unless s["tool"] || File.exist?(File.join(ROOT, "_data/tools/#{s['fam']}.yml"))
  errors << "market skill #{name}: no file for #{s['logo']}" if s["logo"] && Dir[File.join(ROOT, "assets/logos/#{s['logo']}.{svg,png}")].empty?
end
Dir[File.join(ROOT, "assets/logos/*.{svg,png}")].each do |f|
  id = File.basename(f).sub(/\.(svg|png)\z/, "")
  errors << "assets/logos/#{File.basename(f)}: no tool with id #{id}" unless ids[id] || skill_logos.include?(id)
end

level_ids = journeys["levels"].map { |l| l["id"] }
journeys["levels"].each do |l|
  st = l.dig("flisk", "status")
  errors << "journeys level #{l['id']}: flisk.status must be yes, partial or soon" unless %w[yes partial soon].include?(st)
end
journeys["levels"].each do |l|
  Array(l["learn"]).each do |item|
    errors << "journeys level #{l['id']}: each learn entry needs a label" if item["label"].to_s.strip.empty?
    errors << "journeys level #{l['id']}: learn url must start with https:// and hold no quotes, < > or spaces" unless item["url"].to_s.match?(%r{\Ahttps://[^"'<>\s]+\z})
  end
end
journeys["tracks"].each do |tr|
  (tr["stops"] || {}).each do |lid, stop|
    errors << "journeys #{tr['id']}: unknown level #{lid}" unless level_ids.include?(lid)
    (Array(stop["main"]) + Array(stop["side"])).each do |tid|
      errors << "journeys #{tr['id']}/#{lid}: unknown tool id #{tid}" unless ids[tid]
    end
  end
end

# Roles: every tool a role names must exist, in a known group.
roles = load("_data/roles.yml") || {}
group_ids = Array(roles["groups"]).map { |g| g["id"] }
course_ids = Array(roles["courses"]).map { |c| c["id"] }
Array(roles["courses"]).each do |c|
  errors << "roles course #{c['id'].inspect}: id must be the lowercase id in its learn.flisk.si address" unless c["id"].to_s.match?(/\A[a-z0-9-]+\z/)
  errors << "roles course #{c['id']}: no title" if c["title"].to_s.strip.empty?
end
Array(roles["roles"]).each do |r|
  errors << "roles #{r['id']}: unknown group #{r['group']}" unless group_ids.include?(r["group"])
  (Array(r["core"]) + Array(r["daily"]) + Array(r["nice"])).each do |tid|
    errors << "roles #{r['id']}: unknown tool id #{tid}" unless ids[tid]
  end
  Array(r["learn"]).each { |cid| errors << "roles #{r['id']}: unknown course id #{cid}" unless course_ids.include?(cid) }
  errors << "roles #{r['id']}: at most three courses" if Array(r["learn"]).size > 3
  # Key tools set the role apart in the portfolio's role fit, so each one must be in the role's own loadout.
  loadout = Array(r["core"]) + Array(r["daily"]) + Array(r["nice"])
  errors << "roles #{r['id']}: no key tools" if Array(r["key"]).empty?
  Array(r["key"]).each do |tid|
    errors << "roles #{r['id']}: key tool #{tid} is not in its core, daily or nice list" unless loadout.include?(tid)
  end
end

# What job ads ask for: every counted role has every place, and a published number names its page and its day.
market = load("_data/market/published.yml")
counted = JSON.parse(File.read(File.join(ROOT, "_data/market/counted.json")))
role_ids = Array(roles["roles"]).map { |r| r["id"] }
place_ids = market["places"].map { |p| p["id"] }
(counted["roles"].keys + market["roles"].keys + market["about"].keys).uniq.each { |rid| errors << "market: unknown role #{rid}" unless role_ids.include?(rid) }
(market["roles"].keys + market["about"].keys).uniq.each { |rid| errors << "market #{rid}: published but not counted" unless counted["roles"][rid] }
counted["roles"].each { |rid, places| place_ids.each { |p| errors << "market #{rid}: #{p} is not counted" unless places[p] } }
market["roles"].each do |rid, places|
  places.each do |pid, e|
    at = "market #{rid}/#{pid}"
    errors << "#{at}: unknown place" unless place_ids.include?(pid)
    errors << "#{at}: url must start with https:// and hold no quotes, < > or spaces" unless e["url"].to_s.match?(%r{\Ahttps://[^"'<>\s]+\z})
    errors << "#{at}: read must be a day like \"2026-12-28\"" unless e["read"].to_s.match?(/\A\d{4}-\d\d-\d\d\z/)
    errors << "#{at}: unit must be ads or employers" unless %w[ads employers].include?(e["unit"])
    errors << "#{at}: n must be at least #{market['least']}" unless e["n"].to_i >= market["least"]
    errors << "#{at}: every skill needs a whole percentage from 1 to 100" unless e["skills"].is_a?(Hash) && e["skills"].values.all? { |v| v.is_a?(Integer) && v.between?(1, 100) }
  end
end

# Skills: unique ids, known categories, and a full test for each (2 should, 1 near, a first step).
cat_ids = (load("_data/skill_categories.yml") || []).map { |c| c["id"] }
skill_ids = {}
Dir[File.join(ROOT, "_data/skills/*.yml")].sort.each do |f|
  (YAML.load_file(f) || []).each do |sk|
    at = "#{File.basename(f)} #{sk['id']}"
    errors << "#{at}: duplicate skill id" if skill_ids[sk["id"]]
    skill_ids[sk["id"]] = true
    errors << "#{at}: unknown category #{sk['cat']}" unless cat_ids.include?(sk["cat"])
    errors << "#{at}: source must look like owner/name" unless sk["source"].to_s.match?(%r{\A[\w.-]+/[\w.-]+\z})
    errors << "#{at}: path must not contain quotes, < > or spaces" if sk["path"].to_s.match?(/["'<>\s]/)
    sk.each { |k, v| errors << "#{at}: #{k} must not contain < or >" if v.is_a?(String) && v.match?(/[<>]/) }
    e = sk["eval"] || {}
    errors << "#{at}: eval needs 2 should, 1 near and a first_step" unless Array(e["should"]).size == 2 && e["near"] && e["first_step"]
  end
end

if ARGV.include?("--stats")
  total = counts.values.sum { |h| h.values.sum }
  puts "#{total} tools"
  counts.each { |fam, h| puts format("  %-14s %3d  %s", fam, h.values.sum, rings.map { |r| "#{r} #{h[r]}" }.join(", ")) }
end

if errors.empty?
  puts "OK: #{ids.size} tools, #{families.size} families, #{journeys['tracks'].size} journey tracks, #{Array(roles['roles']).size} roles, #{skill_ids.size} skills"
else
  puts errors
  puts "#{errors.size} problem(s)"
  exit 1
end
