#!/usr/bin/env ruby
# frozen_string_literal: true

# Checks _data/zh/, the Chinese texts of the pages under /zh/ (docs/adr/0003).
#   ruby scripts/check-chinese.rb
# Fails when a text of a template or of app.js has no Chinese, when a {placeholder} got lost, or when a translation
# holds markup it should not. A tool, role or skill without Chinese is only listed: it shows in English until
# somebody translates it, so nobody needs Chinese to edit the map.
require "yaml"

ROOT = File.expand_path("..", __dir__)
Encoding.default_external = Encoding::UTF_8
read = ->(path) { File.read(File.join(ROOT, path)) }
load = ->(path) { YAML.load_file(File.join(ROOT, path)) }
errors = []

files = Dir[File.join(ROOT, "_data/zh/*.yml")].to_h { |f| [File.basename(f, ".yml"), YAML.load_file(f)] }
ui = files.delete("ui")
words = files.values.reduce({}, :merge)

# Texts of the templates, with either kind of quote, and of app.js.
Dir[File.join(ROOT, "{*.html,_layouts/*.html,_includes/*.html}")].each do |f|
  File.read(f).scan(/"([^"]+)" \| t\b|'([^']+)' \| t\b/).flatten.compact.each do |text|
    errors << "#{File.basename(f)}: no Chinese in ui.yml for #{text.inspect}" unless ui.key?(text)
  end
end
app = read.call("assets/js/app.js")
calls = app.scan(/\bT\("((?:[^"\\]|\\.)*)"/).flatten
# Texts that app.js keeps in a list or an object and looks up later.
later = %w[ASK_EXAMPLES LEVELS SCAN_LEVEL_LABEL].flat_map { |n| app[/var #{n} = \[(.*?)\];/m, 1].scan(/"([^"]+)"/).flatten }
later += app[/var FL_LABEL = \{(.*?)\};/, 1].scan(/: "([^"]+)"/).flatten
(calls + later).uniq.each { |text| errors << "app.js: no Chinese in ui.yml for #{text.inspect}" unless ui.key?(text) }
config = load.call("_config.yml")
%w[home_title tagline description].each { |k| errors << "_config.yml #{k}: no Chinese in ui.yml" unless ui.key?(config[k].strip) }

ui.merge(words).each do |en, zh|
  errors << "#{en.inspect}: the translation is empty" if zh.to_s.strip.empty?
  errors << "#{en.inspect}: the {placeholders} differ" unless en.scan(/\{\w+\}|\[\w+\]/).sort == zh.to_s.scan(/\{\w+\}|\[\w+\]/).sort
end
# The pages print these unescaped, like the English ones (scripts/check-data.rb).
words.each { |en, zh| errors << "#{en.inspect}: the translation must not contain < > or a double quote" if zh.to_s.match?(/[<>"]/) }

# What the map says in English and not yet in Chinese.
said = []
walk = lambda do |value, key, parent|
  case value
  when Hash then value.each { |k, v| walk.call(v, k, key) }
  when Array then value.each { |v| walk.call(v, key, parent) }
  when String then said << value if (%w[title blurb tagline note cat what day label help explain short low high goal skills text tip about seeded].include?(key) || %w[licenses about].include?(parent))
  end
end
%w[families rubric journeys roles skill_categories meta market/published].each { |f| walk.call(load.call("_data/#{f}.yml"), nil, nil) }
Dir[File.join(ROOT, "_data/tools/*.yml")].each { |f| walk.call(YAML.load_file(f), nil, nil) }
Dir[File.join(ROOT, "_data/skills/*.yml")].each { |f| said.concat(YAML.load_file(f).map { |s| s["what"] }) }
missing = said.uniq.reject { |text| words.key?(text) }

if errors.empty?
  puts "OK: #{ui.size} interface texts and #{words.size} texts of the map in Chinese"
  puts "#{missing.size} text(s) of the map are still in English on /zh/:", missing.map { |m| "  #{m}" } unless missing.empty?
else
  puts errors, "#{errors.size} problem(s)"
  exit 1
end
