import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import LearningArticleCard from '../../components/learning/LearningArticleCard'
import LearningBookCard from '../../components/learning/LearningBookCard'
import LearningCourseCard from '../../components/learning/LearningCourseCard'
import NewsletterForm from '../../components/learning/NewsletterForm'
import ReadingChallenge from '../../components/learning/ReadingChallenge'
import { useAdminStore } from '../../admin/AdminStore'

const learningCategories = [
  {
    title: 'Educational Articles',
    description: 'Practical ideas for study, work, money, and everyday life.',
    icon: 'Aa',
    link: '/learning/articles',
  },
  {
    title: 'Mini Courses',
    description: 'Short, beginner-friendly lessons you can follow at your pace.',
    icon: '01',
    link: '/learning/courses',
  },
  {
    title: 'Study Resources',
    description: 'Simple guides to help you plan, revise, and learn with focus.',
    icon: '↗',
    link: '/learning/resources',
  },
  {
    title: 'Book Reviews',
    description: 'Explore thoughtful takeaways from books on our shelves.',
    icon: '✧',
    link: '/learning/reviews',
  },
  {
    title: 'Reading Community',
    description: 'Set a reading goal and join a shared love of good books.',
    icon: '♡',
    link: '/learning/community',
  },
]

function LearningHome() {
  const [searchText, setSearchText] = useState('')
  const navigate = useNavigate()
  const { books, learningContent } = useAdminStore()
  const learningArticles = learningContent.filter(
    item => item.contentType === 'article' && item.status === 'Published'
  )
  const learningCourses = learningContent.filter(
    item => item.contentType === 'course' && item.status === 'Published'
  )
  const recommendedBooks = books

  function handleSearch(event) {
    event.preventDefault()
    const search = searchText.trim()
    navigate(
      search
        ? `/learning/articles?search=${encodeURIComponent(search)}`
        : '/learning/articles'
    )
  }

  return (
    <main className="learning-main">
      <section className="learning-hero">
        <div className="learning-hero-copy">
          <p className="learning-eyebrow">BOOKHAVEN LEARNING CENTRE</p>
          <h1>Learn. Discover. Grow.</h1>
          <p>
            Explore knowledge, develop new skills and make every page count.
          </p>
          <form className="learning-hero-search" role="search" onSubmit={handleSearch}>
            <label className="visually-hidden" htmlFor="learning-search">
              Search learning articles
            </label>
            <input
              id="learning-search"
              type="search"
              placeholder="What would you like to learn?"
              value={searchText}
              onChange={event => setSearchText(event.target.value)}
            />
            <button type="submit" aria-label="Search learning content">
              <span aria-hidden="true">⌕</span>
            </button>
          </form>
          <a className="learning-button learning-button-gold" href="#learning-categories">
            Explore Learning <span aria-hidden="true">→</span>
          </a>
        </div>
        <div className="learning-hero-image">
          <img
            src="https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1400&q=85"
            alt="Warmly lit library shelves filled with books"
          />
          <span className="learning-image-caption">A QUIETER PLACE TO GROW</span>
        </div>
      </section>

      <section className="learning-section" id="learning-categories">
        <div className="learning-section-heading">
          <div>
            <p className="learning-eyebrow">FIND YOUR NEXT STEP</p>
            <h2>Explore the Learning Centre</h2>
            <p>Choose a path that fits your curiosity today.</p>
          </div>
        </div>
        <div className="learning-category-grid">
          {learningCategories.map(category => (
            <Link
              className="learning-category-card"
              key={category.title}
              to={category.link}
            >
              <span className="learning-category-icon" aria-hidden="true">
                {category.icon}
              </span>
              <h3>{category.title}</h3>
              <p>{category.description}</p>
              <span className="learning-text-link">
                Explore <span aria-hidden="true">→</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="learning-section">
        <div className="learning-section-heading">
          <div>
            <p className="learning-eyebrow">A GOOD PLACE TO BEGIN</p>
            <h2>Featured learning</h2>
            <p>Ideas and skills to carry with you beyond the page.</p>
          </div>
          <Link className="learning-text-link" to="/learning/articles">
            All articles <span aria-hidden="true">→</span>
          </Link>
        </div>
        <div className="learning-card-grid">
          {learningArticles.slice(0, 3).map(article => (
            <LearningArticleCard article={article} key={article.id} />
          ))}
        </div>
        <div className="learning-feature-course">
          <div>
            <p className="learning-eyebrow">SHORT LESSONS, USEFUL SKILLS</p>
            <h3>Learn something new in a little time.</h3>
            <p>
              Follow a beginner-friendly course, explore lessons in order, and
              keep track of what you have completed.
            </p>
          </div>
          <LearningCourseCard course={learningCourses[0]} />
        </div>
      </section>

      <section className="learning-section popular-section">
        <div className="learning-section-heading">
          <div>
            <p className="learning-eyebrow">POPULAR WITH READERS</p>
            <h2>Ideas for everyday learning</h2>
          </div>
          <Link className="learning-text-link" to="/learning/articles">
            Browse all articles <span aria-hidden="true">→</span>
          </Link>
        </div>
        <div className="learning-card-grid">
          {learningArticles.map(article => (
            <LearningArticleCard article={article} key={article.id} />
          ))}
        </div>
      </section>

      <section className="learning-section recommended-section">
        <div className="learning-section-heading">
          <div>
            <p className="learning-eyebrow">ON THE BOOKHAVEN SHELVES</p>
            <h2>Recommended reads</h2>
            <p>Books that can help you keep exploring a subject.</p>
          </div>
          <Link className="learning-text-link" to="/shop">
            Visit the bookstore <span aria-hidden="true">→</span>
          </Link>
        </div>
        <div className="learning-book-grid">
          {recommendedBooks.map(book => (
            <LearningBookCard book={book} key={book.id} />
          ))}
        </div>
      </section>

      <div className="learning-section">
        <ReadingChallenge />
      </div>

      <div className="learning-section learning-newsletter-wrap">
        <NewsletterForm />
      </div>
    </main>
  )
}

export default LearningHome
