import { useMemo, useState } from 'react'
import { useAdminStore } from '../AdminStore'

const contentTypes = [
  { value: 'article', label: 'Articles' },
  { value: 'course', label: 'Mini courses' },
  { value: 'resource', label: 'Study resources' },
  { value: 'review', label: 'Book reviews' },
  { value: 'challenge', label: 'Reading challenges' },
]

function createContent(type, form) {
  const common = {
    title: form.title.trim(),
    description: form.description.trim(),
    status: form.status,
    image: form.image.trim(),
    contentType: type,
  }
  if (type === 'article') {
    return {
      ...common,
      category: form.category || 'Learning',
      date: new Date().toISOString().slice(0, 10),
      readTime: '5 min read',
      author: 'BookHaven Learning Team',
      introduction: common.description,
      sections: [{ heading: 'Overview', paragraphs: [common.description] }],
      takeaways: [common.description],
      relatedArticles: [],
      recommendedBookIds: [],
    }
  }
  if (type === 'course') {
    return {
      ...common,
      level: 'Beginner',
      duration: '1 hour',
      objectives: [common.description],
      modules: [{
        title: 'Getting started',
        lessons: [{
          title: 'Course overview',
          content: [common.description],
        }],
      }],
    }
  }
  if (type === 'resource') {
    return {
      ...common,
      category: form.category || 'Study Guides',
      type: 'Learning guide',
      sections: [{ heading: 'Overview', text: common.description }],
    }
  }
  if (type === 'review') {
    const bookId = Number(form.bookId)
    return {
      ...common,
      bookId,
      rating: Number(form.rating || 5),
      summary: common.description,
      lessons: [common.description],
      reader: 'Readers interested in this title.',
    }
  }
  return common
}

