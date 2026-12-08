# 🐉 Maths Dragon Quest

A playful web app that **teaches, practises and tests** primary school maths for
Years 1 to 6, following the Curriculum for Wales progression.

Play it: https://e-yut.github.io/maths-dragon-quest/

## What it does

- **Six lands, one per year group** (Seedling Meadow to Dragon Peak), with 113 topics in total.
- **Learn**: every topic opens with a short introduction from Dewi the dragon and a worked example.
- **Practise**: 8 freshly generated questions with hints and two tries each.
- **Test**: one try per question, with medals for 50%, 70% and 90%.
- **Mystery Mix** and **Dragon Test**: randomly chosen topics from across the whole year.
- Topics are shuffled on every visit and every question is generated procedurally, so no two games are the same.
- Question styles: multiple choice, fill in the blanks, drag and drop (ordering, matching, sorting into bins, filling slots) and drawing (shading fractions, setting clock hands, plotting coordinates, drawing bar charts, making angles, marking number lines).
- Stars, streaks, sounds, confetti and a scratch pad. Progress is saved in the browser on that device.

## Running it

There is nothing to build or install. Open `index.html` in a modern browser, or serve the folder:

```
python -m http.server 8765
```

and visit http://127.0.0.1:8765/

## Structure

| File | Purpose |
|---|---|
| `index.html` | Entry page |
| `css/style.css` | Styles |
| `js/util.js` | Random helpers, formatting, SVG pictures and question builders (`Q`) |
| `js/gens.js` | Reusable question generators (`G`) |
| `js/y1.js` to `js/y6.js` | Topics for each year: introduction, example and generators |
| `js/engine.js` | Renders and marks each kind of question widget |
| `js/app.js` | Screens, game sessions, scoring and saved progress |
| `selftest.html` | Automated check of every generator and widget |

## Self-test

Open `selftest.html` (optionally with `?n=150` to set how many questions are generated per
generator). It generates questions from every generator, checks them for bad text, valid
answers and variety, renders each widget and confirms the model answer is marked correct.
The first line of the report reads `ALL PASSED` or lists the failures.

## Adding a topic

Add an entry to the relevant `js/yN.js` file with an `id`, `name`, `strand`, `icon`, `intro`,
`eg` (example) and `gens` (a list of generator functions), then run the self-test.
