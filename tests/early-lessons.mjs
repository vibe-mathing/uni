import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { earlyContent, earlyTexts, earlyLinks } from '../linear-algebra/early-lessons.js';
import { workbook, checkAnswer } from '../linear-algebra/game/workbook.js';
import { QUESTIONS, practiceForItem } from '../linear-algebra/game/questions.js';
import { eliminations } from '../linear-algebra/game/elimination-view.js';

const catalog = name => JSON.parse(readFileSync(new URL('../linear-algebra/data/'+name+'.json',import.meta.url)));
const activities = [...QUESTIONS,...workbook,...eliminations];
const sheets = catalog('sheets');
for (const lesson of catalog('lessons').slice(0,3)) {
  const {n,items} = lesson, content = earlyContent[n];
  assert.deepEqual(Object.keys(earlyTexts[n-1]),items.map(content.key));
  const accessible = new Set();
  for (const item of items) {
    for (const language of ['he','en']) assert.ok(content.wording(item)[language].length > 15, item.wording);
    const attached = workbook.filter(q => q.lesson === n && q.concept && item.lean.includes('`'+q.concept+'`'));
    const links = [...earlyLinks(content.key(item)),...practiceForItem(n,item).map(q => q.id),...attached.map(q => q.id)];
    links.forEach(id => { assert.ok(activities.some(q => q.id === id && (q.lesson || 3) === n),id); accessible.add(id); });
    if (item.kind === 'exercise') assert.ok(links.length, item.wording);
  }
  for (const sheet of sheets) for (const part of sheet.parts.filter(p => p.stage === 'les'+n)) {
    const routes = activities.filter(q => q.sheet === sheet.id && q.part === part.id);
    assert.ok(routes.length,sheet.id+' '+part.id);
    routes.forEach(q => accessible.add(q.id));
  }
  for (const q of activities.filter(q => q.lesson === n && !q.sheet && !q.tutorial)) assert.ok(accessible.has(q.id),q.id);
}
const ids = workbook.find(q => q.id === 'les1-complex-identities').steps[0].answers;
assert.equal(checkAnswer(ids[2],['0-a','(-1)*b']),null);
assert.ok(checkAnswer(ids[2],['-a','b']));
const fields = workbook.find(q => q.id === 'les1-residue-fields').steps[1].answers;
assert.equal(checkAnswer(fields[2],['true']),null);
assert.ok(checkAnswer(fields[3],['true']));
const pair = workbook.find(q => q.id === 'les1-residue-fields').steps[2].answers[1];
for (const v of [['6','2'],['3','4'],['-8','3']]) assert.equal(checkAnswer(pair,v),null);
for (const v of [['0','1'],['2','4'],['1/2','4']]) assert.ok(checkAnswer(pair,v));
