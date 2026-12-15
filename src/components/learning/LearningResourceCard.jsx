import { Link } from 'react-router-dom'

function LearningResourceCard({ resource }) {
  return (
    <article className="learning-card resource-card">
      <img
        className="learning-card-image"
        src={resource.image}
        alt={`Study resource: ${resource.title}`}
      />
      <div className="learning-card-body">
        <div className="learning-card-meta">
          <span className="learning-tag">{resource.category}</span>
          <span>{resource.type}</span>
        </div>
        <h3>{resource.title}</h3>
        <p>{resource.description}</p>
        <Link className="learning-text-link" to={`/learning/resources/${resource.id}`}>
          View resource <span aria-hidden="true">→</span>
        </Link>
      </div>
    </article>
  )
}

export default LearningResourceCard