function LearningManagement() {
  const { books, learningContent, addLearningContent, updateLearningContent, deleteLearningContent } = useAdminStore()
  const [activeType, setActiveType] = useState('article')
  const [statusFilter, setStatusFilter] = useState('All status')
  const [formOpen, setFormOpen] = useState(false)
  const [editingContent, setEditingContent] = useState(null)
  const [message, setMessage] = useState('')
  const [form, setForm] = useState({
    title: '',
    description: '',
    status: 'Draft',
    category: '',
    image: '',
    bookId: books[0]?.id || '',
    rating: 5,
  })

  const filteredContent = useMemo(
    () => learningContent.filter(content =>
      content.contentType === activeType &&
      (statusFilter === 'All status' || content.status === statusFilter)
    ),
    [learningContent, activeType, statusFilter]
  )

  function startNew() {
    setEditingContent(null)
    setForm({
      title: '',
      description: '',
      status: 'Draft',
      category: '',
      image: '',
      bookId: books[0]?.id || '',
      rating: 5,
    })
    setFormOpen(true)
    setMessage('')
  }

  function startEdit(content) {
    setEditingContent(content)
    setForm({
      title: content.title || '',
      description: content.description || content.introduction || content.summary || '',
      status: content.status || 'Draft',
      category: content.category || '',
      image: content.image || '',
      bookId: content.bookId || books[0]?.id || '',
      rating: content.rating || 5,
    })
    setFormOpen(true)
    setMessage('')
  }

  function handleSubmit(event) {
    event.preventDefault()
    const content = createContent(activeType, form)
    if (editingContent) {
      updateLearningContent(editingContent.id, content)
      setMessage('Learning content updated.')
    } else {
      addLearningContent(content)
      setMessage('Learning content added.')
    }
    setFormOpen(false)
    setEditingContent(null)
  }

  function togglePublish(content) {
    const status = content.status === 'Published' ? 'Draft' : 'Published'
    updateLearningContent(content.id, { status })
    setMessage(`Content moved to ${status.toLowerCase()}.`)
  }

  function removeContent(content) {
    if (window.confirm(`Delete "${content.title}" from Learning Centre content?`)) {
      deleteLearningContent(content.id)
      setMessage('Learning content deleted.')
    }
  }

  return (
    <main className="admin-page">
      <div className="admin-page-heading">
        <div>
          <p className="admin-eyebrow">CONTENT · LEARNING CENTRE</p>
          <h1>Learning Centre Management</h1>
          <p>Create, update, and publish educational content for the public Learning Centre.</p>
        </div>
        <button className="admin-primary-button" type="button" onClick={startNew}>
          <span aria-hidden="true">+</span> Add content
        </button>
      </div>

      <section className="admin-panel learning-management-panel">
        <div className="admin-content-tabs" role="tablist" aria-label="Learning content type">
          {contentTypes.map(type => (
            <button
              className={activeType === type.value ? 'active' : ''}
              key={type.value}
              type="button"
              role="tab"
              aria-selected={activeType === type.value}
              onClick={() => { setActiveType(type.value); setFormOpen(false); setEditingContent(null); setMessage('') }}
            >
              {type.label}
              <span>{learningContent.filter(content => content.contentType === type.value).length}</span>
            </button>
          ))}
        </div>

        {message && <p className="admin-inline-message" role="status">{message}</p>}

        {formOpen && (
          <form className="admin-content-form" onSubmit={handleSubmit}>
            <div className="admin-form-section-heading">
              <h2>{editingContent ? 'Edit content' : `Add ${contentTypes.find(type => type.value === activeType)?.label.toLowerCase()}`}</h2>
              <p>Changes are stored locally and published items appear in the public Learning Centre.</p>
            </div>
            <div className="admin-form-grid">
              <label>
                Title *
                <input
                  required
                  maxLength="140"
                  value={form.title}
                  onChange={event => setForm(current => ({ ...current, title: event.target.value }))}
                />
              </label>
              <label>
                {activeType === 'review' ? 'Book title' : 'Category / topic'}
                {activeType === 'review' ? (
                  <select value={form.bookId} onChange={event => setForm(current => ({ ...current, bookId: event.target.value }))}>
                    {books.map(book => <option value={book.id} key={book.id}>{book.title}</option>)}
                  </select>
                ) : (
                  <input
                    value={form.category}
                    onChange={event => setForm(current => ({ ...current, category: event.target.value }))}
                    placeholder={activeType === 'challenge' ? 'Optional' : 'e.g. Study Skills'}
                  />
                )}
              </label>
              <label className="form-grid-wide">
                Summary / description *
                <textarea
                  required
                  rows="4"
                  maxLength="1500"
                  value={form.description}
                  onChange={event => setForm(current => ({ ...current, description: event.target.value }))}
                />
              </label>
              {activeType === 'review' && (
                <label>
                  Rating out of 5
                  <input
                    type="number"
                    min="1"
                    max="5"
                    step="0.1"
                    value={form.rating}
                    onChange={event => setForm(current => ({ ...current, rating: event.target.value }))}
                  />
                </label>
              )}
              {activeType !== 'challenge' && (
                <label className="form-grid-wide">
                  Image URL
                  <input
                    type="url"
                    value={form.image}
                    onChange={event => setForm(current => ({ ...current, image: event.target.value }))}
                    placeholder="https://example.com/image.jpg"
                  />
                </label>
              )}
              <label>
                Publishing status
                <select value={form.status} onChange={event => setForm(current => ({ ...current, status: event.target.value }))}>
                  <option>Draft</option>
                  <option>Published</option>
                </select>
              </label>
            </div>
            <div className="admin-form-actions">
              <button className="admin-secondary-button" type="button" onClick={() => setFormOpen(false)}>Cancel</button>
              <button className="admin-primary-button" type="submit">{editingContent ? 'Save changes' : 'Add content'}</button>
            </div>
          </form>
        )}

        <div className="admin-filter-toolbar content-filter-toolbar">
          <div className="admin-table-summary">
            <strong>{filteredContent.length} items</strong>
            <span>Sample content only</span>
          </div>
          <label>
            <span className="visually-hidden">Filter content status</span>
            <select value={statusFilter} onChange={event => setStatusFilter(event.target.value)}>
              <option>All status</option>
              <option>Published</option>
              <option>Draft</option>
            </select>
          </label>
        </div>
        <div className="admin-table-scroll">
          <table className="admin-table">
            <thead>
              <tr><th>Title</th><th>Type</th><th>Category</th><th>Status</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {filteredContent.map(content => (
                <tr key={content.id}>
                  <td><strong>{content.title}</strong><small className="admin-table-subtext">{content.description}</small></td>
                  <td>{contentTypes.find(type => type.value === content.contentType)?.label}</td>
                  <td>{content.category || '—'}</td>
                  <td><span className={`admin-status ${content.status.toLowerCase()}`}>{content.status}</span></td>
                  <td>
                    <div className="admin-row-actions">
                      <button type="button" onClick={() => startEdit(content)}>Edit</button>
                      <button type="button" onClick={() => togglePublish(content)}>
                        {content.status === 'Published' ? 'Move to draft' : 'Publish'}
                      </button>
                      <button type="button" onClick={() => removeContent(content)}>Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredContent.length === 0 && <div className="admin-empty-note">No content matches this filter.</div>}
        </div>
      </section>
    </main>
  )
}

export default LearningManagement
