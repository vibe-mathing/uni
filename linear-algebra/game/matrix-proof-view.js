import { L, esc, md, lang } from '../../assets/js/shell.js';
import { blankRow, savedRows, citationTokens, deleteRow, undoDeletion, insertIntermediateRows } from './proof-rows.js';
import { store, rowsKey, solvedKey, modelLoadedKey, proofProgress } from './proof-progress.js';
import { checkMatrixRows, matrixModel } from './matrix-proofs.js';
import { findMatrixHelp } from './matrix-proof-help.js';
import { matrixReasonSearch, bindMatrixReasonSearch } from './matrix-reason-search.js';

const t = (he, en) => L({he, en});
export const tableLabel = () => t('הוכחה בטבלת טענה ונימוק', 'Claim–reason proof');
const claimLabel = () => t('טענה', 'Claim');
const reasonLabel = () => t('נימוק', 'Reason');
const reasonLabels = q => ({given:t('נתון', 'Given'), ...q.reasons});
const easeKey = 'uni.la.ease';
function proofText(label) {
  return md(L(label)).replace(/\[([^<>\[\]]+;[^<>\[\]]+)\]/g, (original, entries) => {
    const rows = entries.split(';').map(row => row.trim().split(/\s+/));
    if (rows.some(row => row.length !== rows[0].length)) return original;
    return `<span class="mp-matrix" dir="ltr" role="math" aria-label="${original}" style="grid-template-columns:repeat(${rows[0].length},auto)">
      ${rows.flat().map(entry => `<span>${entry}</span>`).join('')}</span>`;
  });
}
const sourcePart = (q, sheet) => L(sheet.name) + ' · ' +
  (lang() === 'he' ? q.part : q.part.replace(/[א-ת]/g, letter => 'abcdefghijklmnopqrstuvwxyz'['אבגדהוזחטיכלמנסעפצקרשת'.indexOf(letter)] ?? letter));

export function matrixProofCard(q, sheet) {
  const {solved, inProgress, modelLoaded} = proofProgress(q.id);
  return `<a class="card" href="#/play/${esc(q.id)}${inProgress ? '?resume=1' : ''}">
    <span class="num">${esc(sourcePart(q, sheet))}</span><h3>${md(L(q.title))}</h3>
    <div class="meta"><span class="badge k-proof">${tableLabel()}</span>
    ${inProgress ? `<span class="badge stage">${t('בתהליך', 'In progress')}</span>` : ''}
    ${solved ? `<span class="badge k-example">✓ ${t('נפתר', 'Solved')}</span>` : ''}
    ${modelLoaded ? `<span class="badge">${t('נטען פתרון לדוגמה', 'Model solution loaded')}</span>` : ''}</div></a>`;
}

export function matrixProofPage(q, sheet) {
  return `<section class="hero"><div class="wrap">
    <p class="crumbs"><a href="#/play?lesson=${q.lesson}">${t('תרגול', 'Practice')} · ${t('שיעור', 'Lesson')} ${q.lesson}</a> ·
      <a href="#/sheet/${q.sheet}?part=${encodeURIComponent(q.part)}">${esc(sourcePart(q, sheet))}</a></p>
    <h1>${md(L(q.title))}</h1><p class="lede">${proofText(q.prompt)}</p>
    </div></section>
    <section class="section" id="matrix-proof"><div class="wrap">
    <h2>${tableLabel()}</h2><p>${t('כשהחיפוש האוטומטי פעיל, בחרו טענה ולחצו Enter כדי להוסיף אותה להוכחה עם נימוק תקף. אפשר גם לבחור נימוק בעצמכם ולסמן את השורות שעליהן הסתמכתם.', 'With automatic reasons on, choose a claim and press Enter to add it to your proof with a valid reason. You can also choose a reason yourself and select the rows it uses.')}</p>
    <div class="game mp-editor"><div class="g-ease"><label><input data-auto type="checkbox">
      ${t('חיפוש נימוק אוטומטי בלחיצה על Enter', 'Find a reason automatically on Enter')}</label></div>
    <table class="mp-table"><thead><tr><th scope="col">#</th>
      <th scope="col">${claimLabel()}:</th><th scope="col">${reasonLabel()}:</th><th scope="col"><span class="mp-sr">${t('פעולות שורה', 'Row actions')}</span></th>
    </tr></thead><tbody data-rows></tbody></table>
    ${matrixReasonSearch()}
    <div class="g-actions"><button class="btn-ghost" type="button" data-add>+ ${t('הוספת שורה', 'Add row')}</button>
      <button class="btn-ghost" type="button" data-undo hidden>${t('ביטול מחיקת שורה', 'Undo row deletion')}</button></div>
    <div data-completion role="status" tabindex="-1"></div></div>
    <details class="outline"><summary>${t('רמז', 'Hint')}</summary><p>${md(L(q.hint))}</p></details>
    <details class="outline" data-model><summary>${t('הצגת פתרון לדוגמה', 'Show a model solution')}</summary><div data-model-rows></div></details>
    </div></section>`;
}

