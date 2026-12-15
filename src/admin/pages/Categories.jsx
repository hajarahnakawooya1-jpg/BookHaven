import { useState } from 'react'
import { useAdminStore } from '../AdminStore'

function Categories() {
  const { books, categories, addCategory, deleteCategory } = useAdminStore()
  const [name, setName] = useState('')
  const [message, setMessage] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    const category = name.trim()
    if (!category) return
    if (categories.some(item => item.toLowerCase() === category.toLowerCase())) {
      setMessage('That category already exists.')
      return
    }
    addCategory(category)
    setName('')
    setMessage(`${category} was added to the category list.`)
  }

  function handleDelete(category) {
    const inUse = books.some(book => book.category === category)
    if (inUse) {
      setMessage(`Move books out of "${category}" before deleting it.`)
      return
    }
    if (window.confirm(`Remove "${category}" from the category list?`)) {
      deleteCategory(category)
      setMessage(`${category} was removed.`)
    }
  }

  return (
    <main className="admin-page">
      <div className="admin-page-heading">
        <div>
          <p className="admin-eyebrow">STORE · CATALOGUE</p>
          <h1>Book categories</h1>
          <p>Organise books so readers can browse by subject.</p>
        </div>
      </div>

      <section className="admin-panel category-manager">
        <h2>Add a category</h2>
        <form className="admin-category-form" onSubmit={handleSubmit}>
          <label>
            Category name
            <input
              value={name}
              onChange={event => { setName(event.target.value); setMessage('') }}
              maxLength="40"
              required
              placeholder="For example, History"
            />
          </label>
          <button className="admin-primary-button" type="submit">Add category</button>
        </form>
        {message && <p className="admin-inline-message" role="status">{message}</p>}
      </section>

      <section className="admin-panel category-list-panel">
        <div className="admin-panel-heading">
          <div>
            <h2>Categories</h2>
            <p>{categories.length} available for inventory items</p>
          </div>
        </div>
        <div className="admin-category-list">
          {categories.map(category => {
            const bookCount = books.filter(book => book.category === category).length
            return (
              <div className="admin-category-row" key={category}>
                <span className="category-row-icon" aria-hidden="true">◫</span>
                <strong>{category}</strong>
                <span>{bookCount} books</span>
                <button type="button" onClick={() => handleDelete(category)}>Remove</button>
              </div>
            )
          })}
        </div>
      </section>
    </main>
  )
}

export default Categories
