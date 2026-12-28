# Role cards show what job ads ask for

Status: proposed, December 28, 2026.

## What we saw

The Backend card called Flyway, Testcontainers and SQLAlchemy must-haves. Employers rarely name them in a job ad. They name a language, SQL, a cloud and
containers, and those were not on the card at all, because the site lists developer tools only. What employers want also differs by country.

## What we decided

A card starts with what job ads ask for, by country, and puts our own tool suggestions under it. Backend, Frontend and AI Agent Engineer come first.

- **Must have** is named by at least 25%, **every day** by 10 to 24%, **good to know** by 3 to 9%.
- The countries are the four that most visitors of Flisk sites come from: the United States, China, India and Germany.
- Fewer than 50 ads give no percentages. Bangalore and Beijing are counted and stay under that, so the card says so.

## How we count

`scripts/count-market.mjs` reads the public job boards (Greenhouse and Lever) of the employers in `scripts/market-boards.json`. One title at one employer is one ad, however
many cities it is open in. Every employer weighs the same. An employer's own product is not counted in its own ads.

For China, India and Germany these boards hold too few ads. Those numbers are copied from published counts, each with its link and the day we read it, in
`_data/market/published.yml`.

## What to know when reading the numbers

- Our employers lean towards technology companies that use these two job boards, many of them found through Hacker News. They are not a sample of the whole market.
- The sources count differently (ads or employers, and different word lists), so a small difference between two countries means nothing.
- freehire publishes only the eight most named skills per country. A skill that is missing there was not in its first eight; it is not zero.
- For AI Agent Engineer, China, India and Germany are counted over all machine learning and AI jobs, a wider group.
- An ad names a skill for many reasons. It is a sign of demand, not proof that the job needs it.

## Counting again

Every three months. The other 46 roles follow by group once these three are right.
