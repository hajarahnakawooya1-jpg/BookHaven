import { Link } from 'react-router-dom'

function LearningArticleCard({ article }) {
  return (
    <article className="learning-card article-card">
      <img
        className="learning-card-image"
        src={article.image}
        alt={`Illustration for ${article.title}`}
      />
      <div className="learning-card-body">
        <div className="learning-card-meta">
          <span className="learning-tag">{article.category}</span>
          <span>{article.readTime}</span>
        </div>
        <h3>{article.title}</h3>
        <p>{article.introduction}</p>
        <div className="learning-card-footer">
          <span>{article.date}</span>
          <Link className="learning-text-link" to={`/learning/articles/${article.id}`}>
            Read article <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </article>
  )
}

export default LearningArticleCard
