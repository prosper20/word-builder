# Architecture

> Note: this doc was written early on and may be out of date.

## Overview

Word Builder is a small single-page React app built with Vite. There is no
backend and no database — everything runs in the browser.

## Data flow

The word list lives in `src/words.js` as a flat array. When a round starts,
`src/game.js` picks a random word, chooses which letters to hide, and builds the
set of letter buttons (the hidden letters plus some random distractors). The
component just renders that round and tracks the player's progress.

Originally the plan was to split the words into difficulty levels (see
`src/data/extra-words.json`) and let the player choose easy / medium / hard, but
that was never wired up. The app still only uses the flat list in `words.js`.

## Components

- `main.jsx` — mounts the React tree.
- `App.jsx` — the play screen and game state.
- `components/ResultsCard.jsx` — the end-of-game results screen.
- `game.js` — pure round-generation logic (no React).
- `utils.js` — small generic array/number helpers used by `game.js`.

## State

All game state is kept in React hooks inside the main component: the current
word, which positions are hidden, what the player has filled in, how many
attempts are left, and the running tallies for correct / incorrect / score.

## Styling

Global styles and the page background are in `src/index.css`. The game's own
styles are in `src/App.css`.

## Ideas / future work

- Difficulty selection using the tiered word list.
- Sound effects and nicer win animations.
- Keyboard support so letters can be typed, not just tapped.
- Persisting a high score in localStorage.
