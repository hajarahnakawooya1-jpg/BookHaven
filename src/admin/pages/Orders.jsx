import { useMemo, useState } from 'react'
import { useAdminStore } from '../AdminStore'
import { getOrderTotal } from '../data/adminData'
import { filterOrdersByRange } from '../utils/sales'
import { formatDate, formatUGX } from '../utils/format'

const orderStatuses = ['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled']
const paymentStatuses = ['Paid', 'Pending', 'Failed']

function Orders() {
  const { orders, customers, updateOrder } = useAdminStore()
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('All statuses')
  const [paymentFilter, setPaymentFilter] = useState('All payments')
  const [dateRange, setDateRange] = useState('All dates')
  const [expandedOrder, setExpandedOrder] = useState('')
  const filteredOrders = useMemo(() => {
    const datedOrders =
      dateRange === 'All dates' ? orders : filterOrdersByRange(orders, dateRange)
    const query = search.trim().toLowerCase()
    return [...datedOrders]
      .filter(order => {
        const customer = customers.find(item => item.id === order.customerId)
        const matchesSearch =
          !query ||
          `${order.id} ${customer?.name || ''} ${customer?.email || ''} ${order.items.map(item => item.title).join(' ')}`
            .toLowerCase()
            .includes(query)
        const matchesStatus = statusFilter === 'All statuses' || order.status === statusFilter
        const matchesPayment =
          paymentFilter === 'All payments' || order.paymentStatus === paymentFilter
        return matchesSearch && matchesStatus && matchesPayment
      })
      .sort((first, second) => second.date.localeCompare(first.date))
  }, [orders, customers, dateRange, search, statusFilter, paymentFilter])

  return (
    <main className="admin-page">
      <div className="admin-page-heading">
        <div>
          <p className="admin-eyebrow">STORE · ORDERS</p>
          <h1>Orders</h1>
          <p>Search sample orders and update their statuses.</p>
        </div>
        <span className="admin-data-chip">Sample records</span>
      </div>

      <section className="admin-panel">
        <div className="admin-filter-toolbar order-filter-toolbar">
          <label className="admin-filter-search">
            <span className="visually-hidden">Search orders</span>
            <input
              type="search"
              placeholder="Search order, customer or book..."
              value={search}
              onChange={event => setSearch(event.target.value)}
            />
          </label>
          <label>
            <span className="visually-hidden">Filter by order date</span>
            <select value={dateRange} onChange={event => setDateRange(event.target.value)}>
              <option>All dates</option>
              <option>Week</option>
              <option>Month</option>
              <option>Year</option>
            </select>
          </label>
          <label>
            <span className="visually-hidden">Filter by order status</span>
            <select value={statusFilter} onChange={event => setStatusFilter(event.target.value)}>
              <option>All statuses</option>
              {orderStatuses.map(status => <option key={status}>{status}</option>)}
            </select>
          </label>
          <label>
            <span className="visually-hidden">Filter by payment status</span>
            <select value={paymentFilter} onChange={event => setPaymentFilter(event.target.value)}>
              <option>All payments</option>
              {paymentStatuses.map(status => <option key={status}>{status}</option>)}
            </select>
          </label>
        </div>

        <div className="admin-table-summary">
          <strong>{filteredOrders.length} orders</strong>
          <span>Status edits are saved in this browser; no payment is processed.</span>
        </div>
        <div className="admin-table-scroll">
          <table className="admin-table orders-table">
            <thead>
              <tr>
                <th>Order</th>
                <th>Customer</th>
                <th>Date</th>
                <th>Items</th>
                <th>Total</th>
                <th>Payment</th>
                <th>Order status</th>
                <th>Details</th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.map(order => {
                const customer = customers.find(item => item.id === order.customerId)
                const quantity = order.items.reduce((sum, item) => sum + item.quantity, 0)
                return (
                  <tr key={order.id}>
                    <td><strong>{order.id}</strong></td>
                    <td>{customer?.name || 'Unknown customer'}</td>
                    <td>{formatDate(order.date)}</td>
                    <td>{quantity}</td>
                    <td>{formatUGX(getOrderTotal(order))}</td>
                    <td>
                      <select
                        className="admin-inline-select"
                        aria-label={`Payment status for ${order.id}`}
                        value={order.paymentStatus}
                        onChange={event => updateOrder(order.id, { paymentStatus: event.target.value })}
                      >
                        {paymentStatuses.map(status => <option key={status}>{status}</option>)}
                      </select>
                    </td>
                    <td>
                      <select
                        className={`admin-inline-select order-status-select status-${order.status.toLowerCase()}`}
                        aria-label={`Order status for ${order.id}`}
                        value={order.status}
                        onChange={event => updateOrder(order.id, { status: event.target.value })}
                      >
                        {orderStatuses.map(status => <option key={status}>{status}</option>)}
                      </select>
                    </td>
                    <td>
                      <button
                        className="admin-link-button"
                        type="button"
                        onClick={() => setExpandedOrder(current => current === order.id ? '' : order.id)}
                      >
                        {expandedOrder === order.id ? 'Hide' : 'View'}
                      </button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
          {filteredOrders.length === 0 && <div className="admin-empty-note">No orders match your filters.</div>}
        </div>

        {expandedOrder && (() => {
          const order = orders.find(item => item.id === expandedOrder)
          if (!order) return null
          const customer = customers.find(item => item.id === order.customerId)
          return (
            <section className="order-detail-expand">
              <div>
                <p className="admin-eyebrow">ORDER DETAILS · {order.id}</p>
                <h2>{customer?.name || 'Unknown customer'}</h2>
                <p>{customer?.email || 'No email'} · {customer?.phone || 'No phone'}</p>
              </div>
              <div className="order-detail-items">
                {order.items.map(item => (
                  <p key={`${order.id}-${item.bookId}`}>
                    <span>{item.title} × {item.quantity}</span>
                    <strong>{formatUGX(item.unitPrice * item.quantity)}</strong>
                  </p>
                ))}
                <p className="order-detail-total"><span>Order total</span><strong>{formatUGX(getOrderTotal(order))}</strong></p>
              </div>
            </section>
          )
        })()}
      </section>
    </main>
  )
}

export default Orders
