// Small, generic array/number helpers used by the game logic.

export function shuffle(arr) {
  const a = arr.slice()
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export function pickRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)]
}

// Inclusive on both ends.
export function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}
