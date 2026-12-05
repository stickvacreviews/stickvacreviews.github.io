import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { countByCategory, filterReviews, getFeaturedPicks, REVIEW_CATEGORIES } from '../src/lib/reviews.mjs';
import { buildAmazonUrl } from '../src/lib/affiliate.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const reviews = JSON.parse(fs.readFileSync(path.join(__dirname, '../data/reviews.json'), 'utf8'));

test('getFeaturedPicks returns exactly 3 award winners ordered by rank', () => {
  const picks = getFeaturedPicks(reviews);
  assert.equal(picks.length, 3);
  assert.deepEqual(
    picks.map((p) => p.rank),
    [1, 2, 3]
  );
  assert.equal(picks[0].id, 'dyson-v15-detect');
});

test('filterReviews filters cleanly by editorial category and preserves rank ordering', () => {
  const pet = filterReviews(reviews, 'pet-hair');
  assert.ok(pet.length >= 3);
  assert.ok(pet.every((r) => r.categories.includes('pet-hair')));
  for (let i = 1; i < pet.length; i++) {
    assert.ok(pet[i].rank > pet[i - 1].rank);
  }

  const light = filterReviews(reviews, 'lightweight');
  assert.ok(light.some((r) => r.id === 'dyson-v12-detect-slim'));
  assert.ok(light.some((r) => r.id === 'levoit-lvac-200'));

  assert.equal(filterReviews(reviews, 'all').length, 7);
});

test('countByCategory tallies every defined editorial tab accurately', () => {
  const counts = countByCategory(reviews);
  assert.equal(counts.all, 7);
  for (const cat of REVIEW_CATEGORIES) {
    assert.ok(counts[cat.id] > 0, `Category ${cat.id} should have at least 1 review`);
  }
});

test('all 7 reviews satisfy strict editorial completeness and Amazon compliance', () => {
  assert.equal(reviews.length, 7);
  const serialized = JSON.stringify(reviews);
  assert.equal(serialized.includes('$'), false, 'Catalog must not hardcode dollar prices');
  assert.equal(serialized.includes('media-amazon.com'), false, 'Catalog must not scrape Amazon images');

  for (const r of reviews) {
    assert.ok(r.id && r.name && r.award && r.tagline);
    assert.ok(r.searchQuery && r.searchQuery.length > 5);
    assert.ok(Array.isArray(r.reviewParagraphs) && r.reviewParagraphs.length >= 2);
    assert.ok(r.whoShouldBuy && r.whoShouldSkip);
    assert.ok(Array.isArray(r.pros) && r.pros.length >= 3);
    assert.ok(Array.isArray(r.cons) && r.cons.length >= 2);
  }
});

test('buildAmazonUrl formats searchQuery links with and without affiliate tag', () => {
  const clean = buildAmazonUrl({ searchQuery: 'Dyson V15 Detect Cordless Stick Vacuum' }, '');
  assert.equal(clean, 'https://www.amazon.com/s?k=Dyson%20V15%20Detect%20Cordless%20Stick%20Vacuum');

  const tagged = buildAmazonUrl({ searchQuery: 'Levoit LVAC-200 Cordless Stick Vacuum' }, 'demo-20');
  assert.equal(tagged, 'https://www.amazon.com/s?k=Levoit%20LVAC-200%20Cordless%20Stick%20Vacuum&tag=demo-20');
});
