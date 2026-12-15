import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import LearningArticleCard from '../../components/learning/LearningArticleCard'
import { useAdminStore } from '../../admin/AdminStore'

function ArticlesPage() {
  const { learningContent } = useAdminStore()
  const learningArticles = learningContent.filter(
    item => item.contentType === 'article' && item.status === 'Published'
  )
  const [searchParams, setSearchParams] = useSearchParams()
  const [search, setSearch] = useState(searchParams.get('search') || '')
  const [category, setCategory] = useState(searchParams.get('category') || 'All topics')
  const categories = useMemo(
    () => ['All topics', ...new Set(learningArticles.map(article => article.category))],
    []
  )
  const normalizedSearch = searchParams.get('search')?.trim().toLowerCase() || ''
  const activeCategory = searchParams.get('category') || 'All topics'
  const filteredArticles = learningArticles.filter(article => {
    const matchesSearch =
      !normalizedSearch ||
      `${article.title} ${article.introduction} ${article.category}`
        .toLowerCase()
        .includes(normalizedSearch)
    const matchesCategory =
      activeCategory === 'All topics' || article.category === activeCategory

    return matchesSearch && matchesCategory
  })

  function applyFilters(event) {
    event.preventDefault()
    const nextParams = new URLSearchParams()
    if (search.trim()) nextParams.set('search', search.trim())
    if (category !== 'All topics') nextParams.set('category', category)
    setSearchParams(nextParams)
  }

  function clearFilters() {
    setSearch('')
    setCategory('All topics')
    setSearchParams({})
  }

  return (
    <main className="learning-main">
      <section className="learning-page-heading">
        <p className="learning-eyebrow">THE READING ROOM</p>
        <h1>Educational Articles</h1>
        <p>
          Thoughtful, practical reading on habits, study, finance, business, and
          digital life.
        </p>
      </section>

      <section className="learning-section">
        <form className="learning-filter-bar" onSubmit={applyFilters}>
          <label>
            <span>Search articles</span>
            <input
              type="search"
              value={search}
              placeholder="Try reading, finance, or study..."
              onChange={event => setSearch(event.target.value)}
            />
          </label>
          <label>
            <span>Topic</span>
            <select
              value={category}
              onChange={event => setCategory(event.target.value)}
            >
              {categories.map(topic => (
                <option key={topic} value={topic}>{topic}</option>
              ))}
            </select>
          </label>
          <button className="learning-button" type="submit">Apply filters</button>
          <button className="learning-button learning-button-light" type="button" onClick={clearFilters}>
            Clear
          </button>
        </form>

        <p className="learning-result-count" aria-live="polite">
          {filteredArticles.length} {filteredArticles.length === 1 ? 'article' : 'articles'}
        </p>

        {filteredArticles.length > 0 ? (
          <div className="learning-card-grid">
            {filteredArticles.map(article => (
              <LearningArticleCard article={article} key={article.id} />
            ))}
          </div>
        ) : (
          <div className="learning-empty-state">
            <h2>No articles found</h2>
            <p>Try a different search or choose another topic.</p>
            <button className="learning-button learning-button-light" type="button" onClick={clearFilters}>
              Show all articles
            </button>
          </div>
        )}
      </section>
    </main>
  )
}

export default ArticlesPage
