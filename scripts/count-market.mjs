// Counts which skills employers name in their public job ads, per role and place, and writes _data/market/counted.json.
// Run: node scripts/count-market.mjs   (about a minute; behind a proxy, set NODE_USE_ENV_PROXY=1; reads the employers in scripts/market-boards.json)
//
// How it counts (docs/adr/0002): one ad per employer and title, and every employer weighs the same, so a company with
// forty open jobs does not decide the result. An employer's own product is not counted in its own ads.
import { readFileSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

// Titles that hold a role's words but are another job.
const OTHER_JOB = /\b(manager|director|head of|vp|recruit\w*|sales|account|solutions?|support|marketing|designer|intern(ship)?|working student|lead gen|hardware|product manager|partner|customer|deployed|analyst|counsel|success|security|test|qa|sdet|data ?cent\w+|mechanical|electrical|gtm|infrastructure|platform reliability|research)\b/i;
const NOT_SOFTWARE = /\b(manager|director|head of|vp|recruit\w*|sales|account|marketing|designer|intern(ship)?|working student|partner|customer success|analyst|counsel|hardware|mechanical|electrical|propulsion|avionics|manufacturing|flight|satellite|rf|optical|structur\w+|supplier|facilities|data ?cent\w+|construction|civil|starship|vehicle|missiles?|weapons?|mission|embedded|firmware|network|it support|desktop)\b/i;
const WRITES_CODE = /(software|backend|back[- ]end|full[\s-]?stack|platform|server) .*(engineer|developer)|(engineer|developer).*(software|backend|back[- ]end|full[\s-]?stack)|software (engineer|developer)/i;
const RUNS_THINGS = /site reliability|\bsre\b|dev\s?ops|(platform|infrastructure|cloud) engineer|kubernetes/i;

// title  The ads that count for a role. not: titles to leave out. names: only ads whose text names this skill too, for a role
//        that is a specialty and not a job title; `about` in published.yml says on the card which ads were counted.
export const ROLES = {
  'backend-engineer': { title: /back[\s-]?end/i, not: OTHER_JOB },
  'frontend-engineer': { title: /front[\s-]?end|\bui engineer|\bweb (engineer|developer)|react (developer|engineer)/i, not: OTHER_JOB },
  'ai-agent-engineer': { title: /\b(ai|genai|gen ai|llm|agentic|agents?|applied ai|generative ai)\b.*\b(engineer|developer)|\bengineer\b.*\b(agents?|agentic|llm|genai|applied ai|ai products?)\b/i, not: OTHER_JOB },
  'fullstack-engineer': { title: /full[\s-]?stack/i, not: NOT_SOFTWARE },
  'product-engineer': { title: /(^|\b(senior|sr\.?|staff|lead|principal|founding|ai) )product engineer/i, not: NOT_SOFTWARE },
  'mobile-engineer': { title: /\b(ios|android|mobile)\b.*(engineer|developer)|(engineer|developer).*\b(ios|android|mobile)\b/i, not: NOT_SOFTWARE },
  'java-engineer': { title: WRITES_CODE, not: NOT_SOFTWARE, names: 'Java' },
  'python-engineer': { title: WRITES_CODE, not: NOT_SOFTWARE, names: 'Python' },
  'dotnet-engineer': { title: WRITES_CODE, not: NOT_SOFTWARE, names: 'C# / .NET' },
  'php-engineer': { title: WRITES_CODE, not: NOT_SOFTWARE, names: 'PHP' },
  'ruby-engineer': { title: WRITES_CODE, not: NOT_SOFTWARE, names: 'Ruby' },
  'serverless-engineer': { title: WRITES_CODE, not: NOT_SOFTWARE, names: 'Serverless' },
  'platform-engineer': { title: /platform engineer/i, not: NOT_SOFTWARE },
  sre: { title: /site reliability|\bsre\b/i, not: NOT_SOFTWARE },
  'devops-engineer': { title: /dev\s?ops/i, not: NOT_SOFTWARE },
  'infra-cloud-engineer': { title: /(infrastructure|cloud) engineer|engineer,? .*infrastructure/i, not: NOT_SOFTWARE },
  'kubernetes-engineer': { title: RUNS_THINGS, not: NOT_SOFTWARE, names: 'Kubernetes' },
  'release-engineer': { title: /(release|build)( and release)? engineer/i, not: NOT_SOFTWARE },
  'devprod-engineer': { title: /(developer|engineering) (productivity|experience|platform|tools|tooling)|dev ?ex\b/i, not: NOT_SOFTWARE },
  'observability-engineer': { title: RUNS_THINGS, not: NOT_SOFTWARE, names: 'Observability' },
  'data-engineer': { title: /data engineer|analytics engineer|engineer,? .*data (platform|infrastructure|pipelines?)/i, not: NOT_SOFTWARE },
  'ml-engineer': { title: /(machine learning|\bml\b).*engineer|engineer.*(machine learning|\bml\b)/i, not: NOT_SOFTWARE },
  'mlops-engineer': { title: /(ml ?ops|(machine learning|\bml\b|\bai\b)[ /]*(platform|infrastructure|infra)\b).*(engineer|developer)|(engineer|developer).*ml ?ops|engineer.*\b(ml|ai|machine learning) (platform|infrastructure|infra)\b/i, not: NOT_SOFTWARE },
  'ai-architect': { title: /\bai\b.*architect|architect.*\bai\b/i, not: NOT_SOFTWARE },
  'llm-inference-engineer': { title: /inference.*engineer|engineer.*inference/i, not: NOT_SOFTWARE },
  'qa-automation-engineer': { title: /\bqa\b.*engineer|test automation|sdet|engineer in test|software (test|quality)/i, not: NOT_SOFTWARE },
  'security-engineer': { title: /security engineer|engineer,? .*security/i, not: NOT_SOFTWARE },
  'devsecops-engineer': { title: /devsecops|(product|application|cloud|infrastructure) security.*engineer|security engineer.*(product|application|cloud|infrastructure|devsecops)/i, not: NOT_SOFTWARE },
  'forward-deployed-engineer': { title: /forward[- ]deployed.*engineer|engineer.*forward[- ]deployed/i, not: NOT_SOFTWARE },
  'solutions-engineer': { title: /solutions? (engineer|architect)|sales engineer/i, not: /\b(manager|director|head of|vp|recruit\w*|intern(ship)?|hardware|mechanical|electrical)\b/i },
  'developer-advocate': { title: /developer (advocate|relations|evangelist)|devrel/i, not: /\b(intern(ship)?|recruit\w*)\b/i },
  'support-engineer': { title: /(technical|product|customer|developer|cloud|software|application) support engineer|support engineer/i, not: NOT_SOFTWARE },
  'integration-engineer': { title: /integrations? engineer|engineer,? .*integrations/i, not: NOT_SOFTWARE },
  'tech-lead': { title: /tech(nical)? lead\b.*(software|engineer|platform)|lead (software|backend|frontend|full[\s-]?stack|platform) engineer|software.*tech(nical)? lead/i, not: NOT_SOFTWARE },
  'ai-engineering-lead': { title: /engineering manager.*\b(ai|ml|machine learning|agents?)\b|\b(ai|ml|machine learning)\b.*engineering manager|manager,? .*engineering.*\b(ai|ml|machine learning)\b/i, not: /\b(sales|account|marketing|recruit\w*|intern(ship)?|hardware)\b/i },
  'staff-engineer': { title: /\b(staff|principal)\b.*(software|backend|platform|infrastructure|full[\s-]?stack|frontend).*engineer|\b(staff|principal) engineer/i, not: NOT_SOFTWARE },
  'software-architect': { title: /(software|enterprise|application|cloud|technical|solution) architect/i, not: NOT_SOFTWARE },
  'engineering-manager': { title: /engineering manager|manager,? (of )?(software )?engineering/i, not: /\b(program manage(r|ment)|program engineering|product manager|project manager|sales|account|marketing|recruit\w*|intern(ship)?|hardware|mechanical|electrical|manufacturing|propulsion|avionics|maintenance|flight|facilities|analytical|civil|test|quality|supplier|solutions?)\b/i },
};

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
  Swift: /\bSwift\b/, SwiftUI: /swiftui/i, 'Jetpack Compose': /jetpack compose/i, 'iOS': /\biOS\b/, Android: /\bandroid\b/i,
  Serverless: /serverless|aws lambda|cloud functions/i, Linux: /\blinux\b/i, Bash: /\bbash\b|shell script/i, Ansible: /ansible/i, Helm: /\bhelm\b/i, 'Argo CD': /argo ?cd/i,
  Jenkins: /jenkins/i, 'GitHub Actions': /github actions/i, 'GitLab CI': /gitlab/i, Prometheus: /prometheus/i, Grafana: /grafana/i, OpenTelemetry: /opentelemetry/i, Splunk: /splunk/i,
  Pulumi: /pulumi/i, CloudFormation: /cloudformation/i, 'Infrastructure as code': /infrastructure[- ]as[- ]code|\bIaC\b/i, Networking: /\b(tcp\/ip|dns|vpc|load balanc\w+)\b/i, 'Incident response': /incident (response|management)|on-call/i,
  Bazel: /\bbazel\b/i, Spark: /\bspark\b/i, Airflow: /airflow/i, dbt: /\bdbt\b/i, Snowflake: /snowflake/i, Databricks: /databricks/i, BigQuery: /bigquery/i, Flink: /\bflink\b/i, Dagster: /dagster/i, Iceberg: /iceberg/i,
  'Data modeling': /data model/i, ETL: /\be[lt][tl]\b/i, 'scikit-learn': /scikit/i, JAX: /\bJAX\b/, MLflow: /mlflow/i, Kubeflow: /kubeflow/i, SageMaker: /sagemaker/i, Ray: /\bRay\b/, GPUs: /\bgpus?\b/i, CUDA: /\bcuda\b/i, vLLM: /vllm/i,
  'Deep learning': /deep learning/i, Selenium: /selenium/i, Appium: /appium/i, 'Test automation': /test automation|automated test/i, 'Threat modeling': /threat model/i, SIEM: /\bsiem\b/i, IAM: /\bIAM\b|identity and access/i, SAST: /\bsast\b|static analysis/i,
  'Penetration testing': /penetration test|pentest/i, OWASP: /owasp/i, 'SOC 2': /soc ?2/i, Salesforce: /salesforce/i, Webhooks: /webhooks?/i, 'System design': /system design/i,
  'Docker Compose': /docker[ -]compose/i, Testcontainers: /testcontainers/i, Flyway: /flyway/i, SQLAlchemy: /sqlalchemy/i, WireMock: /wiremock/i, Prisma: /\bprisma\b/i,
};
// Tools on the role cards that an ad names in just this spelling. Tools with an everyday word for a name (Port, act, Just) can't be counted.
for (const name of ['Testcontainers', 'Flyway', 'Liquibase', 'Prisma', 'WireMock', 'Sentry', 'LocalStack', 'MinIO', 'pnpm', 'esbuild', 'Turborepo', 'npm', 'Rollup', 'Supabase', 'Gradle', 'Maven', 'Expo', 'Quarkus', 'Django', 'Laravel',
  'Alembic', 'Bicep', 'Dapr', 'Semantic Kernel', 'Crossplane', 'Backstage', 'Jaeger', 'Trivy', 'Terragrunt', 'Kustomize', 'OpenTofu', 'Podman', 'Snyk', 'Renovate', 'Dependabot', 'Claude Code', 'Codex', 'GitHub Copilot', 'Langfuse', 'LangSmith',
  'LiteLLM', 'Braintrust', 'Qdrant', 'Temporal', 'NestJS', 'Ollama', 'Lerna', 'Nx', 'AWS CDK', 'AWS SAM', 'HashiCorp Vault', 'Grafana Loki', 'Ruby on Rails', 'Docker Compose']) SKILLS[name] ??= new RegExp(`\\b${name}\\b`);
