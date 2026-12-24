export function shuffle(arr) {
  const a = arr.slice()
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    const t = a[i]
    a[i] = a[j]
    a[j] = t
  }
  return a
}

export function pickRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)]
}

export function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1)
}

export function calcPercent(part, total) {
  return Math.round((part / total) * 100)
}

export function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}
