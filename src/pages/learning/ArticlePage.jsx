import { Link, useParams } from 'react-router-dom'
import LearningArticleCard from '../../components/learning/LearningArticleCard'
import LearningBookCard from '../../components/learning/LearningBookCard'
import { useAdminStore } from '../../admin/AdminStore'

function ArticlePage() {
  const { articleId } = useParams()
  const { books, learningContent } = useAdminStore()
  const learningArticles = learningContent.filter(
    item => item.contentType === 'article' && item.status === 'Published'
  )
  const article = learningArticles.find(item => item.id === articleId)

  if (!article) {
    return (
      <main className="learning-main learning-empty-state">
        <h1>Article not found</h1>
        <p>This article may have moved or is not available in the sample library.</p>
        <Link className="learning-button" to="/learning/articles">Back to articles</Link>
      </main>
    )
  }

  const relatedArticles = article.relatedArticles
    .map(id => learningArticles.find(item => item.id === id))
    .filter(Boolean)
  const recommendedBooks = article.recommendedBookIds
    .map(id => books.find(book => book.id === id))
    .filter(Boolean)

  return (
    <main className="learning-main">
      <article className="learning-article-detail">
        <Link className="learning-back-link" to="/learning/articles">
          ← All articles
        </Link>
        <header className="article-detail-header">
          <span className="learning-tag">{article.category}</span>
          <h1>{article.title}</h1>
          <p className="article-introduction">{article.introduction}</p>
          <div className="article-byline">
            <span>{article.author}</span>
            <span>{article.date}</span>
            <span>{article.readTime}</span>
          </div>
        </header>
        <img
          className="article-detail-image"
          src={article.image}
          alt={`Learning topic: ${article.title}`}
        />
        <div className="article-body">
          {article.sections.map(section => (
            <section key={section.heading}>
              <h2>{section.heading}</h2>
              {section.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
            </section>
          ))}
          <section className="article-takeaways">
            <h2>Key takeaways</h2>
            <ul>
              {article.takeaways.map(takeaway => <li key={takeaway}>{takeaway}</li>)}
            </ul>
          </section>
        </div>
      </article>

      {relatedArticles.length > 0 && (
        <section className="learning-section related-section">
          <div className="learning-section-heading">
            <div>
              <p className="learning-eyebrow">KEEP EXPLORING</p>
              <h2>Related articles</h2>
            </div>
          </div>
          <div className="learning-card-grid">
            {relatedArticles.map(related => (
              <LearningArticleCard article={related} key={related.id} />
            ))}
          </div>
        </section>
      )}

      {recommendedBooks.length > 0 && (
        <section className="learning-section related-section">
          <div className="learning-section-heading">
            <div>
              <p className="learning-eyebrow">FROM THE BOOKSHELF</p>
              <h2>Recommended books</h2>
            </div>
          </div>
          <div className="learning-book-grid">
            {recommendedBooks.map(book => <LearningBookCard book={book} key={book.id} />)}
          </div>
        </section>
      )}
    </main>
  )
}

export default ArticlePage