Object.assign(SKILLS, { 'Ruby on Rails': /\brails\b/i, 'HashiCorp Vault': /\bVault\b/, 'Grafana Loki': /\bLoki\b/, 'GitHub Copilot': /\bCopilot\b/, 'Entity Framework Core': /entity framework/i });
// By board name in market-boards.json. A test keeps the two in step.
export const OWN = { databricks: ['Databricks', 'Spark', 'MLflow'], pulumicorporation: ['Pulumi'], mongodb: ['MongoDB'], gitlab: ['CI/CD', 'GitLab CI'], datadog: ['Datadog', 'Observability'], grafanalabs: ['Grafana', 'Prometheus', 'Observability', 'OpenTelemetry'], anthropic: ['Claude', 'LLMs'], figma: ['Figma'], cockroachlabs: ['PostgreSQL'], vercel: ['Next.js'] };

/** Role to the skill that picks its ads. */
const NAMES = Object.fromEntries(Object.entries(ROLES).filter(([, r]) => r.names).map(([id, r]) => [id, r.names]));

/** ads: [{ company, title, location, text }] -> { role: { place: { ads, employers, skills: { name: percent } } } } */
export function count(ads) {
  const out = {};
  // Every ad is read once for its skills, however many roles it counts for.
  const named = new Map(), skillsOf = (ad) => named.get(ad) ?? named.set(ad, new Set(Object.keys(SKILLS).filter((s) => SKILLS[s].test(ad.text)))).get(ad);
  for (const [role, { title, not, names }] of Object.entries(ROLES)) {
    const unique = new Map();
    for (const ad of ads) {
      if (!title.test(ad.title) || not.test(ad.title) || (names && !skillsOf(ad).has(names))) continue;
      const key = `${ad.company}|${ad.title.toLowerCase().replace(/\W+/g, ' ')}`;
      if (!unique.has(key)) unique.set(key, { company: ad.company, places: new Set(), skills: skillsOf(ad) });
      for (const [place, isIn] of Object.entries(PLACES)) if (isIn(ad.location)) unique.get(key).places.add(place);
    }
    out[role] = {};
    for (const place of Object.keys(PLACES)) {
      const here = [...unique.values()].filter((a) => a.places.has(place)), by = Map.groupBy(here, (a) => a.company);
      // The skill that picked the ads is in all of them, so its share says nothing.
      const skills = Object.keys(SKILLS).filter((s) => s !== names).map((s) => {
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
  writeFileSync(new URL('../_data/market/counted.json', import.meta.url), `${JSON.stringify({ counted: new Date().toISOString().slice(0, 10), ads: ads.length, employers, names: NAMES, roles: count(ads) }, null, 1)}\n`);
  console.log(`${ads.length} ads, ${employers} employers, ${failed.length} did not answer`);
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await main();
