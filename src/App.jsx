import { useState, useEffect } from 'react'
import { WORDS } from './words.js'
import './App.css'

const TOTAL_ROUNDS = 10

function App() {
  const [cur_index, setCurIndex] = useState(0)
  const [currentWord, setCurrentWord] = useState('')
  const [missing_positions, setMissingPositions] = useState([])
  const [missingCount, setMissingCount] = useState(0)
  const [filledSlots, setFilledSlots] = useState({})
  const [letterChoices, setLetterChoices] = useState([])
  const [attempts_left, setAttemptsLeft] = useState(2)
  const [feedback, setFeedback] = useState('')
  const [correctCount, setCorrectCount] = useState(0)
  const [wrong_total, setWrongTotal] = useState(0)
  const [score, setScore] = useState(0)
  const [gameOver, setGameOver] = useState(false)
  const [is_locked, setIsLocked] = useState(false)

  useEffect(() => {
    newRound()
    // eslint-disable-next-line
  }, [])

  function newRound() {
    const w = WORDS[Math.floor(Math.random() * WORDS.length)]

    const maxHide = Math.min(3, w.length - 1)
    const howMany = Math.floor(Math.random() * maxHide) + 1

    const positions = []
    while (positions.length < howMany) {
      const p = Math.floor(Math.random() * w.length)
      if (positions.indexOf(p) === -1) {
        positions.push(p)
      }
    }

    const hiddenLetters = positions.map((p) => w[p])

    const alphabet = 'abcdefghijklmnopqrstuvwxyz'.split('')
    const choices = hiddenLetters.slice()
    while (choices.length < hiddenLetters.length + 3) {
      const letter = alphabet[Math.floor(Math.random() * alphabet.length)]
      choices.push(letter)
    }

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

  function onLetterClick(ltr) {
    if (is_locked) return
    if (gameOver) return

    const newFilled = Object.assign({}, filledSlots)
    let nextPos = -1
    for (let i = 0; i < missing_positions.length; i++) {
      const p = missing_positions[i]
      if (!newFilled[p]) {
        nextPos = p
        break
      }
    }
    if (nextPos === -1) return

    newFilled[nextPos] = ltr
    setFilledSlots(newFilled)

    let allFilled = true
    for (let i = 0; i < missing_positions.length; i++) {
      if (!newFilled[missing_positions[i]]) {
        allFilled = false
      }
    }

    if (allFilled) {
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
        if (attempts_left > 1) {
          setFeedback('wrong')
          setAttemptsLeft(attempts_left - 1)
          setTimeout(() => {
            setFilledSlots({})
            setFeedback('')
            setIsLocked(false)
          }, 1100)
        } else {
          setFeedback('wrong')
          setWrongTotal(wrong_total + 1)
          setTimeout(() => {
            goNext()
          }, 1100)
        }
      }
    }
  }

  function goNext() {
    if (cur_index + 1 >= TOTAL_ROUNDS) {
      setGameOver(true)
    } else {
      setCurIndex(cur_index + 1)
      newRound()
    }
  }

  function restart() {
    setCurIndex(0)
    setCorrectCount(0)
    setWrongTotal(0)
    setScore(0)
    setGameOver(false)
    newRound()
  }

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

  return (
    <div className="app">
      <div className="card">
        <div className="topbar">
          <span className="pill">
            Word {cur_index + 1} of 10
          </span>
          <span className="pill">Score: {score}</span>
        </div>

        <h1 className="title">Word Builder</h1>
        <p className="subtitle">Tap the letters to fill in the blanks!</p>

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
            const filledLetter = filledSlots[idx]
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

        <div className="attempts">
          Attempts left: {attempts_left}
        </div>

        <div className="letters-row">
          {letterChoices.map((ltr, i) => {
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
