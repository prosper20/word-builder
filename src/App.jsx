import { useState, useEffect } from 'react'
import { WORDS } from './words.js'
import './App.css'

// Word Builder
// NOTE: This whole game lives in one big component on purpose. See the README -
// this project is a playground for practicing refactoring, so the code is
// intentionally a bit messy (one giant component, duplicated bits, mixed
// naming, etc). Please don't take it as an example of good React style :)

const TOTAL_ROUNDS = 10

function App() {
  // ---- a big pile of state, some of it not really needed ----
  const [cur_index, setCurIndex] = useState(0)          // which round we're on (0-9)
  const [currentWord, setCurrentWord] = useState('')
  const [missing_positions, setMissingPositions] = useState([])
  const [missingCount, setMissingCount] = useState(0)   // redundant: === missing_positions.length
  const [filledSlots, setFilledSlots] = useState({})    // { positionIndex: letter }
  const [letterChoices, setLetterChoices] = useState([])
  const [attempts_left, setAttemptsLeft] = useState(2)
  const [feedback, setFeedback] = useState('')          // '' | 'correct' | 'wrong'
  const [correctCount, setCorrectCount] = useState(0)
  const [wrong_total, setWrongTotal] = useState(0)
  const [score, setScore] = useState(0)                 // redundant: basically correctCount * 10
  const [gameOver, setGameOver] = useState(false)
  const [is_locked, setIsLocked] = useState(false)      // stop clicks while showing feedback

  // set up the very first word when the app loads
  useEffect(() => {
    newRound()
    // eslint-disable-next-line
  }, [])

  // build a brand new round (pick a word, hide some letters, make the buttons)
  function newRound() {
    // pick a random word
    const w = WORDS[Math.floor(Math.random() * WORDS.length)]

    // figure out how many letters to hide: up to 3, but always leave at least one
    const maxHide = Math.min(3, w.length - 1)
    const howMany = Math.floor(Math.random() * maxHide) + 1

    // choose which positions to hide
    const positions = []
    while (positions.length < howMany) {
      const p = Math.floor(Math.random() * w.length)
      if (positions.indexOf(p) === -1) {
        positions.push(p)
      }
    }

    // the letters that are actually hidden
    const hiddenLetters = positions.map((p) => w[p])

    // add a few distractor letters
    const alphabet = 'abcdefghijklmnopqrstuvwxyz'.split('')
    const choices = hiddenLetters.slice()
    while (choices.length < hiddenLetters.length + 3) {
      const letter = alphabet[Math.floor(Math.random() * alphabet.length)]
      choices.push(letter)
    }

    // shuffle the choices (inline shuffle)
    for (let i = choices.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      const tmp = choices[i]
      choices[i] = choices[j]
      choices[j] = tmp
    }

    setCurrentWord(w)
    setMissingPositions(positions)
    setMissingCount(positions.length)
    setLetterChoices(choices)
    setFilledSlots({})
    setAttemptsLeft(2)
    setFeedback('')
    setIsLocked(false)
  }

  // when a player clicks a letter button
  function onLetterClick(ltr) {
    if (is_locked) return
    if (gameOver) return

    // find the next empty slot
    const newFilled = Object.assign({}, filledSlots)
    let nextPos = -1
    for (let i = 0; i < missing_positions.length; i++) {
      const p = missing_positions[i]
      if (!newFilled[p]) {
        nextPos = p
        break
      }
    }
    if (nextPos === -1) return // everything already filled

    newFilled[nextPos] = ltr
    setFilledSlots(newFilled)

    // are all the blanks filled now? if so, check the answer
    let allFilled = true
    for (let i = 0; i < missing_positions.length; i++) {
      if (!newFilled[missing_positions[i]]) {
        allFilled = false
      }
    }

    if (allFilled) {
      // check if every filled letter matches the real word
      let correct = true
      for (let i = 0; i < missing_positions.length; i++) {
        const p = missing_positions[i]
        if (newFilled[p] !== currentWord[p]) {
          correct = false
        }
      }

      setIsLocked(true)

      if (correct) {
        setFeedback('correct')
        setCorrectCount(correctCount + 1)
        setScore(score + 10)
        setTimeout(() => {
          goNext()
        }, 1100)
      } else {
        // wrong!
        if (attempts_left > 1) {
          // let them try again
          setFeedback('wrong')
          setAttemptsLeft(attempts_left - 1)
          setTimeout(() => {
            setFilledSlots({})
            setFeedback('')
            setIsLocked(false)
          }, 1100)
        } else {
          // out of attempts
          setFeedback('wrong')
          setWrongTotal(wrong_total + 1)
          setTimeout(() => {
            goNext()
          }, 1100)
        }
      }
    }
  }

  // move to the next word, or finish the game
  function goNext() {
    if (cur_index + 1 >= TOTAL_ROUNDS) {
      setGameOver(true)
    } else {
      setCurIndex(cur_index + 1)
      newRound()
    }
  }

  // start over
  function restart() {
    setCurIndex(0)
    setCorrectCount(0)
    setWrongTotal(0)
    setScore(0)
    setGameOver(false)
    newRound()
  }

  // ---------- results screen ----------
  if (gameOver) {
    return (
      <div className="app">
        <div className="card results-card">
          <h1 className="title">Great job! 🎉</h1>
          <div className="results">
            <div className="result-row">
              <span className="result-label">Correct</span>
              <span className="result-value correct-text">{correctCount}</span>
            </div>
            <div className="result-row">
              <span className="result-label">Incorrect</span>
              <span className="result-value wrong-text">{wrong_total}</span>
            </div>
            <div className="result-row big">
              <span className="result-label">Total Score</span>
              <span className="result-value">{score}</span>
            </div>
          </div>
          <button className="big-button" onClick={restart}>
            Play Again
          </button>
        </div>
      </div>
    )
  }

  // ---------- main game screen ----------
  return (
    <div className="app">
      <div className="card">
        <div className="topbar">
          <span className="pill">
            Word {cur_index + 1} of {TOTAL_ROUNDS}
          </span>
          <span className="pill">Score: {score}</span>
        </div>

        <h1 className="title">Word Builder</h1>
        <p className="subtitle">Tap the letters to fill in the blanks!</p>

        {/* the word with blanks */}
        <div className="word-row">
          {currentWord.split('').map((ch, idx) => {
            const isMissing = missing_positions.indexOf(idx) !== -1
            if (!isMissing) {
              return (
                <div className="letter-slot shown" key={idx}>
                  {ch}
                </div>
              )
            }
            // it's a blank - might be filled already
            const filledLetter = filledSlots[idx]
            // build the class name (this bit of logic is repeated down below too)
            let slotClass = 'letter-slot blank'
            if (filledLetter) {
              slotClass = slotClass + ' filled'
            }
            if (feedback === 'correct') {
              slotClass = slotClass + ' good'
            }
            if (feedback === 'wrong') {
              slotClass = slotClass + ' bad'
            }
            return (
              <div className={slotClass} key={idx}>
                {filledLetter ? filledLetter : ''}
              </div>
            )
          })}
        </div>

        {/* feedback message */}
        {feedback === 'correct' && (
          <div className="feedback good-feedback">Correct! 🌟</div>
        )}
        {feedback === 'wrong' && attempts_left > 1 && (
          <div className="feedback bad-feedback">Oops! Try again 💪</div>
        )}
        {feedback === 'wrong' && attempts_left <= 1 && (
          <div className="feedback bad-feedback">
            The word was "{currentWord}"
          </div>
        )}

        {/* attempts */}
        <div className="attempts">
          Attempts left: {attempts_left}
        </div>

        {/* the letter buttons */}
        <div className="letters-row">
          {letterChoices.map((ltr, i) => {
            // same kind of class-name building as the slots above
            let btnClass = 'letter-button'
            if (feedback === 'correct') {
              btnClass = btnClass + ' dimmed'
            }
            if (feedback === 'wrong') {
              btnClass = btnClass + ' dimmed'
            }
            return (
              <button
                className={btnClass}
                key={i}
                onClick={() => onLetterClick(ltr)}
              >
                {ltr}
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default App
