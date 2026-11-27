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

## Next

Solving the questions in the game itself (claim | reason tables checked by Lean), as on the
high-school site.
