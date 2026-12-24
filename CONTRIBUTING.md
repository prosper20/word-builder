# Contributing to Word Builder

Thanks for stopping by! 👋

This repo is a **learning playground for refactoring and code review**. The app
works, but the code was written to be intentionally messy so that people can
practice improving it. There is no single "right" refactor — different people
will clean it up in different ways, and that's exactly what makes it useful to
learn from.

## How to contribute

1. **Fork** this repository to your own account.
2. **Clone** your fork and install dependencies:
   ```bash
   npm install
   npm run dev
   ```
3. **Create a branch** for your change:
   ```bash
   git checkout -b refactor/split-app-component
   ```
4. **Make your improvement.** Keep the game working — if you change behavior,
   say so in your PR.
5. **Open a pull request** back to this repo. In the description, explain:
   - what you changed,
   - why you think it's an improvement,
   - anything you deliberately left alone.

## Ideas for first contributions

You're welcome to invent your own, but here are some starting points:

- **Split up `App.jsx`.** It currently does everything. Try extracting the word
  display, the letter buttons, and the results screen into their own components.
- **Extract the game logic.** Building a round, choosing hidden letters, and
  checking answers could live in plain helper functions or a custom hook.
- **Trim unnecessary state.** Some values are stored in state even though they
  can be derived from other values.
- **Make naming consistent.** The code mixes styles like `camelCase` and
  `snake_case`.
- **Reduce duplication.** For example, the array-shuffle and class-name building
  appear in more than one place.
- **Improve accessibility.** Add keyboard support, ARIA labels, and feedback
  that doesn't rely on color alone.
- **Add tests.** There are currently none — even a few would help.

## Guidelines

- Keep pull requests **small and focused**. One idea per PR is easier to review
  and easier to learn from.
- Be **kind and constructive** in reviews. People are here to learn.
- It's fine to open a PR that is "a different way of doing the same thing" —
  comparing approaches is part of the point.

Happy refactoring! 💛
