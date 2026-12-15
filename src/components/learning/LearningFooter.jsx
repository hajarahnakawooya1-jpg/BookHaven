import { Link } from 'react-router-dom'

function LearningFooter() {
  return (
    <footer className="learning-footer">
      <div className="learning-footer-grid">
        <div className="learning-footer-brand">
          <Link to="/" className="learning-footer-logo">
            BookHaven
          </Link>
          <p>
            A bookstore and learning space for curious minds. Find your next
            story, skill, or idea.
          </p>
        </div>

        <div>
          <h2>Learning Centre</h2>
          <Link to="/learning">Overview</Link>
          <Link to="/learning/articles">Articles</Link>
          <Link to="/learning/courses">Mini Courses</Link>
          <Link to="/learning/resources">Study Resources</Link>
          <Link to="/learning/reviews">Book Reviews</Link>
          <Link to="/learning/community">Reading Community</Link>
        </div>

        <div>
          <h2>Bookstore</h2>
          <Link to="/shop">Browse Books</Link>
          <Link to="/cart">Shopping Cart</Link>
          <Link to="/#categories">Book Categories</Link>
        </div>

        <div>
          <h2>Get in touch</h2>
          <a href="mailto:hello@bookhaven.example">hello@bookhaven.example</a>
          <p>Kampala, Uganda</p>
          <div className="learning-socials" aria-label="Social media placeholders">
            <span aria-label="Instagram placeholder">ig</span>
            <span aria-label="Facebook placeholder">f</span>
            <span aria-label="YouTube placeholder">yt</span>
          </div>
        </div>
      </div>
      <div className="learning-footer-bottom">
        <span>© {new Date().getFullYear()} BookHaven. Learning for everyone.</span>
        <span>Learning resources for curious minds.</span>
      </div>
    </footer>
  )
}

export default LearningFooter
