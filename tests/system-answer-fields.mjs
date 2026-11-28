import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { worksheetField, lessonSystemText, solutionCountWording } from '../linear-algebra/system-fields.js';
import { solutionForm, solutionResult, checkSolutionAnswer } from '../linear-algebra/game/parameter-solution-form.js';
import { checkUniqueSolution } from '../linear-algebra/game/parameter-expressions.js';
import { parameterAnswer } from '../linear-algebra/game/parameter-answer.js';

const lessons = JSON.parse(readFileSync(new URL('../linear-algebra/data/lessons.json', import.meta.url), 'utf8'));
const item = declaration => lessons.flatMap(l => l.items).find(it => it.lean.startsWith('`' + declaration + '`'));
assert.match(lessonSystemText(item('Les3.solutions_empty')).wording.he, /ℝ.*ℤ₂/);
assert.match(lessonSystemText(item('solutions_eq_empty_or_existsUnique_or_infinite')).wording.en, /infinite field.*consistent system.*qᵈ/);
assert.match(solutionCountWording('reduced_system_r_lt_n').en, /consistent system.*d > 0/i);
assert.match(lessonSystemText(item('Les3.B₁_system')).field.en, /ℝ/);
assert.match(worksheetField('ex4', '3א').en, /ℤ₃/);
assert.match(worksheetField('ex4', '4ד').he, /ℝ.*a ∈ ℝ/);
assert.match(worksheetField('quiz1', '1ב(1)').he, /ℝ/);

const savedDocument = globalThis.document;
try {
  for (const lang of ['he', 'en']) {
    globalThis.document = { documentElement: { lang } };
    assert.match(parameterAnswer({}), /a ∈ ℝ/);
    const unique = ['1/(a+1)', '(a-1)/(a+1)', '1/(a+1)'];
    const values = { uniqueX1: unique[0], uniqueX2: unique[1], uniqueX3: unique[2] };
    assert.equal(checkUniqueSolution(unique), null);
    assert.match(solutionForm(values), /data-key="familyElement"/);
    const legacy = {...values, familyX1:'t', familyX2:'1-2t', familyX3:'t'};
    assert.match(solutionForm(legacy), /value="coordinates" selected/);
    assert.equal(checkSolutionAnswer(legacy), null);
    for (const expression of ['(0,1,0) + u(1,-2,1)', '(q,a-2q,q)', '(3-2t,4t-5,3-2t)']) {
      const free = {...legacy, familyMode:'element', familyElement:expression};
      assert.equal(checkSolutionAnswer(free), null);
      assert.match(solutionResult(free), /<mtable>/);
      assert.match(solutionResult(free), /∈ ℝ/);
    }
    for (const invalid of ['(a,1-2a,a)', '(0,1,0)', '(t,1-t,t)', '(t,1-2t)', '']) {
      assert.equal(checkSolutionAnswer({...values, familyElement: invalid}).key, 'familyElement');
    }
    assert.equal(checkSolutionAnswer({...values, uniqueX1:'1/a', familyElement:'(q,1-2q,q)'}).key, 'uniqueX1');
    assert.equal(checkSolutionAnswer({...legacy, familyMode:'coordinates', familyElement:'invalid'}), null);
  }
} finally {
  if (savedDocument === undefined) delete globalThis.document;
  else globalThis.document = savedDocument;
}
