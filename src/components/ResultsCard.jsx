function ResultsCard({ correctCount, wrongCount, score, onRestart }) {
  return (
    <div className="card results-card">
      <h1 className="title">Great job! 🎉</h1>
      <div className="results">
        <div className="result-row">
          <span className="result-label">Correct</span>
          <span className="result-value correct-text">{correctCount}</span>
        </div>
        <div className="result-row">
          <span className="result-label">Incorrect</span>
          <span className="result-value wrong-text">{wrongCount}</span>
        </div>
        <div className="result-row big">
          <span className="result-label">Total Score</span>
          <span className="result-value">{score}</span>
        </div>
      </div>
      <button className="big-button" onClick={onRestart}>
        Play Again
      </button>
    </div>
  )
}

export default ResultsCard
