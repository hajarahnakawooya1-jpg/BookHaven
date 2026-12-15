import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useAdminStore } from '../AdminStore'

const emptyBook = {
  title: '',
  author: '',
  isbn: '',
  category: '',
  description: '',
  price: '',
  stock: '',
  sold: 0,
  image: '',
  publicationYear: '',
  publisher: '',
  language: 'English',
  pages: '',
  rating: 0,
}

function AddEditBook() {
  const { bookId } = useParams()
  const isEditing = Boolean(bookId)
  const navigate = useNavigate()
  const { books, categories, addBook, updateBook } = useAdminStore()
  const existingBook = books.find(book => String(book.id) === bookId)
  const initialValues = useMemo(
    () => existingBook ? { ...existingBook } : { ...emptyBook, category: categories[0] || '' },
    [existingBook, categories]
  )
  const [form, setForm] = useState(initialValues)
  const [error, setError] = useState('')
  const [imageName, setImageName] = useState('')

  useEffect(() => {
    setForm(initialValues)
    setError('')
    setImageName('')
  }, [initialValues])

  function updateField(event) {
    const { name, value } = event.target
    setForm(current => ({ ...current, [name]: value }))
  }

  function handleImageUpload(event) {
    const file = event.target.files?.[0]
    if (!file) return
    if (!file.type.startsWith('image/')) {
      setError('Choose an image file for the book cover.')
      event.target.value = ''
      return
    }
    if (file.size > 700 * 1024) {
      setError('Choose an image smaller than 700 KB so it can be saved in browser storage.')
      event.target.value = ''
      return
    }

    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setForm(current => ({ ...current, image: reader.result }))
        setImageName(file.name)
        setError('')
      } else {
        setError('The selected image could not be previewed.')
      }
    }
    reader.onerror = () => setError('The selected image could not be read.')
    reader.readAsDataURL(file)
  }

  function handleSubmit(event) {
    event.preventDefault()
    const price = Number(form.price)
    const stock = Number(form.stock)
    const pages = Number(form.pages)
    const year = Number(form.publicationYear)
    if (!Number.isFinite(price) || price <= 0) {
      setError('Enter a price greater than zero.')
      return
    }
    if (!Number.isInteger(stock) || stock < 0) {
      setError('Stock must be a whole number of zero or more.')
      return
    }
    if (form.pages && (!Number.isInteger(pages) || pages < 1)) {
      setError('Page count must be a positive whole number.')
      return
    }
    if (form.publicationYear && (!Number.isInteger(year) || year < 0 || year > new Date().getFullYear())) {
      setError('Enter a valid publication year.')
      return
    }

    const book = {
      ...form,
      price,
      stock,
      pages: form.pages ? pages : 0,
      publicationYear: form.publicationYear ? year : '',
      sold: Number(form.sold || 0),
      rating: Number(form.rating || 0),
    }
    if (isEditing) {
      updateBook(bookId, book)
      navigate(`/admin/books/${bookId}`, { state: { notice: 'Book details updated.' } })
    } else {
      addBook(book)
      navigate('/admin/books', { state: { notice: 'Book added to the catalogue.' } })
    }
  }

  if (isEditing && !existingBook) {
    return (
      <main className="admin-page admin-empty-page">
        <h1>Book not found</h1>
        <p>This book is no longer in the catalogue.</p>
        <Link className="admin-primary-button" to="/admin/books">Back to inventory</Link>
      </main>
    )
  }

  return (
    <main className="admin-page">
      <div className="admin-page-heading">
        <div>
          <p className="admin-eyebrow">CATALOGUE · {isEditing ? 'EDIT BOOK' : 'NEW BOOK'}</p>
          <h1>{isEditing ? 'Edit book details' : 'Add a new book'}</h1>
          <p>Required fields are marked with an asterisk.</p>
        </div>
        <Link className="admin-secondary-button" to="/admin/books">Back to inventory</Link>
      </div>

      <form className="admin-panel admin-book-form" onSubmit={handleSubmit}>
        <section className="admin-form-section">
          <div className="admin-form-section-heading">
            <h2>Book information</h2>
            <p>Details shown to readers in the bookstore.</p>
          </div>
          <div className="admin-form-grid">
            <label>
              Book title *
              <input name="title" value={form.title} onChange={updateField} required maxLength="120" />
            </label>
            <label>
              Author *
              <input name="author" value={form.author} onChange={updateField} required maxLength="100" />
            </label>
            <label>
              ISBN *
              <input name="isbn" value={form.isbn} onChange={updateField} required maxLength="20" />
            </label>
            <label>
              Category *
              <select name="category" value={form.category} onChange={updateField} required>
                <option value="" disabled>Select a category</option>
                {categories.map(category => <option key={category}>{category}</option>)}
              </select>
            </label>
            <label className="form-grid-wide">
              Description *
              <textarea name="description" value={form.description} onChange={updateField} required rows="4" maxLength="1200" />
            </label>
            <label>
              Price (UGX) *
              <input name="price" type="number" min="1" step="1" value={form.price} onChange={updateField} required />
            </label>
            <label>
              Stock quantity *
              <input name="stock" type="number" min="0" step="1" value={form.stock} onChange={updateField} required />
            </label>
          </div>
        </section>

        <section className="admin-form-section">
          <div className="admin-form-section-heading">
            <h2>Publication details</h2>
            <p>Optional information that helps readers choose a book.</p>
          </div>
          <div className="admin-form-grid">
            <label>
              Publisher
              <input name="publisher" value={form.publisher} onChange={updateField} maxLength="100" />
            </label>
            <label>
              Publication year
              <input name="publicationYear" type="number" min="0" max={new Date().getFullYear()} value={form.publicationYear} onChange={updateField} />
            </label>
            <label>
              Language
              <input name="language" value={form.language} onChange={updateField} maxLength="40" />
            </label>
            <label>
              Number of pages
              <input name="pages" type="number" min="1" step="1" value={form.pages || ''} onChange={updateField} />
            </label>
          </div>
        </section>

        <section className="admin-form-section cover-form-section">
          <div className="admin-form-section-heading">
            <h2>Book cover</h2>
            <p>Upload your book cover or enter its image URL.</p>
          </div>
          <div className="admin-cover-editor">
            <div className="admin-cover-preview">
              {form.image ? (
                <img src={form.image} alt="Book cover preview" />
              ) : (
                <span>Your cover preview</span>
              )}
            </div>
            <div className="admin-cover-fields">
              <label>
                Cover image URL
                <input name="image" type="url" value={form.image.startsWith('data:') ? '' : form.image} onChange={updateField} placeholder="https://example.com/cover.jpg" />
              </label>
              <label>
                Upload cover image
                <input type="file" accept="image/*" onChange={handleImageUpload} />
              </label>
              {imageName && <span className="admin-input-hint">Selected: {imageName}</span>}
              {form.image && (
                <button
                  className="admin-remove-cover-button"
                  type="button"
                  onClick={() => {
                    setForm(current => ({ ...current, image: '' }))
                    setImageName('')
                  }}
                >
                  Remove cover image
                </button>
              )}
              <span className="admin-input-hint">Images up to 700 KB are saved in this browser.</span>
            </div>
          </div>
        </section>

        {error && <p className="admin-form-error" role="alert">{error}</p>}
        <div className="admin-form-actions">
          <Link className="admin-secondary-button" to="/admin/books">Cancel</Link>
          <button className="admin-primary-button" type="submit">
            {isEditing ? 'Save changes' : 'Save Book'}
          </button>
        </div>
      </form>
    </main>
  )
}

export default AddEditBook
