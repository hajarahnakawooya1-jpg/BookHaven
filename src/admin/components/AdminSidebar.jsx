import { NavLink } from 'react-router-dom'
import AdminIcon from './AdminIcon'

const navigationGroups = [
  {
    label: 'Store',
    links: [
      { to: '/admin', label: 'Dashboard', icon: 'dashboard', end: true },
      { to: '/admin/books', label: 'Books / Inventory', icon: 'books' },
      { to: '/admin/books/new', label: 'Add New Book', icon: 'addBook' },
      { to: '/admin/categories', label: 'Categories', icon: 'categories' },
      { to: '/admin/orders', label: 'Orders', icon: 'orders' },
      { to: '/admin/customers', label: 'Customers', icon: 'customers' },
    ],
  },
  {
    label: 'Insights',
    links: [
      { to: '/admin/sales', label: 'Sales & Revenue', icon: 'sales' },
      { to: '/admin/reports', label: 'Reports & Analytics', icon: 'reports' },
    ],
  },
  {
    label: 'Content',
    links: [
      { to: '/admin/learning', label: 'Learning Centre', icon: 'learning' },
      { to: '/admin/reviews', label: 'Reviews', icon: 'reviews' },
      { to: '/admin/settings', label: 'Settings', icon: 'settings' },
    ],
  },
]

function AdminSidebar({ isOpen, onClose }) {
  return (
    <>
      {isOpen && (
        <button
          className="admin-sidebar-overlay"
          type="button"
          aria-label="Close admin menu"
          onClick={onClose}
        />
      )}
      <aside className={`admin-sidebar ${isOpen ? 'is-open' : ''}`}>
        <div className="admin-sidebar-brand">
          <span className="admin-logo-mark" aria-hidden="true">B</span>
          <span>
            <strong>BookHaven</strong>
            <small>STORE ADMIN</small>
          </span>
          <button
            className="admin-sidebar-close"
            type="button"
            aria-label="Close admin menu"
            onClick={onClose}
          >
            ×
          </button>
        </div>

        <div className="admin-side-label">WORKSPACE</div>
        <nav className="admin-sidebar-nav" aria-label="Admin navigation">
          {navigationGroups.map(group => (
            <div className="admin-nav-group" key={group.label}>
              <p>{group.label}</p>
              {group.links.map(link => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.end}
                  onClick={onClose}
                  className={({ isActive }) => (isActive ? 'active' : '')}
                >
                  <span className="admin-nav-icon"><AdminIcon name={link.icon} /></span>
                  <span>{link.label}</span>
                </NavLink>
              ))}
            </div>
          ))}
        </nav>

        <NavLink className="admin-exit-link" to="/" onClick={onClose}>
          <span className="admin-nav-icon"><AdminIcon name="storefront" /></span>
          <span>Back to storefront</span>
        </NavLink>

        <div className="admin-sidebar-bottom">
          <span className="admin-workspace-dot" />
          <span>Bookstore workspace</span>
        </div>
      </aside>
    </>
  )
}

export default AdminSidebar
