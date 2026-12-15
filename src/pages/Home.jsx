import { Link } from 'react-router-dom'
import BookCard from '../components/BookCard'
import { useAdminStore } from '../admin/AdminStore'

const categoryIcons = ['✦', '▤', '⌕', '♡', '✧', '◉']

const benefits = [
  { icon: '✦', title: 'Thoughtfully curated', text: 'Good books, picked for you' },
  { icon: '◈', title: 'Prices in UGX', text: 'Clear local pricing' },
  { icon: '↗', title: 'Easy discovery', text: 'Find your next favourite' },
  { icon: '♡', title: 'Made for readers', text: 'A little home for book lovers' },
]

function Home({ addToCart }) {
  const { books } = useAdminStore()
  const categories = [...new Set(books.map(book => book.category))]

  return (
    <main className="home-page">
      <section className="home-hero">
        <div className="hero-copy">
          <p className="hero-label">WELCOME TO BOOKHAVEN</p>
          <h1>Your next chapter starts here.</h1>
          <p className="hero-description">
            Find stories that stay with you, ideas that move you, and your next
            favourite read.
          </p>
          <div className="hero-actions">
            <Link className="button button-gold" to="/shop">
              Explore collections <span aria-hidden="true">→</span>
            </Link>
            <a className="button button-outline" href="#categories">
              Browse categories
            </a>
          </div>
        </div>
        <div className="hero-caption">
          <span>MAKE ROOM FOR A NEW STORY</span>
          <span className="hero-caption-line" />
        </div>
      </section>

      <section className="benefit-strip" aria-label="Why shop at BookHaven">
        {benefits.map(benefit => (
          <div className="benefit" key={benefit.title}>
            <span className="benefit-icon" aria-hidden="true">
              {benefit.icon}
            </span>
            <div>
              <h2>{benefit.title}</h2>
              <p>{benefit.text}</p>
            </div>
          </div>
        ))}
      </section>

      <section className="home-section category-section" id="categories">
        <div className="section-intro">
          <div>
            <p className="eyebrow">A SHELF FOR EVERY MOOD</p>
            <h2>Shop by category</h2>
            <p>Follow a curiosity. See where the next page takes you.</p>
          </div>
          <Link className="text-link" to="/shop">
            View all books <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="category-grid">
          {categories.map((category, index) => (
            <Link
              className="category-card"
              key={category}
              to={`/shop?category=${encodeURIComponent(category)}`}
            >
              <span className="category-icon" aria-hidden="true">
                {categoryIcons[index % categoryIcons.length]}
              </span>
              <h3>{category}</h3>
              <span className="category-link">
                Explore books <span aria-hidden="true">↗</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="home-section bestseller-section" id="bestsellers">
        <div className="section-intro">
          <div>
            <p className="eyebrow">EXPLORE THE COLLECTION</p>
            <h2>Books to explore</h2>
            <p>Find practical guides, fresh ideas and memorable stories.</p>
          </div>
          <Link className="text-link" to="/shop">
            See the full collection <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="home-book-grid">
          {books.map(book => (
            <BookCard
              key={book.id}
              book={book}
              addToCart={addToCart}
              featured
            />
          ))}
        </div>
      </section>

      <section className="home-promos" aria-label="More from BookHaven">
        <Link className="promo-card promo-club" to="/shop">
          <span className="promo-icon" aria-hidden="true">✷</span>
          <span className="promo-copy">
            <span className="promo-kicker">READ A LITTLE MORE</span>
            <strong>Find your next book club pick</strong>
            <span className="promo-link">Explore reader favourites →</span>
          </span>
          <span className="promo-decoration promo-decoration-books" aria-hidden="true">
            ▥
          </span>
        </Link>

        <Link className="promo-card promo-discover" to="/shop">
          <span className="promo-icon" aria-hidden="true">✧</span>
          <span className="promo-copy">
            <span className="promo-kicker">A FRESH PAGE</span>
            <strong>Meet your next great read</strong>
            <span className="promo-link">Browse the collection →</span>
          </span>
          <span className="promo-decoration promo-decoration-star" aria-hidden="true">
            ✳
          </span>
        </Link>
      </section>

      <footer className="home-footer">
        <Link className="footer-brand" to="/">BookHaven</Link>
        <p>Good books. New worlds. Always another chapter.</p>
        <Link to="/shop">Explore the bookstore →</Link>
      </footer>
    </main>
  )
}

export default Home
