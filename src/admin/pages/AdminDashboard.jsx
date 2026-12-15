import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAdminStore } from '../AdminStore'
import CategoryChart from '../components/CategoryChart'
import SalesChart from '../components/SalesChart'
import StatCard from '../components/StatCard'
import { getOrderTotal } from '../data/adminData'
import { getBestSellingBooks, getCategorySales, getSalesSummary } from '../utils/sales'
import { formatDate, formatUGX, getAvailability } from '../utils/format'

function getMonthSummary(orders, customers, date) {
  const year = date.getFullYear()
  const month = date.getMonth()
  const monthOrders = orders.filter(order => {
    const orderDate = new Date(`${order.date}T12:00:00`)
    return orderDate.getFullYear() === year && orderDate.getMonth() === month
  })
  const paidOrders = monthOrders.filter(
    order => order.paymentStatus === 'Paid' && order.status !== 'Cancelled'
  )
  const newCustomers = customers.filter(customer => {
    const registered = new Date(`${customer.registeredAt}T12:00:00`)
    return registered.getFullYear() === year && registered.getMonth() === month
  })
  return {
    revenue: paidOrders.reduce((sum, order) => sum + getOrderTotal(order), 0),
    orders: monthOrders.filter(order => order.status !== 'Cancelled').length,
    books: paidOrders.reduce(
      (sum, order) =>
        sum + order.items.reduce((units, item) => units + item.quantity, 0),
      0
    ),
    customers: newCustomers.length,
  }
}

function compareText(current, previous, label) {
  if (previous === 0) return `${current} ${label} this month`
  const change = Math.round(((current - previous) / previous) * 100)
  return `${change >= 0 ? '+' : ''}${change}% vs last month`
}

