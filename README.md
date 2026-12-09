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

## Version 2: music and read-aloud

This branch (`version-2`, the default) adds sound. The original app is kept unchanged on the `version-1` branch.

- **Background music**: a gentle looping tune generated in the browser (no audio files). It starts after the first tap or key press and can be switched off with the 🎵 button.
- **Read aloud**: each question and its instruction, and each topic's introduction and example, are read out automatically using the browser's speech synthesis. Headers, the question counter, the topic title and the answer options are not read. Switch it on or off with the 🗣️ button; **🔈 Read to me** repeats the text at any time.
- The 🔔 button switches the sound effects on or off. All three choices are remembered on the device.
- The app picks the most natural British English voice installed, so voice quality depends on the browser and device (Microsoft Edge and Chrome offer the most natural voices).

## Version 3: the walk-around school

The `version-3` branch turns the menus into a 2D school you can explore. Versions 1 and 2 stay unchanged on their own branches.

- **Free roaming**: a corridor leads to six classrooms (one per year group) and a shop. Each topic is a desk: **sit down** to open its introduction, practice and test, and **stand up** to leave. The teacher's desk holds the Mystery Mix and the Dragon Test.
- **Avatars**: four boys and four girls. Everyone starts in a bottle green polo shirt with black shorts or a black skirt.
- **Shop**: 50 outfits and accessories (hats, tops, jumpers, hoodies, trousers, shoes, backpacks, balls, a tennis racket and more). Each one is greyed out until it is unlocked with a key, and can then be bought with dragon coins. The mirror in the shop changes the outfit or the avatar.
- **Rewards**: a test gives 1 dragon coin 🪙 per correct answer. A finished practice gives 1 key 🗝️, or 2 for a perfect score.
- **Controls**: arrow keys to walk, `,` for action and `.` for cancel (Escape also cancels); or click or tap where you want to go. Touch screens get an 8-way pad with A (action) and B (cancel) buttons. The `,` and `.` keys do nothing while you are typing an answer.
- **Number pad**: answers that need a number open an on-screen number pad. Word answers use the device keyboard.
- **Voice**: the 👩 / 👨 button switches the narrator between a female and a male voice. If the device has no voice of that kind, the pitch is changed instead.
- Dewi the dragon is now red.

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
| `js/audio.js` | Background music, and turning questions into spoken words |
| `js/avatar.js` | Avatars, the 50 shop items and how they are drawn |
| `js/world.js` | The school map: rooms, desks, movement and controls |
| `js/shop.js` | Shop, wardrobe mirror and avatar chooser |
| `js/app.js` | Screens, game sessions, scoring, number pad and saved progress |
| `selftest.html` | Automated check of every generator and widget |

## Self-test

Open `selftest.html` (optionally with `?n=150` to set how many questions are generated per
generator). It generates questions from every generator, checks them for bad text, valid
answers and variety, renders each widget and confirms the model answer is marked correct.
The first line of the report reads `ALL PASSED` or lists the failures.

## Adding a topic

Add an entry to the relevant `js/yN.js` file with an `id`, `name`, `strand`, `icon`, `intro`,
`eg` (example) and `gens` (a list of generator functions), then run the self-test.
