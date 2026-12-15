import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

function Navbar({ cartCount }) {
  const [searchText, setSearchText] = useState('')
  const navigate = useNavigate()

  function handleSearch(event) {
    event.preventDefault()
    const search = searchText.trim()
    navigate(search ? `/shop?search=${encodeURIComponent(search)}` : '/shop')
  }

  return (
    <header className="site-header">
      <div className="nav-inner">
        <Link className="brand" to="/" aria-label="BookHaven home">
          <svg
            className="brand-mark"
            viewBox="0 0 40 40"
            aria-hidden="true"
            focusable="false"
          >
            <path d="M5 8.5c5.5-2.2 10.2-1.6 15 1.8v22c-4.8-3.4-9.5-4-15-1.8z" />
            <path d="M35 8.5c-5.5-2.2-10.2-1.6-15 1.8v22c4.8-3.4 9.5-4 15-1.8z" />
            <path d="M20 10.3v22" />
          </svg>
          <span className="brand-copy">
            <strong>BookHaven</strong>
            <small>YOUR BOOKSTORE</small>
          </span>
        </Link>

        <nav className="main-nav" aria-label="Main navigation">
          <Link to="/">Home</Link>
          <Link to="/#categories">Categories</Link>
          <Link to="/#bestsellers">Book collection</Link>
          <Link to="/shop">Shop</Link>
          <Link to="/learning">Learning Centre</Link>
        </nav>

        <form className="nav-search" role="search" onSubmit={handleSearch}>
          <input
            aria-label="Search books"
            placeholder="Search books, authors, categories..."
            value={searchText}
            onChange={event => setSearchText(event.target.value)}
          />
          <button type="submit" aria-label="Submit book search">
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <circle cx="10.8" cy="10.8" r="6.3" />
              <path d="m15.5 15.5 4 4" />
            </svg>
          </button>
        </form>

        <Link
          className="nav-cart"
          to="/cart"
          aria-label={`Cart, ${cartCount} ${cartCount === 1 ? 'item' : 'items'}`}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M3.5 4.5h2l2.2 10.2h10.8l2-7.2H7" />
            <circle cx="9.5" cy="19" r="1.2" />
            <circle cx="17.5" cy="19" r="1.2" />
          </svg>
          <span>Cart</span>
          <span className="cart-count">{cartCount}</span>
        </Link>
      </div>
    </header>
  )
}

export default Navbar