function AdminDashboard() {
  const { books, orders, customers, settings } = useAdminStore()
  const [range, setRange] = useState('Month')
  const thisMonth = getMonthSummary(orders, customers, new Date())
  const previousMonthDate = new Date()
  previousMonthDate.setMonth(previousMonthDate.getMonth() - 1)
  const lastMonth = getMonthSummary(orders, customers, previousMonthDate)
  const summary = getSalesSummary(orders)
  const totalStock = books.reduce((total, book) => total + Number(book.stock || 0), 0)
  const totalBooksSold = books.reduce((total, book) => total + Number(book.sold || 0), 0)
  const categorySales = useMemo(() => getCategorySales(orders), [orders])
  const bestSellers = useMemo(
    () => [...books].sort((first, second) => second.sold - first.sold).slice(0, 5),
    [books]
  )
  const lowStockBooks = books.filter(
    book => book.stock <= settings.lowStockThreshold
  )
  const latestOrders = [...orders].sort(
    (first, second) => second.date.localeCompare(first.date)
  ).slice(0, 5)

  return (
    <main className="admin-page">
      <div className="admin-page-heading">
        <div>
          <p className="admin-eyebrow">STORE OVERVIEW</p>
          <h1>Welcome back, Admin</h1>
          <p>Review your catalogue, sales and order activity.</p>
        </div>
        <Link className="admin-primary-button" to="/admin/books/new">
          <span aria-hidden="true">+</span> Add a book
        </Link>
      </div>

      <section className="admin-stat-grid" aria-label="Store statistics">
        <StatCard
          icon="↗"
          label="Total Revenue"
          value={formatUGX(summary.revenue)}
          comparison={compareText(thisMonth.revenue, lastMonth.revenue, 'UGX')}
          tone="gold"
        />
        <StatCard
          icon="▣"
          label="Total Orders"
          value={summary.orderCount.toLocaleString('en-UG')}
          comparison={compareText(thisMonth.orders, lastMonth.orders, 'orders')}
        />
        <StatCard
          icon="▤"
          label="Books Sold"
          value={totalBooksSold.toLocaleString('en-UG')}
          comparison={compareText(thisMonth.books, lastMonth.books, 'units')}
          tone="blue"
        />
        <StatCard
          icon="◫"
          label="Available Stock"
          value={totalStock.toLocaleString('en-UG')}
          comparison={`${lowStockBooks.length} at or below low-stock threshold`}
          tone="green"
        />
        <StatCard
          icon="▥"
          label="Books in Catalogue"
          value={books.length.toLocaleString('en-UG')}
          comparison="Live bookstore catalogue"
          tone="purple"
        />
        <StatCard
          icon="♙"
          label="Registered Customers"
          value={customers.length.toLocaleString('en-UG')}
          comparison={compareText(thisMonth.customers, lastMonth.customers, 'new customers')}
          tone="rose"
        />
      </section>

      <section className="admin-chart-grid">
        <SalesChart orders={orders} range={range} onRangeChange={setRange} />
        <CategoryChart categories={categorySales} />
      </section>

      <section className="admin-dashboard-lower">
        <div className="admin-panel">
          <div className="admin-panel-heading">
            <div>
              <h2>Best-selling books</h2>
              <p>Lifetime sample units recorded in the catalogue</p>
            </div>
            <Link to="/admin/books">View inventory</Link>
          </div>
          <div className="admin-table-scroll">
            <table className="admin-table compact-table">
              <thead>
                <tr>
                  <th>Book</th>
                  <th>Units sold</th>
                  <th>Revenue*</th>
                </tr>
              </thead>
              <tbody>
                {bestSellers.map(book => (
                  <tr key={book.id}>
                    <td>
                      <div className="admin-book-cell">
                        {book.image ? <img src={book.image} alt="" /> : <span className="admin-book-cover-placeholder" aria-hidden="true">B</span>}
                        <span><strong>{book.title}</strong><small>{book.category}</small></span>
                      </div>
                    </td>
                    <td>{Number(book.sold || 0).toLocaleString('en-UG')}</td>
                    <td>{formatUGX(Number(book.sold || 0) * book.price)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="admin-table-note">*Estimated from sample lifetime units × current list price.</p>
        </div>

        <div className="admin-panel">
          <div className="admin-panel-heading">
            <div>
              <h2>Low-stock watch</h2>
              <p>Threshold: {settings.lowStockThreshold} copies</p>
            </div>
            <Link to="/admin/books">Manage books</Link>
          </div>
          {lowStockBooks.length ? (
            <div className="low-stock-list">
              {lowStockBooks.map(book => (
                <Link to={`/admin/books/${book.id}`} key={book.id} className="low-stock-row">
                {book.image ? <img src={book.image} alt="" /> : <span className="admin-book-cover-placeholder" aria-hidden="true">B</span>}
                  <span><strong>{book.title}</strong><small>{book.stock} copies remaining</small></span>
                  <span className={`admin-status ${getAvailability(book.stock, settings.lowStockThreshold).toLowerCase().replaceAll(' ', '-')}`}>
                    {getAvailability(book.stock, settings.lowStockThreshold)}
                  </span>
                </Link>
              ))}
            </div>
          ) : (
            <p className="admin-empty-note">All sample books are above the low-stock threshold.</p>
          )}
        </div>
      </section>

      <section className="admin-panel admin-recent-orders">
        <div className="admin-panel-heading">
          <div>
            <h2>Recent orders</h2>
            <p>Sample order records</p>
          </div>
          <Link to="/admin/orders">All orders</Link>
        </div>
        <div className="admin-table-scroll">
          <table className="admin-table">
            <thead>
              <tr><th>Order</th><th>Customer</th><th>Date</th><th>Total</th><th>Payment</th><th>Status</th></tr>
            </thead>
            <tbody>
              {latestOrders.map(order => {
                const customer = customers.find(item => item.id === order.customerId)
                return (
                  <tr key={order.id}>
                    <td><Link to="/admin/orders">{order.id}</Link></td>
                    <td>{customer?.name || 'Unknown customer'}</td>
                    <td>{formatDate(order.date)}</td>
                    <td>{formatUGX(getOrderTotal(order))}</td>
                    <td><span className={`admin-status ${order.paymentStatus.toLowerCase()}`}>{order.paymentStatus}</span></td>
                    <td><span className={`admin-status ${order.status.toLowerCase()}`}>{order.status}</span></td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
        <p className="admin-table-note">Figures are sample values and do not represent live sales.</p>
      </section>
    </main>
  )
}

export default AdminDashboard