function options(labels, selected, placeholder) {
  const sorted = Object.entries(labels).sort(([,a],[,b]) => L(a).localeCompare(L(b), lang()));
  return '<option value="">' + esc(placeholder) + '</option>' + sorted.map(([id, text]) =>
    `<option dir="auto" value="${esc(id)}"${selected === id ? ' selected' : ''}>${esc(L(text))}</option>`).join('');
}

function proofRow(q, row, i) {
  const number = i + 1;
  const numbered = label => label + ' · ' + number;
  return `<tr data-row="${i}">
    <th scope="row">${number}</th>
    <td><span class="mp-mobile">${claimLabel()}:</span><label class="mp-choice">
      <select data-field="claim" dir="auto" aria-label="${numbered(claimLabel())}">
      ${options(q.claims, row.claim, t('בחרו טענה…', 'Choose a claim…'))}</select>
      <span aria-hidden="true" data-full-claim></span></label></td>
    <td><span class="mp-mobile">${reasonLabel()}:</span><label class="mp-choice">
      <select data-field="reason" dir="auto" aria-label="${numbered(reasonLabel())}">
      ${options(reasonLabels(q), row.reason, t('בחרו נימוק…', 'Choose a reason…'))}</select>
      <span aria-hidden="true" data-full-reason></span></label><div data-refs></div>
      <div class="mp-tools"><button type="button" class="g-find" data-find-reason>${t('חיפוש נימוק', 'Search reasons')}</button>
      <button type="button" class="g-find" data-infer>${t('השלמת נימוק', 'Fill in a reason')}</button></div>
      <div class="mp-status" aria-live="polite" data-status></div></td>
    <td><button type="button" class="g-del" data-delete aria-label="${t('מחיקת שורה', 'Delete row')} ${number}">×</button></td>
    </tr>`;
}

function modelTable(q) {
  const reasons = reasonLabels(q);
  return `<table class="mp-table mp-model"><thead><tr><th scope="col">#</th><th scope="col">${claimLabel()}</th>
    <th scope="col">${reasonLabel()}</th></tr></thead><tbody>${matrixModel(q).map((row,i) =>
    `<tr><th scope="row">${i + 1}</th><td>${proofText(q.claims[row.claim])}</td><td>${md(L(reasons[row.reason]))}
    ${row.cited ? `(<bdi dir="ltr">${row.cited}</bdi>)` : ''}</td></tr>`).join('')}</tbody></table>`;
}

