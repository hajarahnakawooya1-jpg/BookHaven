import { useMemo, useState } from 'react'
import { useAdminStore } from '../AdminStore'
import { getOrderTotal } from '../data/adminData'
import { formatDate, formatUGX } from '../utils/format'

function Customers() {
  const { customers, orders } = useAdminStore()
  const [search, setSearch] = useState('')
  const [selectedCustomer, setSelectedCustomer] = useState('')
  const filteredCustomers = useMemo(() => {
    const query = search.trim().toLowerCase()
    return customers.filter(customer =>
      `${customer.name} ${customer.email} ${customer.phone}`.toLowerCase().includes(query)
    )
  }, [customers, search])

  function getCustomerStats(customer) {
    const customerOrders = orders.filter(
      order => order.customerId === customer.id && order.status !== 'Cancelled'
    )
    const paidOrders = customerOrders.filter(order => order.paymentStatus === 'Paid')
    return {
      orders: customerOrders.length,
      spent: paidOrders.reduce((sum, order) => sum + getOrderTotal(order), 0),
      recentOrders: [...customerOrders].sort(
        (first, second) => second.date.localeCompare(first.date)
      ),
    }
  }

  return (
    <main className="admin-page">
      <div className="admin-page-heading">
        <div>
          <p className="admin-eyebrow">STORE · SAMPLE RECORDS</p>
          <h1>Customers</h1>
          <p>Review sample customer records and their order history.</p>
        </div>
        <span className="admin-data-chip">Sample records</span>
      </div>

      <section className="admin-panel">
        <div className="admin-filter-toolbar">
          <label className="admin-filter-search">
            <span className="visually-hidden">Search customers</span>
            <input
              type="search"
              placeholder="Search name, email or phone..."
              value={search}
              onChange={event => setSearch(event.target.value)}
            />
          </label>
        </div>
        <div className="admin-table-summary">
          <strong>{filteredCustomers.length} customers</strong>
          <span>Order spending is calculated from sample paid orders.</span>
        </div>
        <div className="admin-table-scroll">
          <table className="admin-table customers-table">
            <thead>
              <tr><th>Customer</th><th>Phone</th><th>Orders</th><th>Total spent</th><th>Registered</th><th>Details</th></tr>
            </thead>
            <tbody>
              {filteredCustomers.map(customer => {
                const stats = getCustomerStats(customer)
                return (
                  <tr key={customer.id}>
                    <td>
                      <div className="admin-customer-cell">
                        <span className="customer-avatar">{customer.name.split(' ').map(part => part[0]).slice(0, 2).join('')}</span>
                        <span><strong>{customer.name}</strong><small>{customer.email}</small></span>
                      </div>
                    </td>
                    <td>{customer.phone}</td>
                    <td>{stats.orders}</td>
                    <td>{formatUGX(stats.spent)}</td>
                    <td>{formatDate(customer.registeredAt)}</td>
                    <td>
                      <button
                        className="admin-link-button"
                        type="button"
                        onClick={() => setSelectedCustomer(current => current === customer.id ? '' : customer.id)}
                      >
                        {selectedCustomer === customer.id ? 'Hide' : 'View'}
                      </button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
          {filteredCustomers.length === 0 && <div className="admin-empty-note">No customers match your search.</div>}
        </div>

        {selectedCustomer && (() => {
          const customer = customers.find(item => item.id === selectedCustomer)
          if (!customer) return null
          const stats = getCustomerStats(customer)
          return (
            <section className="customer-detail-panel">
              <div>
                <p className="admin-eyebrow">CUSTOMER PROFILE · SAMPLE</p>
                <h2>{customer.name}</h2>
                <p>{customer.email} · {customer.phone}</p>
                <span>Registered {formatDate(customer.registeredAt)}</span>
              </div>
              <div className="customer-order-history">
                <h3>Order history</h3>
                {stats.recentOrders.length ? stats.recentOrders.map(order => (
                  <p key={order.id}>
                    <span>{order.id} · {formatDate(order.date)}</span>
                    <strong>{formatUGX(getOrderTotal(order))}</strong>
                  </p>
                )) : <p>No sample orders are linked to this customer.</p>}
              </div>
            </section>
          )
        })()}
      </section>
    </main>
  )
}

export default Customers
