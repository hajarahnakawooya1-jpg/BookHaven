import { useEffect, useState } from 'react'

const STORAGE_KEY = 'bookhaven-learning-challenge'

function getSavedChallenge() {
  try {
    const savedChallenge = localStorage.getItem(STORAGE_KEY)
    if (!savedChallenge) return { goal: 3, booksRead: 0, joined: false }

    const parsedChallenge = JSON.parse(savedChallenge)
    if (
      Number.isInteger(parsedChallenge.goal) &&
      parsedChallenge.goal > 0 &&
      Number.isInteger(parsedChallenge.booksRead) &&
      parsedChallenge.booksRead >= 0
    ) {
      return {
        goal: parsedChallenge.goal,
        booksRead: parsedChallenge.booksRead,
        joined: Boolean(parsedChallenge.joined),
      }
    }

    console.error('The saved reading challenge is not valid.')
  } catch (error) {
    console.error('Could not load the saved reading challenge:', error)
  }

  return { goal: 3, booksRead: 0, joined: false }
}

function useReadingChallenge() {
  const [challenge, setChallenge] = useState(getSavedChallenge)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(challenge))
    } catch (error) {
      console.error('Could not save reading challenge progress:', error)
    }
  }, [challenge])

  function setGoal(goal) {
    setChallenge(current => ({
      ...current,
      goal,
      booksRead: Math.min(current.booksRead, goal),
    }))
  }

  function joinChallenge() {
    setChallenge(current => ({ ...current, joined: true }))
  }

  function markBookRead() {
    setChallenge(current => ({
      ...current,
      booksRead: Math.min(current.booksRead + 1, current.goal),
    }))
  }

  const progress = Math.min(
    Math.round((challenge.booksRead / challenge.goal) * 100),
    100
  )

  return {
    ...challenge,
    progress,
    setGoal,
    joinChallenge,
    markBookRead,
  }
}

export default useReadingChallenge
