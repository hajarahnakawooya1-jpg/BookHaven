import { useState } from 'react'
import { Link, Outlet } from 'react-router-dom'
import AdminHeader from './AdminHeader'
import AdminSidebar from './AdminSidebar'
import '../Admin.css'

function AdminLayout({ storageError }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="admin-shell">
      <AdminSidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />
      <div className="admin-main">
        <AdminHeader onMenuClick={() => setSidebarOpen(true)} />
        <div className="admin-data-notice">
          <span aria-hidden="true">ⓘ</span>
          
          <Link to="/">Back to storefront</Link>
        </div>
        {storageError && (
          <div className="admin-storage-error" role="alert">{storageError}</div>
        )}
        <Outlet />
      </div>
    </div>
  )
}

export default AdminLayout
