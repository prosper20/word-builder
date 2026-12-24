import { useCallback, useEffect, useRef, useState } from 'react'
import {
  ATTEMPTS_PER_WORD,
  createRound,
  POINTS_PER_CORRECT,
  TOTAL_ROUNDS,
} from './game.js'
import ResultsCard from './components/ResultsCard.jsx'
import './App.css'

// How long the correct/wrong feedback stays on screen before moving on.
const FEEDBACK_DELAY_MS = 1100

function App() {
  const [roundIndex, setRoundIndex] = useState(0)
  const [word, setWord] = useState('')
  const [missingPositions, setMissingPositions] = useState([])
  const [filledSlots, setFilledSlots] = useState({})
  const [choices, setChoices] = useState([])
  const [attemptsLeft, setAttemptsLeft] = useState(ATTEMPTS_PER_WORD)
  const [feedback, setFeedback] = useState('') // '' | 'correct' | 'retry' | 'reveal'
  const [correctCount, setCorrectCount] = useState(0)
  const [wrongCount, setWrongCount] = useState(0)
  const [score, setScore] = useState(0)
  const [gameOver, setGameOver] = useState(false)
  const [locked, setLocked] = useState(false)

  const feedbackTimer = useRef(null)
  function runAfterFeedback(fn) {
    feedbackTimer.current = setTimeout(fn, FEEDBACK_DELAY_MS)
  }

  const startRound = useCallback(() => {
    const round = createRound()
    setWord(round.word)
    setMissingPositions(round.missingPositions)
    setChoices(round.choices)
    setFilledSlots({})
    setAttemptsLeft(ATTEMPTS_PER_WORD)
    setFeedback('')
    setLocked(false)
  }, [])

  useEffect(() => {
    startRound()
    return () => clearTimeout(feedbackTimer.current)
  }, [startRound])

  function goToNextRound() {
    if (roundIndex + 1 >= TOTAL_ROUNDS) {
      setGameOver(true)
    } else {
      setRoundIndex(roundIndex + 1)
      startRound()
    }
  }

  function handleLetterClick(letter) {
    if (locked || gameOver) return

    const nextPos = missingPositions.find((pos) => !(pos in filledSlots))
    if (nextPos === undefined) return

    const nextFilled = { ...filledSlots, [nextPos]: letter }
    setFilledSlots(nextFilled)

    const allFilled = missingPositions.every((pos) => pos in nextFilled)
    if (!allFilled) return

    const isCorrect = missingPositions.every((pos) => nextFilled[pos] === word[pos])
    setLocked(true)

    if (isCorrect) {
      setFeedback('correct')
      setCorrectCount((count) => count + 1)
      setScore((points) => points + POINTS_PER_CORRECT)
      runAfterFeedback(goToNextRound)
    } else if (attemptsLeft > 1) {
      setFeedback('retry')
      setAttemptsLeft((left) => left - 1)
      runAfterFeedback(() => {
        setFilledSlots({})
        setFeedback('')
        setLocked(false)
      })
    } else {
      setFeedback('reveal')
      setWrongCount((count) => count + 1)
      runAfterFeedback(goToNextRound)
    }
  }

  function restart() {
    clearTimeout(feedbackTimer.current)
    setRoundIndex(0)
    setCorrectCount(0)
    setWrongCount(0)
    setScore(0)
    setGameOver(false)
    startRound()
  }

  if (gameOver) {
    return (
      <div className="app">
        <ResultsCard
          correctCount={correctCount}
          wrongCount={wrongCount}
          score={score}
          onRestart={restart}
        />
      </div>
    )
  }

  const isWrong = feedback === 'retry' || feedback === 'reveal'

  return (
    <div className="app">
      <div className="card">
        <div className="topbar">
          <span className="pill">
            Word {roundIndex + 1} of {TOTAL_ROUNDS}
          </span>
          <span className="pill">Score: {score}</span>
        </div>

        <h1 className="title">Word Builder</h1>
        <p className="subtitle">Tap the letters to fill in the blanks!</p>

        <div className="word-row">
          {word.split('').map((char, index) => {
            const isMissing = missingPositions.includes(index)
            if (!isMissing) {
              return (
                <div className="letter-slot shown" key={index}>
                  {char}
                </div>
              )
            }
            const filledLetter = filledSlots[index]
            const slotClass = [
              'letter-slot blank',
              filledLetter && 'filled',
              feedback === 'correct' && 'good',
              isWrong && 'bad',
            ]
              .filter(Boolean)
              .join(' ')
            return (
              <div className={slotClass} key={index}>
                {filledLetter || ''}
              </div>
            )
          })}
        </div>

        {feedback === 'correct' && (
          <div className="feedback good-feedback">Correct! 🌟</div>
        )}
        {feedback === 'retry' && (
          <div className="feedback bad-feedback">Oops! Try again 💪</div>
        )}
        {feedback === 'reveal' && (
          <div className="feedback bad-feedback">The word was "{word}"</div>
        )}

        <div className="attempts">Attempts left: {attemptsLeft}</div>

        <div className="letters-row">
          {choices.map((letter, index) => (
            <button
              className={`letter-button${feedback ? ' dimmed' : ''}`}
              key={index}
              onClick={() => handleLetterClick(letter)}
              disabled={locked}
              aria-label={`Add letter ${letter}`}
            >
              {letter}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export default App
