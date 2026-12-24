import { useState } from 'react'

// Old first draft of the game. Kept around just in case. Not used anymore.
function AppOld() {
  const [word] = useState('apple')
  const [guess, setGuess] = useState('')
  const [done, setDone] = useState(false)

  console.log('rendering old app', word)

  function check() {
    if (guess === word) {
      setDone(true)
    } else {
      alert('try again')
    }
  }

  return (
    <div>
      <h1>Word Builder (old)</h1>
      {done ? (
        <p>you win</p>
      ) : (
        <div>
          <p>{word[0]} _ _ _ _</p>
          <input value={guess} onChange={(e) => setGuess(e.target.value)} />
          <button onClick={check}>check</button>
        </div>
      )}
    </div>
  )
}

export default AppOld
