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

`linear-algebra/#/play`: seven proofs from the field axioms (lesson 1 and exercise sheet 1),
solved in a claim | reason table that is checked row by row as the student types.

- `game/expr.js` reads and prints claims (`a + (−a) = 0`, `a·b = a·c`, `a = 1 ∨ a = −1`; the
  course's `a − b`, `a²`, `ab` are accepted).
- `game/rules.js` holds the reasons and the checker. One row is one step: a law (an axiom or a
  proved identity) applied once at one place, a theorem with its premises cited, or a rule of
  inference (given, transitivity, symmetry, substitution, adding to / multiplying both sides).
  Each accepted row also gets an exact Lean proof term, so a finished table is a Lean proof.
- `game/questions.js` lists the questions: givens, goal, the reasons allowed (logic, axioms and
  the claims proved so far), a hint and a model solution.
- `game/play.js` is the screen.

`node tests/game.mjs` checks every model solution, checks that wrong steps are rejected, and
writes `tests/out/GamePilot.lean`. Compile that file in WSL (it imports
`LeanGame.University.LinearAlgebra.Questions.Ex1`) to confirm that Lean accepts what the browser
accepted.

## Next

More questions in the game: the calculations (complex numbers, ℤₙ, matrices, row reduction)
and the proofs with cases, contradiction or "there exists".
