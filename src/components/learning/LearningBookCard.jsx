import { Link } from 'react-router-dom'

function LearningBookCard({ book }) {
  return (
    <article className="learning-book-card">
      {book.image ? (
        <img src={book.image} alt={`Cover of ${book.title}`} />
      ) : (
        <div className="learning-book-cover-placeholder" role="img" aria-label={`Cover unavailable for ${book.title}`}>
          <span>BOOKHAVEN</span>
          <strong>{book.title}</strong>
        </div>
      )}
      <div className="learning-book-info">
        <span className="learning-book-category">{book.category}</span>
        <h3>{book.title}</h3>
        <p>By {book.author}</p>
        <strong>UGX {book.price.toLocaleString('en-UG')}</strong>
        <Link
          className="learning-button learning-button-small"
          to={`/shop?search=${encodeURIComponent(book.title)}`}
        >
          View book
        </Link>
      </div>
    </article>
  )
}

export default LearningBookCard
