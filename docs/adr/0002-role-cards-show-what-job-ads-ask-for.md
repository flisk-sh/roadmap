# Role cards show what job ads ask for

Status: accepted by the owner, December 28, 2026.

## What we saw

The Backend card called Flyway, Testcontainers and SQLAlchemy must-haves. Employers rarely name them in a job ad. They name a language, SQL, a cloud and
containers, and those were not on the card at all, because the site lists developer tools only. What employers want also differs by country.

## What we decided

The card keeps its design: icons, colors, stars and rows. A chip gets the share of job ads that name it, and one row of country buttons above the cards
switches all of them. A first version put a separate list on the card; the owner took it back the same day, because it replaced a design that worked.

- The share picks the row: **must have** from 25%, **every day** from 10%, **good to know** below that. Our own tools that ads rarely name stay on the card, under good to know, without a share. Where the numbers are copied from a published
  top list, a tool that is not in it stays in its row, because the list says nothing about it.
- Languages, clouds and databases that ads name join the tools: at most six must-haves, five every day and three good to know. `_data/market/skills.yml` says how each is drawn. Ideas such as "distributed systems" are counted and not drawn.
- The countries are the United States, China, India and Germany. No cities: too few ads, and the owner wants countries only.
- Fewer than 50 ads give no percentages: the card shows our own list and says so.
- A specialty that few titles name, such as Java or Kubernetes, is counted from the ads that name it, and the card says so.

## How we count

`scripts/count-market.mjs` reads the public job boards (Greenhouse and Lever) of the employers in `scripts/market-boards.json`. One title at one employer is one ad, however
many cities it is open in. Every employer weighs the same. An employer's own product is not counted in its own ads.

For China, India and Germany these boards hold too few ads for most roles. For Backend, Frontend, AI Agent, DevOps and QA Engineer those numbers are copied from published counts, each with its link and the day we read it, in
`_data/market/published.yml`.

## What to know when reading the numbers

- Our employers lean towards technology companies that use these two job boards, many of them found through Hacker News. They are not a sample of the whole market.
- The sources count differently (ads or employers, and different word lists), so a small difference between two countries means nothing.
- freehire publishes only the eight most named skills per country. A skill that is missing there was not in its first eight; it is not zero.
- For AI Agent Engineer, China, India and Germany are counted over all machine learning and AI jobs, a wider group.
- A tool with an everyday word for a name, such as Port or act, can't be counted, so it never gets a share.
- An ad names a skill for many reasons. It is a sign of demand, not proof that the job needs it.

## Counting again

Every three months.
