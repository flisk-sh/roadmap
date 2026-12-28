// Counts which skills employers name in their public job ads, per role and place, and writes _data/market/counted.json.
// Run: node scripts/count-market.mjs   (about a minute; behind a proxy, set NODE_USE_ENV_PROXY=1; reads the employers in scripts/market-boards.json)
//
// How it counts (docs/adr/0002): one ad per employer and title, and every employer weighs the same, so a company with
// forty open jobs does not decide the result. An employer's own product is not counted in its own ads.
import { readFileSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

export const ROLES = {
  'backend-engineer': /back[\s-]?end/i,
  'frontend-engineer': /front[\s-]?end|\bui engineer|\bweb (engineer|developer)|react (developer|engineer)/i,
  'ai-agent-engineer': /\b(ai|genai|gen ai|llm|agentic|agents?|applied ai|generative ai)\b.*\b(engineer|developer)|\bengineer\b.*\b(agents?|agentic|llm|genai|applied ai|ai products?)\b/i,
};
// Titles that hold a role's words but are another job.
const OTHER_JOB = /\b(manager|director|head of|vp|recruit\w*|sales|account|solutions?|support|marketing|designer|intern(ship)?|working student|lead gen|hardware|product manager|partner|customer|deployed|analyst|counsel|success|security|test|qa|sdet|data ?cent\w+|mechanical|electrical|gtm|infrastructure|platform reliability|research)\b/i;

const STATES = /, (A[KLRZ]|C[AOT]|D[CE]|FL|GA|HI|I[ADLN]|K[SY]|LA|M[ADEINOST]|N[CDEHJMVY]|O[HKR]|PA|RI|S[CD]|T[NX]|UT|V[AT]|W[AIVY])\b/;
// Georgia is left out: it is a country too.
const STATE_NAMES = /\b(alabama|alaska|arizona|arkansas|california|colorado|connecticut|delaware|florida|hawaii|idaho|illinois|indiana|iowa|kansas|kentucky|louisiana|maine|maryland|massachusetts|michigan|minnesota|mississippi|missouri|montana|nebraska|nevada|new hampshire|new jersey|new mexico|north carolina|north dakota|ohio|oklahoma|oregon|pennsylvania|rhode island|south carolina|south dakota|tennessee|texas|utah|vermont|virginia|west virginia|wisconsin|wyoming)\b/i;
const US = /united states|\busa?\b|u\.s\.|san francisco|new york|\bnyc\b|seattle|austin|boston|chicago|los angeles|denver|atlanta|palo alto|mountain view|menlo park|san mateo|san jose|sunnyvale|santa clara|bay area|washington|portland|miami|dallas|houston|philadelphia|san diego|redwood city|bellevue/i;
// Two letters after a comma can be another country's code: "Bengaluru, IN", "Berlin, DE".
const ELSEWHERE = /bengaluru|bangalore|hyderabad|pune|gurgaon|gurugram|noida|chennai|mumbai|delhi|berlin|munich|hamburg|cologne|frankfurt|stuttgart|canada|india|germany|israel/i;
export const PLACES = {
  us: (l) => US.test(l) || STATE_NAMES.test(l) || (STATES.test(l) && !ELSEWHERE.test(l)),
  'san-francisco': (l) => /san francisco|bay area|palo alto|mountain view|menlo park|san mateo|sunnyvale|santa clara|san jose|redwood city|\bSF\b/i.test(l),
  india: (l) => /\bindia\b|bengaluru|bangalore|hyderabad|pune|gurgaon|gurugram|noida|chennai|mumbai|\bdelhi\b/i.test(l),
  bangalore: (l) => /bengaluru|bangalore/i.test(l),
  germany: (l) => /\bgermany\b|deutschland|berlin|munich|münchen|hamburg|cologne|köln|frankfurt|stuttgart|düsseldorf/i.test(l),
  china: (l) => /\bchina\b|beijing|shanghai|shenzhen|guangzhou|hangzhou|chengdu|北京|上海|深圳/i.test(l),
  beijing: (l) => /beijing|北京/i.test(l),
};

export const SKILLS = {
  Python: /\bpython\b/i, Java: /\bjava\b/i, Go: /\bgolang\b|\bGo\b(?! to| beyond| above| the| live| deep| further|-to)/, TypeScript: /typescript/i,
  JavaScript: /javascript/i, 'Node.js': /node\.?js|\bnode\b/i, 'C# / .NET': /c#|\.net\b/i, 'C++': /c\+\+/i, Ruby: /\bruby\b/i, Kotlin: /\bkotlin\b/i,
  Rust: /\bRust\b/, PHP: /\bphp\b/i, SQL: /\bsql\b|postgres|mysql/i, PostgreSQL: /postgres/i, MySQL: /mysql/i, MongoDB: /mongodb/i, Redis: /\bredis\b/i,
  Kafka: /kafka/i, APIs: /\bapis?\b/i, REST: /\brestful\b|\brest(?= api|\/)/i, GraphQL: /graphql/i, gRPC: /grpc/i, Docker: /docker/i,
  Kubernetes: /kubernetes|\bk8s\b/i, AWS: /\baws\b|amazon web services/i, 'Google Cloud': /\bgcp\b|google cloud/i, Azure: /\bazure\b/i,
  Terraform: /terraform/i, 'CI/CD': /ci\s?\/\s?cd|continuous integration/i, Datadog: /datadog/i, Microservices: /microservices?/i,
  'Distributed systems': /distributed systems/i, Spring: /spring ?boot|\bspring framework/i, Observability: /observability/i,
  React: /\bReact(\.?js)?\b(?! Native)/, 'Next.js': /next\.?js/i, Vue: /\bvue(\.?js)?\b/i, Angular: /\bangular\b/i, HTML: /\bhtml5?\b/i, CSS: /\bcss3?\b/i,
  Tailwind: /tailwind/i, Accessibility: /wcag|\ba11y\b|web accessib|accessibility (standards|best|guidelines|requirements|and performance|, )|accessible (ui|user|web|interfaces|components|products|experiences)|(performance|usability|responsive\w*|semantic html),? (and )?accessibility/i,
  'Design systems': /design systems?/i, 'Web performance': /(web|front[- ]?end|page|browser|rendering) performance|core web vitals/i, Webpack: /webpack/i, Vite: /\bvite\b/i,
  Vitest: /vitest/i, Jest: /\bjest\b/i, Playwright: /playwright/i, Cypress: /cypress/i, Storybook: /storybook/i, Redux: /redux/i, 'React Native': /react native/i,
  Figma: /\bfigma\b/i, Testing: /unit test|automated test|end-to-end test|e2e/i,
  LLMs: /\bllms?\b|large language model/i, RAG: /\bRAG\b|[Rr]etrieval[- ][Aa]ugmented/, 'AI agents': /\bagents?\b|agentic/i, Evals: /\bevals?\b|\b(llm|model|ai|agent|offline|online|automated) evaluations?\b|\bevaluation (frameworks?|pipelines?|harness(es)?|suites?|metrics|datasets?|systems?)\b/i,
  Prompting: /prompt(ing| engineering| design)/i, LangChain: /langchain/i, LangGraph: /langgraph/i, LlamaIndex: /llama-?index/i,
  MCP: /\bMCP\b|[Mm]odel [Cc]ontext [Pp]rotocol/, 'Vector databases': /vector (db|database|store|search)|pinecone|weaviate|pgvector|qdrant|milvus/i,
  PyTorch: /pytorch/i, TensorFlow: /tensorflow/i, OpenAI: /\bopenai\b/i, Claude: /\bClaude\b|\bAnthropic\b/, Cursor: /\bCursor\b/, 'Fine-tuning': /fine[- ]?tun/i,
  FastAPI: /fastapi/i, Bedrock: /bedrock/i,
  'Docker Compose': /docker[ -]compose/i, Testcontainers: /testcontainers/i, Flyway: /flyway/i, SQLAlchemy: /sqlalchemy/i, WireMock: /wiremock/i, Prisma: /\bprisma\b/i,
};
const OWN = { mongodb: ['MongoDB'], hashicorp: ['Terraform'], gitlab: ['CI/CD'], datadog: ['Datadog'], anthropic: ['Claude', 'LLMs'], figma: ['Figma'], confluent: ['Kafka'], cockroachlabs: ['PostgreSQL'], vercel: ['Next.js'] };

/** ads: [{ company, title, location, text }] -> { role: { place: { ads, employers, skills: { name: percent } } } } */
export function count(ads) {
  const out = {};
  for (const [role, title] of Object.entries(ROLES)) {
    const unique = new Map();
    for (const ad of ads) {
      if (!title.test(ad.title) || OTHER_JOB.test(ad.title)) continue;
      const key = `${ad.company}|${ad.title.toLowerCase().replace(/\W+/g, ' ')}`;
      if (!unique.has(key)) unique.set(key, { company: ad.company, places: new Set(), skills: new Set(Object.keys(SKILLS).filter((s) => SKILLS[s].test(ad.text))) });
      for (const [place, isIn] of Object.entries(PLACES)) if (isIn(ad.location)) unique.get(key).places.add(place);
    }
    out[role] = {};
    for (const place of Object.keys(PLACES)) {
      const here = [...unique.values()].filter((a) => a.places.has(place)), by = Map.groupBy(here, (a) => a.company);
      const skills = Object.keys(SKILLS).map((s) => {
        const shares = [...by].filter(([c]) => !OWN[c]?.includes(s)).map(([, list]) => list.filter((a) => a.skills.has(s)).length / list.length);
        return [s, shares.length ? Math.round((100 * shares.reduce((a, b) => a + b, 0)) / shares.length) : 0];
      }).filter(([, p]) => p >= 3).sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1));
      out[role][place] = { ads: here.length, employers: by.size, skills: Object.fromEntries(skills) };
    }
  }
  return out;
}

