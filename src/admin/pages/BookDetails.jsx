import { Link, useLocation, useParams } from 'react-router-dom'
import { useAdminStore } from '../AdminStore'
import { formatDate, formatUGX, getAvailability } from '../utils/format'

function BookDetails() {
  const { bookId } = useParams()
  const location = useLocation()
  const { books, settings } = useAdminStore()
  const book = books.find(item => String(item.id) === bookId)

  if (!book) {
    return (
      <main className="admin-page admin-empty-page">
        <h1>Book not found</h1>
        <p>This book is no longer in the catalogue.</p>
        <Link className="admin-primary-button" to="/admin/books">Back to inventory</Link>
      </main>
    )
  }

  const status = getAvailability(book.stock, settings.lowStockThreshold)

  return (
    <main className="admin-page">
      <div className="admin-page-heading">
        <div>
          <p className="admin-eyebrow">CATALOGUE · BOOK DETAILS</p>
          <h1>{book.title}</h1>
          <p>Review and update this item in the store catalogue.</p>
        </div>
        <div className="admin-heading-actions">
          <Link className="admin-secondary-button" to="/admin/books">Back</Link>
          <Link className="admin-primary-button" to={`/admin/books/${book.id}/edit`}>Edit book</Link>
        </div>
      </div>
      {location.state?.notice && <div className="admin-success-banner">{location.state.notice}</div>}

      <section className="admin-panel book-detail-panel">
        <div className="book-detail-cover">
          {book.image ? (
            <img src={book.image} alt={`Cover of ${book.title}`} />
          ) : (
            <div className="book-detail-cover-placeholder" role="img" aria-label={`Cover unavailable for ${book.title}`}>
              <span>BOOKHAVEN EDITION</span>
              <strong>{book.title}</strong>
            </div>
          )}
        </div>
        <div className="book-detail-content">
          <span className={`admin-status ${status.toLowerCase().replaceAll(' ', '-')}`}>{status}</span>
          <h2>{book.title}</h2>
          <p className="book-detail-author">By {book.author}</p>
          <p>{book.description || 'No description has been added.'}</p>
          <strong className="book-detail-price">{formatUGX(book.price)}</strong>
          <dl className="book-detail-facts">
            <div><dt>ISBN</dt><dd>{book.isbn || '—'}</dd></div>
            <div><dt>Category</dt><dd>{book.category}</dd></div>
            <div><dt>Stock</dt><dd>{book.stock} copies</dd></div>
            <div><dt>Lifetime units sold</dt><dd>{book.sold || 0}</dd></div>
            <div><dt>Publisher</dt><dd>{book.publisher || '—'}</dd></div>
            <div><dt>Publication year</dt><dd>{book.publicationYear || '—'}</dd></div>
            <div><dt>Language</dt><dd>{book.language || '—'}</dd></div>
            <div><dt>Pages</dt><dd>{book.pages || '—'}</dd></div>
            <div><dt>Rating</dt><dd>{book.rating ? `${book.rating} / 5` : 'Not rated'}</dd></div>
            <div><dt>Last updated</dt><dd>{book.updatedAt ? formatDate(book.updatedAt) : 'Sample record'}</dd></div>
          </dl>
        </div>
      </section>
    </main>
  )
}

export default BookDetails
