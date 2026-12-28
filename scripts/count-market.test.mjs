// Run with: node --test scripts/count-market.test.mjs
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { count, PLACES, plain, OWN } from './count-market.mjs';

const ad = (company, title, location, text) => ({ company, title, location, text });

test('every employer weighs the same, however many ads it has', () => {
  const many = Array.from({ length: 9 }, (_, i) => ad('big', `Backend Engineer ${i}`, 'New York', 'Kotlin'));
  const { us } = count([...many, ad('small', 'Backend Engineer', 'Austin, TX', 'Python')])['backend-engineer'];
  assert.deepEqual(us, { ads: 10, employers: 2, skills: { Kotlin: 50, Python: 50 } });
});

test('one title in two cities is one ad, in both places', () => {
  const r = count([ad('a', 'Back-end Engineer', 'San Francisco', 'Go'), ad('a', 'Back-end Engineer', 'Bengaluru, India', 'Go')])['backend-engineer'];
  assert.deepEqual([r.us.ads, r['san-francisco'].ads, r.india.ads, r.bangalore.ads, r.china.ads], [1, 1, 1, 1, 0]);
});

test('other jobs, everyday words and an employer\'s own product are not counted', () => {
  const r = count([ad('a', 'Backend Engineering Manager', 'Boston', 'Python'), ad('mongodb', 'Backend Engineer', 'Boston', 'MongoDB. We go to market and react fast.')])['backend-engineer'].us;
  assert.deepEqual(r, { ads: 1, employers: 1, skills: {} });
});

test('a "<" in the text is not a tag', () => {
  assert.equal(plain('&lt;p&gt;latency &amp;lt;100ms with Kafka &amp;amp; Go&lt;/p&gt;').trim(), 'latency <100ms with Kafka & Go');
});

test('US places are found by state, and other countries are not taken for one', () => {
  for (const l of ['Remote - California', 'Bethesda, Maryland', 'Plano, Texas', 'Omaha, NE', 'New York']) assert.equal(PLACES.us(l), true, l);
  for (const l of ['Bengaluru, IN', 'Berlin, DE', 'Toronto, Canada', 'Tbilisi, Georgia']) assert.equal(PLACES.us(l), false, l);
});

test('a specialty is counted from the ads that name it, and its own skill gets no share', () => {
  const r = count([ad('a', 'Software Engineer', 'Boston', 'Java and Kafka'), ad('b', 'Software Engineer', 'Boston', 'Ruby')])['java-engineer'].us;
  assert.deepEqual(r, { ads: 1, employers: 1, skills: { Kafka: 100 } });
});

test('every employer whose own product is left out is one we read', () => {
  const boards = JSON.stringify(JSON.parse(readFileSync(new URL('./market-boards.json', import.meta.url), 'utf8')));
  assert.deepEqual(Object.keys(OWN).filter((k) => !boards.includes(`"${k}"`)), []);
});

test('a title that only mentions the work is another job', () => {
  const r = count([ad('a', 'AI Platform Specialist', 'Boston', 'Python'), ad('b', 'Technical Program Manager, Engineering', 'Boston', 'Python'), ad('c', 'Senior MLOps Engineer', 'Boston', 'Python'), ad('d', 'Engineering Manager, Payments', 'Boston', 'Python')]);
  assert.equal(r['mlops-engineer'].us.ads, 1);
  assert.equal(r['engineering-manager'].us.ads, 1);
});
