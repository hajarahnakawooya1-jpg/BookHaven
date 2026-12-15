
import './App.css'
import { useEffect, useState } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Shop from './pages/Shop'
import Cart from './pages/Cart'
import LearningLayout from './pages/learning/LearningLayout'
import LearningHome from './pages/learning/LearningHome'
import ArticlesPage from './pages/learning/ArticlesPage'
import ArticlePage from './pages/learning/ArticlePage'
import CoursesPage from './pages/learning/CoursesPage'
import CoursePage from './pages/learning/CoursePage'
import ResourcesPage from './pages/learning/ResourcesPage'
import ResourcePage from './pages/learning/ResourcePage'
import BookReviewsPage from './pages/learning/BookReviewsPage'
import CommunityPage from './pages/learning/CommunityPage'
import { AdminStoreProvider, useAdminStore } from './admin/AdminStore'
import AdminLayout from './admin/components/AdminLayout'
import AdminDashboard from './admin/pages/AdminDashboard'
import Inventory from './admin/pages/Inventory'
import AddEditBook from './admin/pages/AddEditBook'
import BookDetails from './admin/pages/BookDetails'
import Categories from './admin/pages/Categories'
import Orders from './admin/pages/Orders'
import Customers from './admin/pages/Customers'
import SalesReports from './admin/pages/SalesReports'
import LearningManagement from './admin/pages/LearningManagement'
import AdminReviews from './admin/pages/AdminReviews'
import AdminSettings from './admin/pages/AdminSettings'

function getSavedCart() {
  try {
    const savedCart = localStorage.getItem('bookhaven-cart')
    if (!savedCart) return []

    const parsedCart = JSON.parse(savedCart)
    if (Array.isArray(parsedCart)) {
      return parsedCart.reduce((cart, book) => {
        const existing = cart.find(item => String(item.id) === String(book.id))
        if (existing) {
          existing.quantity += Math.max(1, Number(book.quantity) || 1)
        } else {
          cart.push({
            ...book,
            quantity: Math.max(1, Number(book.quantity) || 1),
          })
        }
        return cart
      }, [])
    }

    console.error('The saved cart is not a valid list of books.')
    return []
  } catch (error) {
    console.error('Could not load the saved cart:', error)
    return []
  }
}

function AppRoutes() {
  const [cart, setCart] = useState(getSavedCart)
  const { storageError } = useAdminStore()
  const location = useLocation()
  const isAdminRoute = location.pathname.startsWith('/admin')

  useEffect(() => {
    try {
      localStorage.setItem('bookhaven-cart', JSON.stringify(cart))
    } catch (error) {
      console.error('Could not save the cart:', error)
    }
  }, [cart])

  function addToCart(book) {
    setCart(currentCart => {
      const existing = currentCart.find(item => String(item.id) === String(book.id))
      if (existing) {
        return currentCart.map(item =>
          String(item.id) === String(book.id)
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }
      return [...currentCart, { ...book, quantity: 1 }]
    })
  }

  function updateCartQuantity(bookId, quantity) {
    setCart(currentCart =>
      currentCart.map(book =>
        String(book.id) === String(bookId)
          ? { ...book, quantity: Math.max(1, Number(quantity) || 1) }
          : book
      )
    )
  }

  function removeFromCart(bookId) {
    setCart(currentCart =>
      currentCart.filter(book => String(book.id) !== String(bookId))
    )
  }

  function clearCart() {
    setCart([])
  }

  const cartCount = cart.reduce((count, book) => count + book.quantity, 0)

  return (
    <div>
      {!isAdminRoute && <Navbar cartCount={cartCount} />}

      <Routes>
        <Route path="/" element={<Home addToCart={addToCart} />} />
        <Route
          path="/shop"
          element={<Shop addToCart={addToCart} />}
        />
        <Route
          path="/cart"
          element={
            <Cart
              cart={cart}
              updateCartQuantity={updateCartQuantity}
              removeFromCart={removeFromCart}
              clearCart={clearCart}
            />
          }
        />
        <Route path="/learning" element={<LearningLayout />}>
          <Route index element={<LearningHome />} />
          <Route path="articles" element={<ArticlesPage />} />
          <Route path="articles/:articleId" element={<ArticlePage />} />
          <Route path="courses" element={<CoursesPage />} />
          <Route path="courses/:courseId" element={<CoursePage />} />
          <Route path="resources" element={<ResourcesPage />} />
          <Route path="resources/:resourceId" element={<ResourcePage />} />
          <Route path="reviews" element={<BookReviewsPage />} />
          <Route path="community" element={<CommunityPage />} />
        </Route>
        <Route path="/admin" element={<AdminLayout storageError={storageError} />}>
          <Route index element={<AdminDashboard />} />
          <Route path="books" element={<Inventory />} />
          <Route path="books/new" element={<AddEditBook />} />
          <Route path="books/:bookId/edit" element={<AddEditBook />} />
          <Route path="books/:bookId" element={<BookDetails />} />
          <Route path="categories" element={<Categories />} />
          <Route path="orders" element={<Orders />} />
          <Route path="customers" element={<Customers />} />
          <Route path="sales" element={<SalesReports mode="sales" />} />
          <Route path="reports" element={<SalesReports mode="reports" />} />
          <Route path="learning" element={<LearningManagement />} />
          <Route path="reviews" element={<AdminReviews />} />
          <Route path="settings" element={<AdminSettings />} />
        </Route>
      </Routes>
    </div>
  )
}

function App() {
  return (
    <AdminStoreProvider>
      <AppRoutes />
    </AdminStoreProvider>
  )
}

export default App
