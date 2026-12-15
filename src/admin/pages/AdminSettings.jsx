import { useState } from 'react'
import { useAdminStore } from '../AdminStore'

function AdminSettings() {
  const { settings, updateSettings } = useAdminStore()
  const [form, setForm] = useState(settings)
  const [message, setMessage] = useState('')

  function updateField(event) {
    const { name, value, type, checked } = event.target
    setForm(current => ({ ...current, [name]: type === 'checkbox' ? checked : value }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    const threshold = Number(form.lowStockThreshold)
    if (!Number.isInteger(threshold) || threshold < 0) {
      setMessage('Low-stock threshold must be a whole number of zero or more.')
      return
    }
    updateSettings({
      ...form,
      lowStockThreshold: threshold,
    })
    setMessage('Settings saved in this browser.')
  }

  return (
    <main className="admin-page">
      <div className="admin-page-heading">
        <div>
          <p className="admin-eyebrow">WORKSPACE · PREFERENCES</p>
          <h1>Store settings</h1>
          <p>Configure your store details and admin preferences.</p>
        </div>
      </div>

      {message && <div className="admin-success-banner" role="status">{message}</div>}
      <form className="admin-settings-form" onSubmit={handleSubmit}>
        <section className="admin-panel admin-form-section">
          <div className="admin-form-section-heading">
            <h2>Store information</h2>
            <p>Update these fields with your bookstore's information.</p>
          </div>
          <div className="admin-form-grid">
            <label>
              Store name
              <input name="storeName" value={form.storeName} onChange={updateField} required />
            </label>
            <label>
              Currency
              <select name="currency" value={form.currency} onChange={updateField}>
                <option>UGX</option>
              </select>
            </label>
            <label>
              Contact email
              <input name="contactEmail" type="email" value={form.contactEmail} onChange={updateField} required />
            </label>
            <label>
              Contact phone
              <input name="contactPhone" value={form.contactPhone} onChange={updateField} />
            </label>
            <label className="form-grid-wide">
              Store description
              <textarea name="description" rows="3" value={form.description} onChange={updateField} />
            </label>
            <label>
              Low-stock threshold
              <input name="lowStockThreshold" type="number" min="0" step="1" value={form.lowStockThreshold} onChange={updateField} required />
            </label>
          </div>
        </section>

        <section className="admin-panel admin-form-section">
          <div className="admin-form-section-heading">
            <h2>Admin profile</h2>
            <p>Profile display only; secure authentication is not connected.</p>
          </div>
          <div className="admin-form-grid">
            <label>
              Display name
              <input name="adminName" value={form.adminName} onChange={updateField} required />
            </label>
            <label>
              Admin email
              <input name="adminEmail" type="email" value={form.adminEmail} onChange={updateField} required />
            </label>
          </div>
        </section>

        <section className="admin-panel admin-form-section">
          <div className="admin-form-section-heading">
            <h2>Notification preferences</h2>
            <p>Preference toggles are stored locally and do not send real messages.</p>
          </div>
          <div className="admin-toggle-list">
            <label>
              <span><strong>Email updates</strong><small>Show a preference for store updates.</small></span>
              <input name="emailNotifications" type="checkbox" checked={form.emailNotifications} onChange={updateField} />
            </label>
            <label>
              <span><strong>Low-stock reminders</strong><small>Highlight items at or below the threshold.</small></span>
              <input name="lowStockNotifications" type="checkbox" checked={form.lowStockNotifications} onChange={updateField} />
            </label>
            <label>
              <span><strong>Order reminders</strong><small>Show pending order counts in the admin header.</small></span>
              <input name="orderNotifications" type="checkbox" checked={form.orderNotifications} onChange={updateField} />
            </label>
          </div>
        </section>

        <div className="admin-form-actions settings-actions">
          <button className="admin-primary-button" type="submit">Save settings</button>
        </div>
      </form>

      <div className="admin-security-note">
        <strong>Important</strong>
        <p>
          This is a frontend-only bookstore interface. Admin routes are not
          protected by secure authentication, and no payment or email services
          are connected.
        </p>
      </div>
    </main>
  )
}

export default AdminSettings
