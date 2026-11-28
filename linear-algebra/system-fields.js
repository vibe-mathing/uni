// Field assumptions of the course examples, keyed by the IDs in the generated course data.
const real = { he: 'השדה הוא ℝ (המספרים הממשיים).', en: 'The field is ℝ (the real numbers).' };
const arbitrary = { he: 'F הוא שדה כלשהו.', en: 'F is an arbitrary field.' };
const parameter = { he: 'המערכת מעל ℝ והפרמטר a ∈ ℝ.', en: 'The system is over ℝ and its parameter is a ∈ ℝ.' };

const worksheetFields = {
  ex3: {
    '3א': real, '3ב': real, '3ג': real, '4א': real, '4ב': real, '4ג': real, '4ד': real,
    '5א': real, '5ב': real, '5ג': real,
  },
  ex4: {
    '1א': real, '1ב': arbitrary, '1ג': arbitrary, '2א': real, '2ב': real, '2ג': arbitrary,
    '3א': { he: 'השדה הוא ℤ₃ (חישוב מודולו 3).', en: 'The field is ℤ₃ (arithmetic modulo 3).' },
    '3ג': arbitrary, '4א': real, '4ב': real, '4ג': real, '4ד': parameter,
  },
  quiz1: {
    '1א': real, '1ב(1)': real, '1ב(2)': real, '3ב': arbitrary, '3ב(1)': arbitrary,
    '3ב(2)': arbitrary, '3ב(3)': arbitrary, '3ב(4)': arbitrary, '3ב(5)': arbitrary,
  },
  quiz2: { '1א': real, '1ב': real, '2': real },
};

export function worksheetField(sheetId, partId) {
  return worksheetFields[sheetId]?.[partId];
}

export const systemConvention = {
  he: 'במערכת Ax = b מעל שדה F, המקדמים, אגפי ימין וערכי הנעלמים שייכים ל־F. לכן מחפשים את וקטורי הפתרון ב־Fⁿ.',
  en: 'In a system Ax = b over a field F, the coefficients, right-hand sides and unknowns take values in F. The solution vectors belong to Fⁿ.',
};

const counts = {
  he: 'במערכת עקבית מעל שדה F עם n נעלמים ו־r עמודות מובילות (|J| = r), מספר המשתנים החופשיים הוא d = n − r. לכל בחירת ערכיהם מתוך F מתאים פתרון יחיד. אם d > 0 והשדה אינסופי, יש אינסוף פתרונות. אם בשדה q איברים, יש בדיוק qᵈ פתרונות.',
  en: 'A consistent system over a field F with n unknowns and r pivot columns (|J| = r) has d = n − r free variables. Each choice of their values in F gives one solution. If d > 0 and F is infinite, there are infinitely many solutions. If F has q elements, there are exactly qᵈ solutions.',
};

const lessonWordings = {
  'Les3.solutions_empty': {
    he: 'מעל ℝ יש דוגמאות למערכת בלי פתרון, למערכת עם פתרון יחיד ולמערכת עם אינסוף פתרונות. למשל, למשוואה x₁ + x₂ = 1 מעל ℝ יש פתרון (t, 1 − t) לכל t ∈ ℝ. מעל ℤ₂ פתרונותיה הם בדיוק (0, 1) ו־(1, 0).',
    en: 'Over ℝ there are examples with no solution, one solution, and infinitely many solutions. For example, x₁ + x₂ = 1 over ℝ has a solution (t, 1 − t) for every t ∈ ℝ. Over ℤ₂ its solutions are exactly (0, 1) and (1, 0).',
  },
  'IsEchelonWith.exists_not_mem_leadingCols': counts,
  'solutions_eq_empty_or_existsUnique_or_infinite': {
    he: 'למערכת מעל שדה אינסופי F, כגון ℝ, יש אפס פתרונות, פתרון יחיד או אינסוף פתרונות. מעל שדה סופי בן q איברים, למערכת עקבית עם d משתנים חופשיים יש בדיוק qᵈ פתרונות.',
    en: 'A system over an infinite field F, such as ℝ, has no solution, exactly one solution, or infinitely many solutions. Over a finite field of q elements, a consistent system with d free variables has exactly qᵈ solutions.',
  },
};

// The remaining numerical systems from Lessons 3 and 4 are defined over ℝ in Lean.
const realExamples = new Set([
  'Les3.linear_equation', 'Les3.system_solutions', 'Les3.three_mul_eq_six',
  'Les3.A', 'Les3.A_mulVec_example', 'Les3.B₁_system', 'Les3.B₁_leadingCols',
  'Les3.B₁_solutions', 'Les3.row_ops_example', 'Les3.augmented_example',
  'Les3.whole_augmented', 'Les3.SA', 'Les3.nosol_rowEquiv', 'Les4.A', 'Les4.R_homSystem',
  'Les4.E1A', 'Les4.E2A', 'Les4.nonhomogeneous_counterexample',
]);

export function lessonSystemText(item) {
  const first = item.lean.match(/^`([^`]+)`/)?.[1];
  return { wording: lessonWordings[first], field: realExamples.has(first) ? real : undefined };
}

export function solutionCountWording(id) {
  if (id === 'reduced_system_count' || id === 'reduced_system_r_lt_n') return counts;
}
