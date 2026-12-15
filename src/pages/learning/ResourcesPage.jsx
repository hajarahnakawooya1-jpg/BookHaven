import { useMemo, useState } from 'react'
import LearningResourceCard from '../../components/learning/LearningResourceCard'
import { useAdminStore } from '../../admin/AdminStore'

function ResourcesPage() {
  const { learningContent } = useAdminStore()
  const studyResources = learningContent.filter(
    item => item.contentType === 'resource' && item.status === 'Published'
  )
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All resources')
  const categories = useMemo(
    () => ['All resources', ...new Set(studyResources.map(resource => resource.category))],
    []
  )
  const normalizedSearch = search.trim().toLowerCase()
  const filteredResources = studyResources.filter(resource => {
    const matchesSearch =
      !normalizedSearch ||
      `${resource.title} ${resource.description} ${resource.category}`
        .toLowerCase()
        .includes(normalizedSearch)
    const matchesCategory =
      category === 'All resources' || resource.category === category

    return matchesSearch && matchesCategory
  })

  return (
    <main className="learning-main">
      <section className="learning-page-heading">
        <p className="learning-eyebrow">TOOLS FOR THE STUDY DESK</p>
        <h1>Study Resources</h1>
        <p>
          Readable guides and practical checklists for planning, revision, and
          digital study.
        </p>
      </section>
      <section className="learning-section">
        <div className="resource-controls">
          <label>
            <span>Search resources</span>
            <input
              type="search"
              placeholder="Search by title or topic"
              value={search}
              onChange={event => setSearch(event.target.value)}
            />
          </label>
          <label>
            <span>Resource category</span>
            <select value={category} onChange={event => setCategory(event.target.value)}>
              {categories.map(item => <option key={item}>{item}</option>)}
            </select>
          </label>
        </div>
        <p className="learning-result-count" aria-live="polite">
          {filteredResources.length} {filteredResources.length === 1 ? 'resource' : 'resources'}
        </p>
        {filteredResources.length > 0 ? (
          <div className="learning-card-grid">
            {filteredResources.map(resource => (
              <LearningResourceCard resource={resource} key={resource.id} />
            ))}
          </div>
        ) : (
          <div className="learning-empty-state">
            <h2>No resources found</h2>
            <p>Try a different title or select another category.</p>
          </div>
        )}
      </section>
    </main>
  )
}

export default ResourcesPage
