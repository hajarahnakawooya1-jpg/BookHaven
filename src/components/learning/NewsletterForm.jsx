import { useState } from 'react'

function NewsletterForm() {
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [isSuccess, setIsSuccess] = useState(false)

  function handleSubmit(event) {
    event.preventDefault()
    const trimmedEmail = email.trim()
    const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)

    if (!isValidEmail) {
      setIsSuccess(false)
      setMessage('Enter a valid email address to subscribe.')
      return
    }

    setIsSuccess(true)
    setMessage('Thanks! Your email address is ready.')
    setEmail('')
  }

  return (
    <section className="learning-newsletter" aria-labelledby="newsletter-title">
      <div>
        <p className="learning-eyebrow">A NOTE FOR CURIOUS MINDS</p>
        <h2 id="newsletter-title">Never Stop Learning.</h2>
        <p>Get reading recommendations and learning updates from BookHaven.</p>
      </div>
      <form className="newsletter-form" onSubmit={handleSubmit} noValidate>
        <label className="visually-hidden" htmlFor="learning-newsletter-email">
          Email address
        </label>
        <input
          id="learning-newsletter-email"
          type="email"
          autoComplete="email"
          placeholder="Your email address"
          value={email}
          onChange={event => {
            setEmail(event.target.value)
            setMessage('')
          }}
          aria-describedby="newsletter-message newsletter-service-note"
        />
        <button className="learning-button" type="submit">
          Subscribe
        </button>
        <p
          className={`newsletter-message ${isSuccess ? 'success' : ''}`}
          id="newsletter-message"
          aria-live="polite"
        >
          {message}
        </p>
        <p className="newsletter-service-note" id="newsletter-service-note">
          The newsletter service is not connected yet; no email is sent.
        </p>
      </form>
    </section>
  )
}

export default NewsletterForm
