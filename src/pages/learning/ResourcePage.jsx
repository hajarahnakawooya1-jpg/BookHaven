import { Link, useParams } from 'react-router-dom'
import { useAdminStore } from '../../admin/AdminStore'

function ResourcePage() {
  const { resourceId } = useParams()
  const { learningContent } = useAdminStore()
  const studyResources = learningContent.filter(
    item => item.contentType === 'resource' && item.status === 'Published'
  )
  const resource = studyResources.find(item => item.id === resourceId)

  if (!resource) {
    return (
      <main className="learning-main learning-empty-state">
        <h1>Resource not found</h1>
        <p>This resource is not available in the sample library.</p>
        <Link className="learning-button" to="/learning/resources">Back to resources</Link>
      </main>
    )
  }

  return (
    <main className="learning-main">
      <article className="resource-detail">
        <Link className="learning-back-link" to="/learning/resources">
          ← All study resources
        </Link>
        <header className="resource-detail-header">
          <img src={resource.image} alt={`Resource topic: ${resource.title}`} />
          <div>
            <span className="learning-tag">{resource.category} · {resource.type}</span>
            <h1>{resource.title}</h1>
            <p>{resource.description}</p>
          </div>
        </header>
        <div className="resource-detail-body">
          <p className="resource-sample-note">
            Sample resource · Use these ideas as a starting point and adapt them
            to your own study needs.
          </p>
          {resource.sections.map((section, index) => (
            <section key={section.heading}>
              <span className="resource-step">0{index + 1}</span>
              <div>
                <h2>{section.heading}</h2>
                <p>{section.text}</p>
              </div>
            </section>
          ))}
        </div>
      </article>
    </main>
  )
}

export default ResourcePage