export function bindMatrixProof(root, q, resume) {
  const saved = store.get(rowsKey(q.id), null);
  const rows = savedRows(saved).map(row => ({
    claim:row?.claim || '', reason:row?.reason || '', cited:row?.cited || '', helped:row?.helped === true,
  }));
  const deletions = saved?.deletions || [];
  if (!rows.length) rows.push(blankRow());
  const body = root.querySelector('[data-rows]');
  const auto = root.querySelector('[data-auto]');
  const completion = root.querySelector('[data-completion]');
  auto.checked = store.get(easeKey, {}).autoAxiom ?? true;
  const focusRow = index => body.rows[index]?.querySelector('select').focus();
  const draw = () => { body.innerHTML = rows.map((r,i) => proofRow(q,r,i)).join(''); };
  const messages = {
    ok:t('✓ השורה נכונה', '✓ Correct step'),
    reason:t('הנימוק שבחרתם אינו מוכיח את הטענה הזאת.', 'The selected reason does not establish this claim.'),
    citations:t('בדקו אילו שורות קודמות מוכיחות את ההנחות של הנימוק.', 'Check which earlier, justified rows establish the premises of this reason.'),
  };
  function refresh(save, extend = true) {
    const {states, solved} = checkMatrixRows(q, rows);
    if (extend && !solved && states.at(-1) === 'ok') {
      const blank = blankRow();
      body.insertAdjacentHTML('beforeend',proofRow(q,blank,rows.length));
      rows.push(blank);
      states.push('empty');
    }
    for (const [i, tr] of Array.from(body.rows).entries()) {
      const row = rows[i];
      tr.querySelector('[data-full-claim]').innerHTML = proofText(q.claims[row.claim]) || t('בחרו טענה…', 'Choose a claim…');
      tr.querySelector('[data-full-reason]').innerHTML = md(L(reasonLabels(q)[row.reason])) || t('בחרו נימוק…', 'Choose a reason…');
      const refs = citationTokens(row.cited);
      const citeButtons = rows.slice(0,i).map((prev,j) => prev.claim ? `<button type="button" class="chip" data-cite="${j + 1}"
        aria-label="${esc(t('שורה', 'Row') + ' ' + (j + 1) + ' · ' + L(q.claims[prev.claim]))}"
        aria-pressed="${refs.includes(String(j + 1))}">${j + 1}</button>` : '').join('');
      const missing = refs.filter(ref => ref.startsWith('×')).map(ref => `<button type="button" class="chip" data-cite="${esc(ref)}" aria-pressed="true">
        ${t('שורה שנמחקה', 'Deleted row')} ${esc(ref)} ×</button>`).join('');
      tr.querySelector('[data-refs]').innerHTML = citeButtons || missing ? `<div class="mp-refs"><span>${t('על איזה שורות הסתמכת:', 'Which rows did you use:')}</span>${citeButtons}${missing}</div>` : '';
      const helped = states[i] === 'ok' && row.helped ? ' · ' + t('הנימוק הושלם אוטומטית', 'Reason filled in automatically') : '';
      tr.querySelector('[data-status]').textContent = (messages[states[i]] ?? '') + helped;
      tr.dataset.state = states[i];
    }
    completion.innerHTML = solved ? `<p class="g-solved"><b>✓ ${t('ההוכחה הושלמה!', 'Proof complete!')}</b></p>` : '';
    root.querySelector('[data-undo]').hidden = !deletions.length;
    if (save) {
      store.set(rowsKey(q.id), {rows, deletions});
      if (solved) store.set(solvedKey(q.id), true);
    }
    return states;
  }
  function advanceFrom(i) {
    if (rows[i].claim === q.goal && completion.firstElementChild) completion.focus();
    else focusRow(i + 1);
  }
  function infer(tr, advance) {
    const i = Number(tr.dataset.row);
    const result = findMatrixHelp(q, rows, i);
    if (result) {
      const assisted = !rows[i].reason || result.row.cited !== rows[i].cited || result.intermediate.length > 0;
      const extra = result.intermediate.map(r => ({...r, helped:true}));
      insertIntermediateRows(rows, deletions, i, extra);
      const target = i + extra.length;
      rows[target] = {...result.row, helped:assisted || rows[target].helped};
      draw(); refresh(true);
      if (advance) advanceFrom(target);
      else focusRow(target);
    } else tr.querySelector('[data-status]').textContent = rows[i].claim
      ? t('לא נמצא נימוק מתאים. בדקו את השורות הקודמות ואת הבחירות בשורה זו.', 'No reason found. Check the earlier steps and your selections on this row.')
      : t('בחרו תחילה טענה.', 'Choose a claim first.');
  }
  root.onchange = event => {
    if (event.target === auto) {
      store.set(easeKey, {...store.get(easeKey, {}), autoAxiom:auto.checked});
      return;
    }
    const field = event.target.dataset.field;
    if (!field) return;
    const row = rows[Number(event.target.closest('tr').dataset.row)];
    row[field] = event.target.value;
    row.helped = false;
    refresh(true);
  };
  root.onkeydown = event => {
    if (!auto.checked || event.key !== 'Enter' || event.isComposing || !event.target.matches('[data-field="claim"]')) return;
    const tr = event.target.closest('tr');
    const i = Number(tr.dataset.row);
    if (!rows[i].claim) return;
    event.preventDefault();
    if (event.repeat) return;
    if (tr.dataset.state === 'ok') advanceFrom(i);
    else infer(tr, true);
  };
  root.onclick = event => {
    const button = event.target.closest('button');
    if (!button) return;
    const tr = button.closest('[data-row]');
    const index = Number(tr?.dataset.row);
    if (button.hasAttribute('data-add')) {
      rows.push(blankRow());
      draw(); refresh(true);
      body.lastElementChild.querySelector('select').focus();
    } else if (button.hasAttribute('data-delete')) {
      deleteRow(rows, deletions, index);
      draw(); refresh(true, false);
      focusRow(Math.min(index, rows.length - 1));
    } else if (button.hasAttribute('data-undo') && deletions.length) {
      const restored = undoDeletion(rows, deletions);
      draw(); refresh(true); focusRow(restored);
    } else if (button.hasAttribute('data-cite')) {
      const n = button.dataset.cite;
      const refs = new Set(citationTokens(rows[index].cited));
      if (refs.has(n)) refs.delete(n); else refs.add(n);
      rows[index].cited = [...refs].sort((a,b) => Number(a) - Number(b)).join(', ');
      rows[index].helped = false;
      refresh(true);
      (tr.querySelector(`[data-cite="${n}"]`) || tr.querySelector('[data-field="reason"]')).focus();
    } else if (button.hasAttribute('data-infer')) infer(tr, false);
  };
  bindMatrixReasonSearch(root, q, {row:i => rows[i], choose(i, reason) {
    rows[i].reason = reason;
    rows[i].helped = false;
    body.rows[i].querySelector('[data-field="reason"]').value = reason;
    refresh(true);
  }});
  const model = root.querySelector('[data-model]');
  model.ontoggle = () => {
    if (!model.open) return;
    model.querySelector('[data-model-rows]').innerHTML = modelTable(q);
    store.set(modelLoadedKey(q.id), true);
  };
  draw();
  const states = refresh(false);
  if (resume) body.rows[Math.max(0, states.findIndex(s => s !== 'ok'))].querySelector('select').focus();
}
