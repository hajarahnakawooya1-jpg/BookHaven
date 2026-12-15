import { Link } from 'react-router-dom'
import LearningBookCard from '../../components/learning/LearningBookCard'
import ReadingChallenge from '../../components/learning/ReadingChallenge'
import { useAdminStore } from '../../admin/AdminStore'

const discussionPrompts = [
  {
    topic: 'A book that changed your perspective',
    description:
      'Sample discussion prompt: What idea from a book made you look at an everyday subject differently?',
  },
  {
    topic: 'Reading around a busy week',
    description:
      'Sample discussion prompt: What small reading routine fits into your real schedule?',
  },
  {
    topic: 'Stories worth recommending',
    description:
      'Sample discussion prompt: Which book would you recommend to a curious beginner, and why?',
  },
]

function CommunityPage() {
  const { books } = useAdminStore()
  const bookOfTheMonth = books.find(book => book.id === 1)

  return (
    <main className="learning-main">
      <section className="community-hero">
        <div>
          <p className="learning-eyebrow">READ, REFLECT, SHARE</p>
          <h1>Reading Community</h1>
          <p>
            A welcoming place to set a reading goal, explore a monthly pick, and
            think about the books that stay with us.
          </p>
          <a className="learning-button learning-button-gold" href="#community-challenge">
            Set a reading goal <span aria-hidden="true">→</span>
          </a>
        </div>
        <img
          src="https://images.unsplash.com/photo-1491841550275-ad7854e35ca6?auto=format&fit=crop&w=1200&q=85"
          alt="Open book resting on a reading table"
        />
      </section>

      <section className="learning-section book-of-month">
        <div className="book-of-month-copy">
          <p className="learning-eyebrow">A COMMUNITY READING PICK</p>
          <h2>Book of the Month</h2>
          <h3>{bookOfTheMonth.title}</h3>
          <p>
            A reader-favourite about making small changes. Use this monthly
            selection as a shared starting point; there is no live group or
            discussion feed attached to this sample page.
          </p>
          <Link className="learning-text-link" to="/learning/reviews">
            Read the BookHaven review <span aria-hidden="true">→</span>
          </Link>
        </div>
        <LearningBookCard book={bookOfTheMonth} />
      </section>

      <section className="learning-section" id="community-challenge">
        <ReadingChallenge />
      </section>

      <section className="learning-section">
        <div className="learning-section-heading">
          <div>
            <p className="learning-eyebrow">START A CONVERSATION</p>
            <h2>Discussion topics</h2>
            <p>Sample prompts for a classroom, book club, or your own journal.</p>
          </div>
        </div>
        <div className="discussion-grid">
          {discussionPrompts.map((prompt, index) => (
            <article className="discussion-card" key={prompt.topic}>
              <span className="discussion-number">0{index + 1}</span>
              <h3>{prompt.topic}</h3>
              <p>{prompt.description}</p>
              <span className="sample-label">Sample prompt - no live posts</span>
            </article>
          ))}
        </div>
      </section>

      <section className="learning-section">
        <div className="learning-section-heading">
          <div>
            <p className="learning-eyebrow">READER RECOMMENDATIONS</p>
            <h2>Keep a good book nearby</h2>
          </div>
        </div>
        <div className="learning-book-grid">
          {books.slice(0, 3).map(book => <LearningBookCard book={book} key={book.id} />)}
        </div>
      </section>
    </main>
  )
}

export default CommunityPage