const entity = { amp: '&', lt: '<', gt: '>', quot: '"', nbsp: ' ', '#39': "'" };
const decode = (s) => s.replace(/&(amp|lt|gt|quot|nbsp|#39);/g, (_, e) => entity[e]);
const strip = (html) => decode((html ?? '').replace(/<[^<>]+>/g, ' ')).replace(/\s+/g, ' ');
/** Greenhouse sends its HTML escaped. Open it once, take the tags out, and only then open the text, so "<100ms" is not a tag. */
export const plain = (escaped) => strip(decode(escaped ?? ''));
const READ = {
  greenhouse: async (c, get) => (await get(`https://boards-api.greenhouse.io/v1/boards/${c}/jobs?content=true`)).jobs.map((j) => ({ company: c, title: j.title, location: j.location?.name ?? '', text: plain(j.content) })),
  lever: async (c, get) => (await get(`https://api.lever.co/v0/postings/${c}?mode=json`)).map((j) => ({ company: c, title: j.text, location: (j.categories?.allLocations ?? [j.categories?.location ?? '']).join(' | '), text: [j.descriptionPlain, ...(j.lists ?? []).map((x) => `${x.text} ${strip(x.content)}`), j.additionalPlain].join(' ') })),
};
async function main() {
  const boards = JSON.parse(readFileSync(new URL('market-boards.json', import.meta.url), 'utf8'));
  const get = async (url) => { const r = await fetch(url, { signal: AbortSignal.timeout(30e3) }); if (!r.ok) throw new Error(r.status); return r.json(); };
  const jobs = Object.entries(boards).flatMap(([kind, list]) => list.map((c) => [kind, c])), ads = [], failed = [];
  await Promise.all(Array.from({ length: 12 }, async () => {
    for (let next; (next = jobs.pop());) await READ[next[0]](next[1], get).then((a) => ads.push(...a)).catch(() => failed.push(next[1]));
  }));
  const employers = new Set(ads.map((a) => a.company)).size;
  if (failed.length > 0.2 * (employers + failed.length)) throw new Error(`${failed.length} employers did not answer; nothing written`);
  // Sorted, so the same ads give the same file whatever order the answers came in.
  ads.sort((a, b) => (`${a.company}|${a.title}|${a.location}` < `${b.company}|${b.title}|${b.location}` ? -1 : 1));
  writeFileSync(new URL('../_data/market/counted.json', import.meta.url), `${JSON.stringify({ counted: new Date().toISOString().slice(0, 10), ads: ads.length, employers, roles: count(ads) }, null, 1)}\n`);
  console.log(`${ads.length} ads, ${employers} employers, ${failed.length} did not answer`);
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await main();
