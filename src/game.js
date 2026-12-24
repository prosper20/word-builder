import { WORDS } from './words.js'
import { pickRandom, randomInt, shuffle } from './utils.js'

export const TOTAL_ROUNDS = 10
export const ATTEMPTS_PER_WORD = 2
export const POINTS_PER_CORRECT = 10

// At most this many letters are hidden, and never the whole word.
const MAX_MISSING_LETTERS = 3
// Extra wrong letters shown alongside the missing ones.
const DISTRACTOR_COUNT = 3
const ALPHABET = 'abcdefghijklmnopqrstuvwxyz'.split('')

// Builds one round: the word, which positions are blank (left-to-right), and
// the shuffled set of letter choices (the missing letters plus distractors).
export function createRound() {
  const word = pickRandom(WORDS)
  const maxHidden = Math.min(MAX_MISSING_LETTERS, word.length - 1)
  const hiddenCount = randomInt(1, maxHidden)

  const missingPositions = pickPositions(word.length, hiddenCount)
  const requiredLetters = missingPositions.map((pos) => word[pos])

  return { word, missingPositions, choices: buildChoices(requiredLetters) }
}

function pickPositions(wordLength, count) {
  const positions = new Set()
  while (positions.size < count) {
    positions.add(randomInt(0, wordLength - 1))
  }
  // Ascending so the player fills blanks left-to-right.
  return [...positions].sort((a, b) => a - b)
}

function buildChoices(requiredLetters) {
  const choices = [...requiredLetters]
  while (choices.length < requiredLetters.length + DISTRACTOR_COUNT) {
    choices.push(pickRandom(ALPHABET))
  }
  return shuffle(choices)
}
