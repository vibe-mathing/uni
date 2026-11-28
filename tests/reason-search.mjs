import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { buildReasonIndex, searchReasons } from '../linear-algebra/game/reason-search.js';
import { QUESTIONS, modeOf } from '../linear-algebra/game/questions.js';
import { REASONS } from '../linear-algebra/game/rules.js';

const catalog = JSON.parse(readFileSync(new URL('../linear-algebra/data/reasons.json', import.meta.url)));
const index = buildReasonIndex(catalog);
const first = QUESTIONS.find((q) => q.id === 'cancel-add');
const next = QUESTIONS.find((q) => q.id === 'zero-mul');
const matches = (query, q = first, mode = modeOf(q), extra = false) => searchReasons(index, query, q, mode, extra);
const result = (hits, id) => hits.find((hit) => hit.entry.rule?.id === id);

for (const term of ['קיום נגדי', 'Additive INVERSE', '−a', '-a']) {
  assert.equal(result(matches(term), 'ax4')?.status, 'available', term);
}
for (const term of ['≠', '!=', '⁻¹', '^-1', 'x⁻¹', 'a * a^-1']) assert.ok(result(matches(term), 'ax8'), term);
assert.equal(matches('⁻¹')[0].entry.rule.id, 'ax8');
assert.ok(result(matches('∨'), 'elim'));
assert.equal(matches('Cancellation for addition')[0].status, 'prove');
assert.equal(matches('Cancellation for addition', next)[0].status, 'available');
assert.equal(result(matches('סידור ופישוט', next, modeOf(next, { tidy: false, several: true })), 'rearrange').status, 'tidy');
assert.equal(result(matches('transitivity', next, modeOf(next), true), 'trans').status, 'single');
assert.equal(matches('determinant')[0].status, 'reference');
assert.equal(matches('no-such-reason').length, 0);
assert.equal(index.filter(({ names }) => names.en === 'Given').length, 1);
for (const q of QUESTIONS) {
  for (const extra of [false, true]) {
    const mode = modeOf(q);
    const ids = matches('', q, mode, extra).map(({ entry }) => entry.rule.id).sort();
    const allowed = REASONS.filter((r) => q.allowed.includes(r.id) && (!extra || r.kind === 'law') &&
      (r.id !== 'rearrange' || mode.free)).map((r) => r.id).sort();
    assert.deepEqual(ids, allowed);
  }
}
