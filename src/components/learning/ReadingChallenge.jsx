import { useState } from 'react'
import useReadingChallenge from '../../hooks/useReadingChallenge'
import { useAdminStore } from '../../admin/AdminStore'

function ReadingChallenge() {
  const { learningContent } = useAdminStore()
  const challengeDetails = learningContent.find(
    item => item.contentType === 'challenge' && item.status === 'Published'
  )
  const {
    goal,
    booksRead,
    joined,
    progress,
    setGoal,
    joinChallenge,
    markBookRead,
  } = useReadingChallenge()
  const [goalInput, setGoalInput] = useState(String(goal))
  const [error, setError] = useState('')

  function handleGoalSubmit(event) {
    event.preventDefault()
    const nextGoal = Number(goalInput)

    if (!Number.isInteger(nextGoal) || nextGoal < 1 || nextGoal > 100) {
      setError('Choose a whole number between 1 and 100.')
      return
    }

    setGoal(nextGoal)
    setError('')
  }

  return (
    <section className="reading-challenge" aria-labelledby="reading-challenge-title">
      <div className="challenge-copy">
        <p className="learning-eyebrow">ONE PAGE AT A TIME</p>
        <h2 id="reading-challenge-title">
          {challengeDetails?.title || 'Your Reading Journey'}
        </h2>
        <p>
          {challengeDetails?.description ||
            'Set a personal goal for this month. Every book you finish moves your progress forward.'}
        </p>
        <button
          className="learning-button challenge-join"
          type="button"
          onClick={joinChallenge}
          disabled={joined}
        >
          {joined ? 'You are in - keep reading' : 'Join the challenge'}
        </button>
      </div>

      <div className="challenge-panel">
        <div className="challenge-month">
          <span>MONTHLY READING CHALLENGE</span>
          <span>{new Date().toLocaleString('en', { month: 'long' })}</span>
        </div>
        <form className="challenge-goal-form" onSubmit={handleGoalSubmit}>
          <label htmlFor="reading-goal">My goal this month</label>
          <div>
            <input
              id="reading-goal"
              type="number"
              min="1"
              max="100"
              value={goalInput}
              onChange={event => {
                setGoalInput(event.target.value)
                setError('')
              }}
            />
            <span>books</span>
            <button type="submit">Update goal</button>
          </div>
          {error && <p className="form-error" role="alert">{error}</p>}
        </form>

        <div className="challenge-progress-copy">
          <strong>{booksRead} of {goal} books</strong>
          <span>{progress}%</span>
        </div>
        <div
          className="challenge-progress-track"
          role="progressbar"
          aria-label="Monthly reading progress"
          aria-valuemin="0"
          aria-valuemax={goal}
          aria-valuenow={booksRead}
        >
          <span style={{ width: `${progress}%` }} />
        </div>
        <button
          className="challenge-mark-read"
          type="button"
          onClick={markBookRead}
          disabled={booksRead >= goal}
        >
          {booksRead >= goal ? 'Monthly goal reached' : 'Mark a book as read +'}
        </button>
        <p className="challenge-note">
          Your progress is saved only in this browser.
        </p>
      </div>
    </section>
  )
}

export default ReadingChallenge
