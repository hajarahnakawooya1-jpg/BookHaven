import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAdminStore } from '../AdminStore'
import AdminIcon from './AdminIcon'

function AdminHeader({ onMenuClick }) {
  const [search, setSearch] = useState('')
  const [showNotifications, setShowNotifications] = useState(false)
  const navigate = useNavigate()
  const { books, orders, settings } = useAdminStore()
  const lowStockCount = books.filter(
    book => book.stock <= settings.lowStockThreshold
  ).length
  const pendingOrders = orders.filter(order => order.status === 'Pending').length
  const date = new Date().toLocaleDateString('en-UG', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })

  function handleSearch(event) {
    event.preventDefault()
    const query = search.trim()
    navigate(query ? `/admin/books?search=${encodeURIComponent(query)}` : '/admin/books')
  }

  return (
    <header className="admin-header">
      <div className="admin-header-leading">
        <button
          className="admin-menu-toggle"
          type="button"
          aria-label="Open admin menu"
          onClick={onMenuClick}
        >
          <AdminIcon name="menu" />
        </button>
        <div>
          <p>Good to see you, {settings.adminName}</p>
          <span>{date}</span>
        </div>
      </div>

      <div className="admin-header-actions">
        <form className="admin-global-search" role="search" onSubmit={handleSearch}>
          <AdminIcon name="search" />
          <input
            aria-label="Search inventory"
            placeholder="Search inventory..."
            value={search}
            onChange={event => setSearch(event.target.value)}
          />
        </form>

        <div className="admin-notification-wrap">
          <button
            className="admin-icon-button"
            type="button"
            aria-label="Show notifications"
            aria-expanded={showNotifications}
            onClick={() => setShowNotifications(current => !current)}
          >
            <AdminIcon name="bell" />
            {(pendingOrders > 0 || lowStockCount > 0) && (
              <span className="admin-notification-dot" />
            )}
          </button>
          {showNotifications && (
            <div className="admin-notification-popover">
              <strong>Store notifications</strong>
              <p>{pendingOrders} pending orders</p>
              <p>{lowStockCount} books at or below low-stock threshold</p>
              <small>Based on saved bookstore records.</small>
            </div>
          )}
        </div>

        <div className="admin-profile">
          <span className="admin-avatar" aria-hidden="true">
            {settings.adminName.slice(0, 1).toUpperCase()}
          </span>
          <span>
            <strong>{settings.adminName}</strong>
            <small>Administrator</small>
          </span>
        </div>
      </div>
    </header>
  )
}

export default AdminHeader
