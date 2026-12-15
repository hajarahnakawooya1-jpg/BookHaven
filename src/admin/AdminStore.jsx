import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import {
  initialBooks,
  initialCategories,
  initialLearningContent,
  initialSettings,
  sampleCustomerReviews,
  sampleCustomers,
  sampleOrders,
} from './data/adminData'

const STORAGE_KEY = 'bookhaven-admin-data-v1'
const BOOK_CATALOG_VERSION = 2
const AdminStoreContext = createContext(null)

function getInitialData() {
  try {
    const savedData = localStorage.getItem(STORAGE_KEY)
    if (!savedData) {
      return {
        books: initialBooks,
        orders: sampleOrders,
        learningContent: initialLearningContent,
        customerReviews: sampleCustomerReviews,
        settings: initialSettings,
        categories: initialCategories,
        bookCatalogVersion: BOOK_CATALOG_VERSION,
      }
    }

    const parsed = JSON.parse(savedData)
    const savedBooks = Array.isArray(parsed.books) ? parsed.books : initialBooks
    const bookCatalogVersion = Number(parsed.bookCatalogVersion || 1)
    const booksToAdd = bookCatalogVersion < BOOK_CATALOG_VERSION
      ? initialBooks.filter(book =>
          Number(book.id) > 6 &&
          !savedBooks.some(savedBook => String(savedBook.id) === String(book.id))
        )
      : []
    return {
      books: [
        ...savedBooks.map(book => ({
          ...book,
          image: book.image?.includes('placehold.co') ? '' : book.image,
        })),
        ...booksToAdd,
      ],
      orders: Array.isArray(parsed.orders) ? parsed.orders : sampleOrders,
      learningContent: Array.isArray(parsed.learningContent)
        ? parsed.learningContent
        : initialLearningContent,
      customerReviews: Array.isArray(parsed.customerReviews)
        ? parsed.customerReviews
        : sampleCustomerReviews,
      settings: { ...initialSettings, ...parsed.settings },
      categories: Array.isArray(parsed.categories)
        ? parsed.categories
        : initialCategories,
      bookCatalogVersion: BOOK_CATALOG_VERSION,
    }
  } catch (error) {
    console.error('Could not load saved bookstore data:', error)
    return {
      books: initialBooks,
      orders: sampleOrders,
      learningContent: initialLearningContent,
      customerReviews: sampleCustomerReviews,
      settings: initialSettings,
      categories: initialCategories,
      bookCatalogVersion: BOOK_CATALOG_VERSION,
    }
  }
}

export function AdminStoreProvider({ children }) {
  const [data, setData] = useState(getInitialData)
  const [storageError, setStorageError] = useState('')

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
      setStorageError('')
    } catch (error) {
      console.error('Could not save bookstore data:', error)
      setStorageError(
        'Changes could not be saved in this browser. Check available local storage.'
      )
    }
  }, [data])

  const actions = useMemo(() => ({
    addBook(book) {
      setData(current => ({
        ...current,
        books: [
          ...current.books,
          { ...book, id: Date.now(), updatedAt: new Date().toISOString().slice(0, 10) },
        ],
      }))
    },
    updateBook(bookId, updates) {
      setData(current => ({
        ...current,
        books: current.books.map(book =>
          String(book.id) === String(bookId)
            ? { ...book, ...updates, updatedAt: new Date().toISOString().slice(0, 10) }
            : book
        ),
      }))
    },
    deleteBook(bookId) {
      setData(current => ({
        ...current,
        books: current.books.filter(book => String(book.id) !== String(bookId)),
      }))
    },
    addOrder(order) {
      setData(current => ({
        ...current,
        orders: [{ ...order, id: `BH-${Date.now()}` }, ...current.orders],
      }))
    },
    updateOrder(orderId, updates) {
      setData(current => ({
        ...current,
        orders: current.orders.map(order =>
          order.id === orderId ? { ...order, ...updates } : order
        ),
      }))
    },
    addLearningContent(content) {
      setData(current => ({
        ...current,
        learningContent: [...current.learningContent, { ...content, id: `${content.contentType}-${Date.now()}` }],
      }))
    },
    updateLearningContent(contentId, updates) {
      setData(current => ({
        ...current,
        learningContent: current.learningContent.map(content =>
          content.id === contentId
            ? {
                ...content,
                ...updates,
                ...(content.contentType === 'article' && updates.description
                  ? { introduction: updates.description }
                  : {}),
                ...(content.contentType === 'review' && updates.description
                  ? { summary: updates.description }
                  : {}),
              }
            : content
        ),
      }))
    },
    deleteLearningContent(contentId) {
      setData(current => ({
        ...current,
        learningContent: current.learningContent.filter(
          content => content.id !== contentId
        ),
      }))
    },
    updateCustomerReview(reviewId, status) {
      setData(current => ({
        ...current,
        customerReviews: current.customerReviews.map(review =>
          review.id === reviewId ? { ...review, status } : review
        ),
      }))
    },
    updateSettings(updates) {
      setData(current => ({
        ...current,
        settings: { ...current.settings, ...updates },
      }))
    },
    addCategory(category) {
      setData(current =>
        current.categories.includes(category)
          ? current
          : { ...current, categories: [...current.categories, category] }
      )
    },
    deleteCategory(category) {
      setData(current => ({
        ...current,
        categories: current.categories.filter(item => item !== category),
      }))
    },
  }), [])

  const value = useMemo(
    () => ({ ...data, customers: sampleCustomers, storageError, ...actions }),
    [data, storageError, actions]
  )

  return (
    <AdminStoreContext.Provider value={value}>
      {children}
    </AdminStoreContext.Provider>
  )
}

export function useAdminStore() {
  const store = useContext(AdminStoreContext)
  if (!store) {
    throw new Error('useAdminStore must be used inside AdminStoreProvider.')
  }
  return store
}
