# frozen_string_literal: true

# The Chinese pages under /zh/ (docs/adr/0003). _data/zh/*.yml maps English text to Chinese text.
# - site.data["in_zh"] is site.data with every text on the map translated; _includes/lang.html picks it.
# - {{ "Some text" | t }} translates a text of a template. app.js does the same with T().
# A text without a translation stays English, so a change to a tool never breaks a page.
module Roadmap
  module Chinese
    # The fields people read. Ids, URLs and numbers are left alone.
    FIELDS = %w[name title blurb tagline note cat cats fam_name what day label help explain short low high
                goal skills text tip about seeded].freeze
    # Texts kept by an id: licenses.oss, about.java-engineer.
    KEYED = %w[licenses about].freeze
    # Lists of products and skills: their names are proper names, "Task" or "Port" are not words to translate.
    PROPER = %w[tools skill_list findings].freeze
    PARTS = %w[families rubric journeys roles skill_categories meta market github cmd skill_evals tools skill_list findings].freeze
    PAGES = %w[about.html findings.html badges.html].freeze

    def self.words(site)
      zh = site.data["zh"] || {}
      zh.reject { |file, _| file == "ui" }.values.reduce({}, :merge)
    end

    def self.translate(value, words, skip, key = nil, parent = nil)
      case value
      when Hash then value.to_h { |k, v| [k, translate(v, words, skip, k, key)] }
      when Array then value.map { |v| translate(v, words, skip, key, parent) }
      when String
        read = FIELDS.include?(key) || KEYED.include?(parent)
        read && key != skip ? words.fetch(value, value) : value
      else value
      end
    end

    # People also search in English, so the English text stays next to the Chinese one.
    def self.add_english(data, site)
      names = site.data["families"].to_h { |f| [f["id"], f["name"]] }
      data["tools"].each { |fam, list| list.each_with_index { |t, i| o = site.data["tools"][fam][i]; t["en"] = "#{o['cat']} #{o['tagline']} #{names[fam]}" } }
      data["roles"]["roles"].each_with_index { |r, i| o = site.data["roles"]["roles"][i]; r["en"] = "#{o['name']} #{o['what']}" }
      data["skill_list"].each_with_index { |s, i| s["en"] = site.data["skill_list"][i]["what"] }
      data["families"].each_with_index { |f, i| f["cats_en"] = site.data["families"][i]["cats"] }
    end
  end

  # The data as the templates read it. A drop, not a hash: Liquid measures every hash it assigns, all the way down,
  # and that made the build six times slower.
  class DataDrop < Liquid::Drop
    def initialize(data)
      super()
      @data = data
    end

    def liquid_method_missing(part)
      @data[part]
    end
  end

  # After findings.rb and SkillData, whose lists are translated too.
  class ChineseData < Jekyll::Generator
    safe true
    priority :low

    def generate(site)
      words = Chinese.words(site)
      data = Chinese::PARTS.to_h do |part|
        [part, Chinese.translate(site.data[part], words, Chinese::PROPER.include?(part) ? "name" : nil)]
      end
      Chinese.add_english(data, site)
      site.data["in_en"] = DataDrop.new(site.data)
      site.data["in_zh"] = DataDrop.new(data)
      Chinese::PAGES.each do |name|
        page = Jekyll::Page.new(site, site.source, "", name)
        page.data["lang"] = "zh"
        page.data["permalink"] = "/zh#{page.data['permalink']}"
        site.pages << page
      end
    end
  end

  module ChineseFilter
    def t(text)
      return text unless @context.registers[:page]["lang"] == "zh"

      (@context.registers[:site].data.dig("zh", "ui") || {}).fetch(text, text)
    end
  end
end

Liquid::Template.register_filter(Roadmap::ChineseFilter)
