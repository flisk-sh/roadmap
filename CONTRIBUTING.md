# Contributing

This map is a wiki in a Git repo. Fixes are welcome from anyone, including the makers of the tools on it.

## Fix a tool

1. Find the tool in `_data/tools/<family>.yml` (the tooltip's **Edit** link opens the right file).
2. Change what is wrong. To move a dot on the Compass, add or remove criterion ids in `dx` (easy to use?) or `parity` (made for big, real systems?). To change its ring, change `ring` and `evidence`.
3. Say why in the pull request, with a link: docs, a release page, a changelog.

## What counts as a DevEx tool

This map is about developer experience, not every developer tool. A tool belongs here if it sits in a developer's own loop (you run it, or it runs for you, while you build, test, debug or ship a project from your machine) and is worth considering for local development in a real project. In practice: it can be judged on the `dx` and `parity` criteria in `_data/rubric.yml`, such as how it starts, how fast it gives feedback, what its docs and diagnostics are like.

Frameworks and ORMs count when they come with that loop: a dev server, a CLI, migrations or a studio. A library you import into product code (an RPC layer, an effect system) does not count by itself, however popular.

## Add a tool

Add it to the family file it fits best, and check it against the section above first.

```yaml
- id: tilt                 # kebab-case, unique across all files
  name: Tilt
  sym: Tl                  # capital + 1 or 2 lowercase letters (Tl, Cln), unique across all files
  cat: Live-update loops   # one of the family's cats in _data/families.yml
  tagline: Live-update loop for multi-service apps   # 60 characters or less
  url: https://tilt.dev
  repo: tilt-dev/tilt      # optional, GitHub owner/name
  license: oss             # oss | free | freemium | paid
  ring: adopt              # adopt | trial | assess | hold
  evidence: https://github.com/tilt-dev/tilt/releases
  dx: [one-command, fast-feedback, ui, docs, cross-platform, offline]
  parity: [containers, multi-service, networking, state, prod-artifacts, k8s]
  note: One honest caveat, 120 characters or less.   # optional
```

The criteria and ring rules are in `_data/rubric.yml`. Read them literally: a criterion is met or it is not.

You can do all of this in your browser: [README.md](README.md#add-your-tool) has the links. The list in `README.md` is made from these files after the merge, so do not change it yourself.

We say no to a tool that does not fit the section above, and we ask for a change when `ring`, `dx` or `parity` say more than the tool's own docs do.

## Add a logo

Drop `<tool id>.svg` (a single-color mark, for example from [Simple Icons](https://simpleicons.org)) or a small `<tool id>.png` into `assets/logos/`. It shows up on its own. See [LOGOS.md](LOGOS.md) for the rules. A tool without a logo shows its symbol.

## Chinese

Every page is also at `/zh/` in Chinese. The texts are in `_data/zh/`, one line each: the English text, then the Chinese one. You do not need Chinese to edit the map: a text you change shows in English on the Chinese page until somebody translates it. `ruby scripts/check-chinese.rb` lists those. A first translation was made by AI, so corrections from people who read Chinese are very welcome.

If you change a text of a template or of `assets/js/app.js`, its line in `_data/zh/ui.yml` has to change with it, or the check fails. The long explanations are in `_includes/zh/`.

## Check before you push

```bash
ruby scripts/check-data.rb
```

It checks ids, symbols, categories, criteria, rings, URLs and that every tool a journey names exists. CI runs the same check on every pull request.

For a page or collection document with a known content update date, set
`last_modified_at: 2026-01-15` in its front matter using the actual date in
`YYYY-MM-DD` format. Leave the field unset when the date is unknown. Run
`bundle exec ruby scripts/check-sitemap.rb` when changing the sitemap template.

## Change the rules

Changes to `_data/rubric.yml` move many dots at once, so open an issue first.
