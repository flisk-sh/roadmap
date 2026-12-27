// openapi.json says what the built site's /assets/data.json holds. Run it after `jekyll build`.
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { test } from 'node:test';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const doc = JSON.parse(read('openapi.json'));

/** Where a value differs from its description. */
function differs(value, schema, where = 'answer') {
  const s = schema.$ref ? doc.components.schemas[schema.$ref.split('/').pop()] : schema;
  if (s.anyOf) {
    const tries = s.anyOf.map((one) => differs(value, one, where));
    return tries.some((t) => !t.length) ? [] : tries[0];
  }
  if (s.enum) return s.enum.includes(value) ? [] : [`${where} is ${value}`];
  if (!s.type) return []; // anything
  const type = value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value;
  const types = [s.type].flat();
  const fits = types.includes(type) || (Number.isInteger(value) && types.includes('integer'));
  if (!fits) return [`${where} is ${type}`];
  if (type === 'array') return value.flatMap((v) => differs(v, s.items, `${where}[]`));
  if (type !== 'object') return [];
  const missing = (s.required ?? []).filter((k) => !(k in value)).map((k) => `${where}.${k} is missing`);
  return [...missing, ...Object.entries(value).flatMap(([k, v]) => {
    const field = s.properties?.[k] ?? s.additionalProperties;
    return field ? differs(v, field, `${where}.${k}`) : [`${where}.${k} is not described`];
  })];
}

test('every address is described and built', () => {
  for (const path of Object.keys(doc.paths)) assert.ok(existsSync(new URL(`../_site${path}`, import.meta.url)), path);
  assert.deepEqual(JSON.parse(read('_site/openapi.json')), doc);
  assert.match(read('_site/llms.txt'), /https:\/\/roadmap\.flisk\.si\/openapi\.json/);
});

test('the data fits its description', () => {
  const data = JSON.parse(read('_site/assets/data.json'));
  assert.deepEqual(differs(data, doc.paths['/assets/data.json'].get.responses['200'].content['application/json'].schema), []);
});
