import { useMemo, useState } from 'react'
import { useAdminStore } from '../AdminStore'
import { formatDate } from '../utils/format'

function AdminReviews() {
  const { customerReviews, updateCustomerReview } = useAdminStore()
  const [statusFilter, setStatusFilter] = useState('All reviews')
  const [search, setSearch] = useState('')
  const reviews = useMemo(() => {
    const query = search.trim().toLowerCase()
    return customerReviews.filter(review => {
      const matchesStatus = statusFilter === 'All reviews' || review.status === statusFilter
      const matchesSearch =
        !query || `${review.customerName} ${review.bookTitle} ${review.text}`.toLowerCase().includes(query)
      return matchesStatus && matchesSearch
    })
  }, [customerReviews, statusFilter, search])

  return (
    <main className="admin-page">
      <div className="admin-page-heading">
        <div>
          <p className="admin-eyebrow">COMMUNITY · MODERATION</p>
          <h1>Book Reviews</h1>
          <p>Approve or reject customer reviews before they are displayed.</p>
        </div>
        <span className="admin-data-chip">Sample reviews</span>
      </div>

      <section className="admin-panel">
        <div className="admin-filter-toolbar">
          <label className="admin-filter-search">
            <span className="visually-hidden">Search reviews</span>
            <input
              type="search"
              placeholder="Search customer, book or review..."
              value={search}
              onChange={event => setSearch(event.target.value)}
            />
          </label>
          <label>
            <span className="visually-hidden">Filter reviews by status</span>
            <select value={statusFilter} onChange={event => setStatusFilter(event.target.value)}>
              <option>All reviews</option>
              <option>Pending</option>
              <option>Approved</option>
              <option>Rejected</option>
            </select>
          </label>
        </div>

        <div className="admin-review-list">
          {reviews.map(review => (
            <article className="admin-review-card" key={review.id}>
              <div className="admin-review-top">
                <div>
                  <strong>{review.customerName}</strong>
                  <span>{review.bookTitle}</span>
                </div>
                <span className={`admin-status ${review.status.toLowerCase()}`}>{review.status}</span>
              </div>
              <div className="admin-review-meta">
                <span className="review-stars" aria-label={`${review.rating} out of 5 stars`}>
                  {'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}
                </span>
                <span>{formatDate(review.date)}</span>
              </div>
              <p>{review.text}</p>
              <div className="admin-review-actions">
                <button
                  className="admin-primary-button"
                  type="button"
                  disabled={review.status === 'Approved'}
                  onClick={() => updateCustomerReview(review.id, 'Approved')}
                >
                  Approve
                </button>
                <button
                  className="admin-secondary-button"
                  type="button"
                  disabled={review.status === 'Rejected'}
                  onClick={() => updateCustomerReview(review.id, 'Rejected')}
                >
                  Reject
                </button>
              </div>
            </article>
          ))}
          {reviews.length === 0 && <div className="admin-empty-note">No reviews match your filters.</div>}
        </div>
        <p className="admin-table-note">Names and review text are sample content.</p>
      </section>
    </main>
  )
}

export default AdminReviews
