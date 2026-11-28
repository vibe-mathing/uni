# vibe-mathing · uni

The university site of vibe-mathing: undergraduate math courses where every definition, theorem
and question is written and proved in Lean 4 with Mathlib. Hebrew first, with an English toggle;
light ("notebook") and dark ("chalkboard") themes. Live at https://vibe-mathing.github.io/uni/.

The high-school proof game is a separate site: https://vibe-mathing.github.io/LEANgame/.

## Layout

```text
uni/
├── index.html              ← the hub: list of courses
├── assets/                 ← shared styles and scripts (shell.js: language, theme, top bar)
├── linear-algebra/         ← Linear Algebra 1
│   ├── index.html, app.js  ← course home, lessons, question sheets, reasons (hash routes)
│   └── data/               ← lessons.json, sheets.json, reasons.json (generated)
└── tools/build-data.mjs    ← builds linear-algebra/data/ from the Lean project
```

A static site with no build step (vanilla ES modules), served by GitHub Pages from `main`.

## Data

`linear-algebra/data/*.json` is generated, not written by hand:

```powershell
node tools/build-data.mjs
```

It reads, on this machine:

- the mapping table at the top of each lesson file in the Lean project (WSL,
  `~/LeanGame/LeanGame/University/LinearAlgebra/Course/Lesson1…6.lean`): every course item and
  its Lean name;
- the question pages `LEANgame/university/linear algebra/questions/*.md`: every part of exercise
  sheets 1–5 and quizzes 1–2, with its Lean statement, main reasons and solution outline;
- the exported reason catalog (`~/LeanGame/checker/catalog_linear_algebra.json`).

Run it again after any of these change, and commit the JSON.

## The proof game (pilot)

`linear-algebra/#/play`: proofs in a field, by lesson, solved in a claim | reason table that is
checked row by row as the student types.

- Lesson 1: the field axioms (lesson 1, exercise sheet 1, quiz 1 and a few extra questions).
- Lesson 2: the characteristic in any field (1 + 1 = 0 ⇒ a + a = 0, −a = a, (a + b)² = a² + b²;
  1 + 1 + 1 = 0 ⇒ (a + b)³ = a³ + b³; 6·1 = 0 ⇒ 2·1 = 0 or 3·1 = 0), and questions set in ℤₙ
  (`zmod: n`): −2 = 3 and 2⁻¹ = 3 in ℤ₅, solving 3x + 4 = 0 in ℤ₇, and ℤ₁₂ is not a field
  (`assume: true`: assume the field axioms, reach ⊥).
  - In ℤₙ the reason "calculation in ℤₙ" checks equations and inequations between numbers built
    with + and · (Lean: `decide`); − and ⁻¹ are not read off a table but come from the axioms.
  - With the help "order and simplification" on, sums and products of numbers are also calculated
    mod n as bookkeeping (Lean: `ring_nf <;> reduce_mod_char`), and the row says so.
  - In Lean, F is `ZMod n` (a `local notation`); for prime n its field axioms come from Mathlib.
  - A contradiction is the claim ⊥ (type ⊥ or סתירה), from rows x = y and x ≠ y.

Each question has a level, set by the `level` field in `questions.js`:

| Level | Tools | Lean context |
|---|---|---|
| 1 · one step per row (question 1 only) | none: every row is one axiom or proved claim, applied once | `h : LinAlg.FieldAxioms F` |
| 2 · up to 3 laws per row | a row lists up to 3 laws (axioms or proved identities), each applied exactly once; bookkeeping (order, brackets, 0 in sums, 1 in products) is free and uncounted, also for theorems, transitivity and the last row; inference rules and claims with conditions stand alone | same; `ac_rfl` and `simp only [h.add_zero, …]` for the bookkeeping |
| 3 · computation | as level 2, plus "computation": expanding, collecting terms, using earlier rows; numerals 2, 3, … | `[Field F]`, `linear_combination` |

- `game/expr.js` reads and prints claims (`a + (−a) = 0`, `a·b = a·c`, `a = 1 ∨ a = −1`; the
  course's `a − b`, `a²`, `a³`, `ab` and numerals are accepted).
- `game/rules.js` holds the reasons and the checker. One row is one step: one instance of a law
  (an axiom or a proved identity), at one or more of the places where it appears; a theorem with
  its premises cited; a rule of inference (given, transitivity, symmetry, substitution, adding to /
  multiplying both sides, ruling out a case); or a tool of the level. Equations and `≠` may be
  written either way round. Each accepted row also gets an exact Lean proof term, so a finished
  table is a Lean proof.
- `game/multi.js` checks a row with several laws: it matches laws up to order and brackets (sums and products as lists), searches from both ends for a meeting point that uses each listed law exactly once, and writes the Lean chain (`congrArg` per law, `ac_rfl` between). A row that would also work without one of its laws is refused, with that law named.
- The two helps of levels 2 and 3 are switches on the question page ("הקלות"), on by default and kept in localStorage (`uni.la.ease`): "up to 3 laws per row" and "automatic order and simplification". Off, a row is checked strictly (one law per row; laws only where they literally appear). Every accepted row reports the help it relied on (`help`: several, order, zero, one), shown under the row with ✦; a row refused with help off says whether and how the help would have accepted it; the finished box counts the helped rows. Bookkeeping the student cites (axioms 1, 2, 3, 5, 6, 7) is their own step, not help.
- `game/poly.js` is the computation tool: it turns both sides into polynomials with integer
  coefficients (each `x⁻¹` is an atom) and looks for integers and monomials with
  claim = Σ c·m·(cited row). Dividing by a number is refused, since 2 = 0 in ℤ₂.
- `game/questions.js` lists the questions: level, givens, goal, the claims proved so far that it
  may use, a hint and a model solution.
- `game/play.js` is the screen.

`node tests/game.mjs` checks every model solution, checks that wrong steps are rejected, and
writes `tests/out/GamePilot.lean`. Compile that file in WSL (it imports
`LeanGame.University.LinearAlgebra.Questions.Ex1`) to confirm that Lean accepts what the browser
accepted.

## Next

More questions in the game: the calculations (complex numbers, ℤₙ, matrices, row reduction)
and the proofs with cases, contradiction or "there exists".
