import assert from 'node:assert/strict';
import { parseClaim, parseTerm, show, lean, same, positions, vars, hasNum } from '../linear-algebra/game/expr.js';

const inverse = parseClaim('2⁻¹ ∈ F');
for (const source of ['2^{-1} in F', '(2^(-1)) ∈ F', '(2^-1) in F', '1/2 ∈ F', '1 ÷ 2 ∈ F']) {
  assert.deepEqual(parseClaim(source), inverse);
}
assert.equal(show(inverse), '2⁻¹ ∈ F');
assert.equal(inverse.k, 'inField');
assert.ok(hasNum(inverse));
assert.equal(lean(inverse), '((2 : F) ≠ (0 : F) ∧ (2 : F) * ((2 : F))⁻¹ = (1 : F))');

const sum = parseClaim('a+b ∈ F');
assert.equal(lean(sum), '((a + b) ∈ (Set.univ : Set F))');
assert.deepEqual([...vars(sum)], ['a', 'b']);
assert.equal(positions(sum).length, 3);
assert.deepEqual(parseClaim(show(sum)), sum);
assert.ok(same(parseTerm('a/b/c'), parseTerm('(a·b⁻¹)·c⁻¹')));
assert.ok(same(parseTerm('(a^2)'), parseTerm('a²')));
assert.equal(parseClaim('a /= 0').k, '≠');
assert.equal(parseClaim('a=b^2 v a=c').k, 'or');
assert.throws(() => parseClaim('9007199254740993 ∈ F'), (error) => error.code === 'numeral');

for (const source of ['a ∈ b', 'a ∈', 'F = a', 'a ∈ F = b', 'a+b = F',
  'a = b ∨ c ∈ F', 'a ∈ F ∨ c=d', 'a^{2) ∈ F', 'a^(-1} ∈ F', 'a^21 ∈ F']) {
  assert.throws(() => parseClaim(source));
}
