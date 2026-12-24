# Word Builder 🐣

A small, colorful word-completion game for young children (ages ~5–10). A word
appears with a few missing letters, and the player taps letter buttons to fill
in the blanks. Play 10 words, then see your score!

Built with **React + Vite** — no backend, no database, just a frontend.

---

## ⚠️ Why this repo exists (please read)

**This project is intentionally imperfect.**

It was created as a shared practice ground for **code review and refactoring**.
The game works, but the code has deliberate rough edges baked in — the kind of
maintainability problems you'd find and clean up in a real review. Part of the
exercise is spotting them yourself.

**You are invited to make it better.** 🎉

Fork it, pick something that bugs you, refactor it, and open a pull request.
Everyone learns from seeing different people's approaches to cleaning up the
same starting point — there's no single "correct" answer. Beginners and
experienced devs are equally welcome.

See **[CONTRIBUTING.md](./CONTRIBUTING.md)** for ideas on where to start.

> Please don't treat this code as an example of good React style — that's the
> whole point. The "before" picture is supposed to look like this.

---

## 🎮 Game rules

1. A word (2–6 letters) appears with up to 3 letters hidden as empty slots.
2. Below it are letter buttons: the missing letters plus a few extra
   (distractor) letters.
3. Tap a letter to fill the next empty slot, left to right.
4. When all the blanks are filled, the game checks your answer.
5. You get **two attempts** per word. A wrong first try lets you try again.
6. Correct answers are worth points; the running score is shown at the top.
7. After **10 words**, a results screen shows your correct answers, incorrect
   answers, and total score.
8. Hit **Play Again** to start a fresh game.

---

## 🚀 Getting started

You'll need [Node.js](https://nodejs.org/) (v18 or newer) and npm.

```bash
# 1. install dependencies
npm install

# 2. start the dev server (opens a local URL, usually http://localhost:5173)
npm run dev
```

### Other scripts

```bash
# build a production bundle into dist/
npm run build

# preview the production build locally
npm run preview
```

---

## 🗂️ Project structure

```
word-builder/
├── index.html          # Vite entry HTML
├── package.json
├── vite.config.js
├── src/
│   ├── main.jsx        # mounts the React app
│   ├── App.jsx         # the whole game (intentionally one big component)
│   ├── words.js        # the built-in list of words
│   ├── App.css         # game styling
│   └── index.css       # base styles / background
├── README.md
├── CONTRIBUTING.md
└── LICENSE
```

---

## 🛠️ How to practice

Read through the code, trust your own judgment about what could be clearer,
safer, or better organized, and improve it. There's no single "right" answer —
seeing how different people clean up the same starting point is the whole point.

Have fun, and happy refactoring! 💛

---

## License

[MIT](./LICENSE)
