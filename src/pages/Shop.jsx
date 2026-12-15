
import { useSearchParams } from 'react-router-dom'
import BookCard from '../components/BookCard'
import { useAdminStore } from '../admin/AdminStore'

function Shop({ addToCart }) {
  const { books } = useAdminStore()
  const [searchParams] = useSearchParams()
  const search = searchParams.get('search')?.trim().toLowerCase() || ''
  const category = searchParams.get('category')?.trim().toLowerCase() || ''
  const filteredBooks = books.filter(book => {
    const matchesSearch =
      !search ||
      `${book.title} ${book.author} ${book.category}`.toLowerCase().includes(search)
    const matchesCategory =
      !category || book.category.toLowerCase() === category

    return matchesSearch && matchesCategory
  })

  return (
    <main className="shop-page">
      <div className="shop-heading">
        <h1>Explore Our Books</h1>
        <p>
          {search || category
            ? `Showing ${filteredBooks.length} matching ${
                filteredBooks.length === 1 ? 'book' : 'books'
              }.`
            : 'Find your next favourite read.'}
        </p>
      </div>

      {filteredBooks.length > 0 ? (
        <div className="book-grid">
          {filteredBooks.map(book => (
            <BookCard key={book.id} book={book} addToCart={addToCart} />
          ))}
        </div>
      ) : (
        <p className="shop-empty">
          No books match that search. Try another title or category.
        </p>
      )}
    </main>
  )
}

export default Shop
