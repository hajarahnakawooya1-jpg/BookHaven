import { useEffect, useMemo, useState } from 'react'
import { Link, useLocation, useSearchParams } from 'react-router-dom'
import { useAdminStore } from '../AdminStore'
import { formatUGX, getAvailability } from '../utils/format'

const pageSize = 10

function Inventory() {
  const { books, categories, settings, deleteBook } = useAdminStore()
  const [searchParams] = useSearchParams()
  const location = useLocation()
  const urlSearch = searchParams.get('search') || ''
  const [search, setSearch] = useState(urlSearch)
  const [category, setCategory] = useState('All categories')
  const [availability, setAvailability] = useState('All availability')
  const [sortBy, setSortBy] = useState('title')
  const [page, setPage] = useState(1)

  useEffect(() => {
    setSearch(urlSearch)
    setPage(1)
  }, [urlSearch])

  const filteredBooks = useMemo(() => {
    const query = search.trim().toLowerCase()
    return books
      .filter(book => {
        const matchesSearch =
          !query || `${book.title} ${book.author} ${book.isbn}`.toLowerCase().includes(query)
        const matchesCategory =
          category === 'All categories' || book.category === category
        const status = getAvailability(book.stock, settings.lowStockThreshold)
        const matchesAvailability =
          availability === 'All availability' || status === availability
        return matchesSearch && matchesCategory && matchesAvailability
      })
      .sort((first, second) => {
        if (sortBy === 'price') return first.price - second.price
        if (sortBy === 'stock') return first.stock - second.stock
        if (sortBy === 'title-desc') return second.title.localeCompare(first.title)
        return first.title.localeCompare(second.title)
      })
  }, [books, search, category, availability, sortBy, settings.lowStockThreshold])

  const pageCount = Math.max(1, Math.ceil(filteredBooks.length / pageSize))
  const visibleBooks = filteredBooks.slice((page - 1) * pageSize, page * pageSize)
  const lowStockBooks = books.filter(
    book => book.stock <= settings.lowStockThreshold
  )

  function removeBook(book) {
    if (window.confirm(`Delete "${book.title}" from the catalogue?`)) {
      deleteBook(book.id)
    }
  }

  return (
    <main className="admin-page">
      <div className="admin-page-heading">
        <div>
          <p className="admin-eyebrow">STORE · CATALOGUE</p>
          <h1>Books & Inventory</h1>
          <p>Manage the books that appear in the customer bookstore.</p>
        </div>
        <Link className="admin-primary-button" to="/admin/books/new">
          <span aria-hidden="true">+</span> Add New Book
        </Link>
      </div>

      {location.state?.notice && (
        <div className="admin-success-banner" role="status">{location.state.notice}</div>
      )}

      {lowStockBooks.length > 0 && (
        <section className="admin-low-stock-banner">
          <span className="low-stock-banner-icon" aria-hidden="true">!</span>
          <div>
            <strong>{lowStockBooks.length} low-stock alert{lowStockBooks.length === 1 ? '' : 's'}</strong>
            <p>
              {lowStockBooks.map(book => `${book.title} (${book.stock})`).join(' · ')}
            </p>
          </div>
          <span>Threshold: {settings.lowStockThreshold}</span>
        </section>
      )}

      <section className="admin-panel inventory-panel">
        <div className="admin-filter-toolbar">
          <label className="admin-filter-search">
            <span className="visually-hidden">Search inventory</span>
            <input
              type="search"
              placeholder="Search title, author or ISBN..."
              value={search}
              onChange={event => {
                setSearch(event.target.value)
                setPage(1)
              }}
            />
          </label>
          <label>
            <span className="visually-hidden">Filter by category</span>
            <select value={category} onChange={event => { setCategory(event.target.value); setPage(1) }}>
              <option>All categories</option>
              {categories.map(item => <option key={item}>{item}</option>)}
            </select>
          </label>
          <label>
            <span className="visually-hidden">Filter by availability</span>
            <select value={availability} onChange={event => { setAvailability(event.target.value); setPage(1) }}>
              <option>All availability</option>
              <option>In Stock</option>
              <option>Low Stock</option>
              <option>Out of Stock</option>
            </select>
          </label>
          <label>
            <span className="visually-hidden">Sort inventory</span>
            <select value={sortBy} onChange={event => setSortBy(event.target.value)}>
              <option value="title">Title A-Z</option>
              <option value="title-desc">Title Z-A</option>
              <option value="price">Price low-high</option>
              <option value="stock">Stock low-high</option>
            </select>
          </label>
        </div>

        <div className="admin-table-summary">
          <strong>{filteredBooks.length} books</strong>
          <span>Changes are saved in this browser and reflected in Shop.</span>
        </div>

        <div className="admin-table-scroll">
          <table className="admin-table inventory-table">
            <thead>
              <tr>
                <th>Book</th>
                <th>ISBN</th>
                <th>Category</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Sold</th>
                <th>Availability</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {visibleBooks.map(book => {
                const status = getAvailability(book.stock, settings.lowStockThreshold)
                return (
                  <tr key={book.id}>
                    <td>
                      <div className="admin-book-cell">
                        {book.image ? <img src={book.image} alt="" /> : <span className="admin-book-cover-placeholder" aria-hidden="true">B</span>}
                        <span><strong>{book.title}</strong><small>{book.author}</small></span>
                      </div>
                    </td>
                    <td>{book.isbn || '—'}</td>
                    <td>{book.category}</td>
                    <td>{formatUGX(book.price)}</td>
                    <td>{book.stock}</td>
                    <td>{book.sold || 0}</td>
                    <td><span className={`admin-status ${status.toLowerCase().replaceAll(' ', '-')}`}>{status}</span></td>
                    <td>
                      <div className="admin-row-actions">
                        <Link to={`/admin/books/${book.id}`} aria-label={`View ${book.title}`}>View</Link>
                        <Link to={`/admin/books/${book.id}/edit`} aria-label={`Edit ${book.title}`}>Edit</Link>
                        <button type="button" onClick={() => removeBook(book)} aria-label={`Delete ${book.title}`}>Delete</button>
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
          {visibleBooks.length === 0 && (
            <div className="admin-empty-note">No books match these filters.</div>
          )}
        </div>

        {filteredBooks.length > pageSize && (
          <div className="admin-pagination">
            <span>Page {page} of {pageCount}</span>
            <div>
              <button type="button" disabled={page === 1} onClick={() => setPage(current => current - 1)}>
                Previous
              </button>
              <button type="button" disabled={page === pageCount} onClick={() => setPage(current => current + 1)}>
                Next
              </button>
            </div>
          </div>
        )}
      </section>
    </main>
  )
}

export default Inventory
