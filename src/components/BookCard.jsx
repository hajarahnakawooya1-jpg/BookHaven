
function BookCard({ book, addToCart, featured = false }) {
  return (
    <article className={`book-card ${featured ? 'book-card-featured' : ''}`}>
      {book.image ? (
        <img src={book.image} alt={`Cover of ${book.title}`} />
      ) : (
        <div className="book-cover-art" role="img" aria-label={`Book cover needed for ${book.title}`}>
          <span className="cover-kicker">BOOK COVER</span>
          <strong>{book.title}</strong>
          <span className="cover-author">Add your image in Admin</span>
          <span className="cover-ornament" aria-hidden="true">✳</span>
        </div>
      )}

      <div className="book-info">
        <span className="book-category">{book.category}</span>
        <h3>{book.title}</h3>
        <p>By {book.author}</p>

        <div className="book-bottom">
          <strong>UGX {book.price.toLocaleString('en-UG')}</strong>
          <span>⭐ {book.rating}</span>
        </div>

        <button onClick={() => addToCart(book)}>Add to Cart</button>
      </div>
    </article>
  )
}

export default BookCard
