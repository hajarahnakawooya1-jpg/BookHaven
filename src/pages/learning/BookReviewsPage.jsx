import { Link } from 'react-router-dom'
import LearningBookCard from '../../components/learning/LearningBookCard'
import { useAdminStore } from '../../admin/AdminStore'

function BookReviewsPage() {
  const { books, learningContent } = useAdminStore()
  const bookReviews = learningContent.filter(
    item => item.contentType === 'review' && item.status === 'Published'
  )
  const reviews = bookReviews
    .map(review => ({
      ...review,
      book: books.find(book => book.id === review.bookId),
    }))
    .filter(review => review.book)

  return (
    <main className="learning-main">
      <section className="learning-page-heading">
        <p className="learning-eyebrow">NOTES FROM THE BOOKSHELF</p>
        <h1>Book Reviews</h1>
        <p>
          Clear summaries, useful takeaways, and a little help finding a book
          that suits your curiosity.
        </p>
      </section>

      <section className="learning-section review-list">
        {reviews.map(review => (
          <article className="book-review-card" key={review.book.id}>
            <img src={review.book.image} alt={`Cover of ${review.book.title}`} />
            <div className="book-review-content">
              <span className="learning-tag">{review.book.category}</span>
              <div className="book-review-heading">
                <div>
                  <h2>{review.book.title}</h2>
                  <p>By {review.book.author}</p>
                </div>
                <span className="review-rating" aria-label={`${review.rating} out of 5 stars`}>
                  ★ {review.rating.toFixed(1)}
                </span>
              </div>
              <p>{review.summary}</p>
              <h3>Key lessons</h3>
              <ul>
                {review.lessons.map(lesson => <li key={lesson}>{lesson}</li>)}
              </ul>
              <p className="review-reader"><strong>Who may enjoy it:</strong> {review.reader}</p>
              <Link
                className="learning-button learning-button-small"
                to={`/shop?search=${encodeURIComponent(review.book.title)}`}
              >
                View book
              </Link>
            </div>
          </article>
        ))}
      </section>

      <section className="learning-section review-picks">
        <div className="learning-section-heading">
          <div>
            <p className="learning-eyebrow">KEEP READING</p>
            <h2>Explore these titles</h2>
          </div>
          <Link className="learning-text-link" to="/shop">
            Browse all books <span aria-hidden="true">→</span>
          </Link>
        </div>
        <div className="learning-book-grid">
          {reviews.map(review => <LearningBookCard book={review.book} key={review.book.id} />)}
        </div>
      </section>
    </main>
  )
}

export default BookReviewsPage
