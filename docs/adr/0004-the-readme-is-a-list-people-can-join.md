# The README is a list people can join

Status: accepted by the owner, December 29, 2026.

## What we saw

In two months, six pull requests came from outside Flisk, and one of them added a tool. The repository was called `roadmap`, which sounds like our own plans, and its README described the website without naming the tools.

Lists of developer tools do get pull requests. In the 30 days before this decision, two lists named `awesome-devtools` got 61 and 79. A list named `awesome-developer-experience`, with more stars than both, got none.

## What we decided

- The repository gets the name `awesome-devtools`. The site keeps its name, DevEx Roadmap, and its address, roadmap.flisk.si.
- `README.md` lists every tool by topic, with its license, stars and ring. `scripts/build-readme.rb` writes the list from `_data/tools/`, so there is one place to change a tool.
- Each topic links to its own file in GitHub's editor, so a person can add a tool in the browser.
- The tools are in alphabetical order, Flisk's own too. Tools on Hold are folded away, because a list of good tools should not lead people to a dead one.
- What may join does not change: [What counts as a DevEx tool](../../CONTRIBUTING.md#what-counts-as-a-devex-tool).

## How the list stays fresh

After a merge, and every Monday, the job `readme` in `site.yml` writes the list with the week's stars and puts it on the branch `bot/readme`. From there the `tool-list` change of [GEL's batch](https://github.com/flisk-sh/gel/blob/main/docs/batch-branch.md) brings it to `main` in a pull request, every six hours, the way it does for awesome-browser-games.

The job cannot do the last step itself. `main` takes only commits that GEL has passed, and GitHub refused a commit from the job even after GEL had passed it on `bot/readme` (tried on December 29, 2026). GitHub Actions may not open pull requests in this repository either.

## What else we looked at

- **One file for each tool**, as in awesome-mcp-servers. It allows a link with a filled-in example, but the site, its checks and other repositories read one file for each family. Worth another look if two pull requests often conflict.
- **The contributor runs the script.** It needs a clone and Ruby, and that is a chore for one line.
- **Let the job skip the check on `main`.** It needs an exception in the rules of the repository, and every workflow here would get it.

## What to look at

Count the pull requests from outside that add a tool on January 29, 2027. If there are fewer than five, the name did not help.
