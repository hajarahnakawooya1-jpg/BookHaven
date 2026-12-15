import { useMemo, useState } from 'react'
import { useAdminStore } from '../AdminStore'
import CategoryChart from '../components/CategoryChart'
import SalesChart from '../components/SalesChart'
import StatCard from '../components/StatCard'
import { getOrderTotal } from '../data/adminData'
import {
  filterOrdersByRange,
  getBestSellingBooks,
  getCategorySales,
  getOrderUnits,
  getPaidOrders,
} from '../utils/sales'
import { downloadCsv, formatDate, formatUGX, getAvailability } from '../utils/format'

function SalesReports({ mode = 'reports' }) {
  const { books, orders, customers, settings } = useAdminStore()
  const [range, setRange] = useState('Month')
  const rangedOrders = useMemo(
    () => filterOrdersByRange(orders, range),
    [orders, range]
  )
  const paidOrders = getPaidOrders(rangedOrders)
  const revenue = paidOrders.reduce((sum, order) => sum + getOrderTotal(order), 0)
  const units = paidOrders.reduce((sum, order) => sum + getOrderUnits(order), 0)
  const bestSellers = getBestSellingBooks(rangedOrders)
  const categories = getCategorySales(rangedOrders)
  const lowStockBooks = books.filter(book => book.stock <= settings.lowStockThreshold)
  const statusCounts = ['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'].map(status => ({
    status,
    count: rangedOrders.filter(order => order.status === status).length,
  }))

  function exportReport() {
    const rows = [
      ['Order ID', 'Date', 'Customer', 'Items', 'Order Total UGX', 'Payment Status', 'Order Status'],
      ...rangedOrders.map(order => {
        const customer = customers.find(item => item.id === order.customerId)
        return [
          order.id,
          order.date,
          customer?.name || 'Unknown customer',
          order.items.map(item => `${item.title} x${item.quantity}`).join('; '),
          getOrderTotal(order),
          order.paymentStatus,
          order.status,
        ]
      }),
    ]
    downloadCsv(`bookhaven-${range.toLowerCase()}-orders.csv`, rows)
  }

  return (
    <main className="admin-page">
      <div className="admin-page-heading">
        <div>
          <p className="admin-eyebrow">INSIGHTS · SAMPLE TRANSACTIONS</p>
          <h1>{mode === 'sales' ? 'Sales & Revenue' : 'Reports & Analytics'}</h1>
          <p>Explore calculated summaries from BookHaven sample order records.</p>
        </div>
        <div className="admin-heading-actions">
          <button className="admin-secondary-button" type="button" onClick={() => window.print()}>
            Print report
          </button>
          <button className="admin-primary-button" type="button" onClick={exportReport}>
            Export CSV
          </button>
        </div>
      </div>

      <div className="admin-report-range">
        <span>Reporting period</span>
        <div role="group" aria-label="Report date range">
          {['Week', 'Month', 'Year'].map(item => (
            <button
              className={range === item ? 'active' : ''}
              key={item}
              type="button"
              onClick={() => setRange(item)}
            >
              {item}
            </button>
          ))}
        </div>
        <small>Dates are compared against the current calendar period.</small>
      </div>

      <section className="admin-stat-grid report-stat-grid">
        <StatCard icon="↗" label="Paid Revenue" value={formatUGX(revenue)} comparison={`${range} sample`} tone="gold" />
        <StatCard icon="▣" label="Orders" value={rangedOrders.length.toLocaleString('en-UG')} comparison={`${range} records`} />
        <StatCard icon="▤" label="Books Sold" value={units.toLocaleString('en-UG')} comparison="Paid units in selected period" tone="blue" />
        <StatCard icon="♙" label="Customers" value={customers.length.toLocaleString('en-UG')} comparison="Sample customer profiles" tone="purple" />
      </section>

      <section className="admin-chart-grid">
        <SalesChart orders={orders} range={range} onRangeChange={setRange} />
        <CategoryChart categories={categories} />
      </section>

      <section className="admin-report-grid">
        <div className="admin-panel">
          <div className="admin-panel-heading">
            <div><h2>Best-selling books</h2><p>Paid quantities in selected period</p></div>
          </div>
          <div className="admin-table-scroll">
            <table className="admin-table compact-table">
              <thead><tr><th>Title</th><th>Units</th><th>Revenue</th></tr></thead>
              <tbody>
                {bestSellers.map(book => (
                  <tr key={book.bookId}>
                    <td>{book.title}</td>
                    <td>{book.units}</td>
                    <td>{formatUGX(book.revenue)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {bestSellers.length === 0 && <p className="admin-empty-note">No paid book sales in this period.</p>}
        </div>

        <div className="admin-panel">
          <div className="admin-panel-heading">
            <div><h2>Order status breakdown</h2><p>{range} sample records</p></div>
          </div>
          <div className="report-status-list">
            {statusCounts.map(item => (
              <div key={item.status}>
                <span className={`admin-status ${item.status.toLowerCase()}`}>{item.status}</span>
                <strong>{item.count}</strong>
              </div>
            ))}
          </div>
        </div>

        <div className="admin-panel report-full-width">
          <div className="admin-panel-heading">
            <div><h2>Monthly revenue</h2><p>Paid order revenue by month in the selected year</p></div>
          </div>
          <div className="monthly-revenue-grid">
            <SalesChart orders={orders} range="Year" onRangeChange={setRange} showRange={false} />
          </div>
        </div>

        <div className="admin-panel report-full-width">
          <div className="admin-panel-heading">
            <div><h2>Low-stock books</h2><p>Threshold: {settings.lowStockThreshold} copies</p></div>
          </div>
          <div className="admin-table-scroll">
            <table className="admin-table compact-table">
              <thead><tr><th>Book</th><th>Category</th><th>Stock</th><th>Availability</th></tr></thead>
              <tbody>
                {lowStockBooks.map(book => (
                  <tr key={book.id}>
                    <td>{book.title}</td>
                    <td>{book.category}</td>
                    <td>{book.stock}</td>
                    <td><span className={`admin-status ${getAvailability(book.stock, settings.lowStockThreshold).toLowerCase().replaceAll(' ', '-')}`}>{getAvailability(book.stock, settings.lowStockThreshold)}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {lowStockBooks.length === 0 && <p className="admin-empty-note">No books are below the low-stock threshold.</p>}
        </div>
      </section>

      <p className="admin-report-disclaimer">
        Report totals are calculated from sample order items and do not represent
        actual BookHaven sales or payments. Orders in the
        {` ${formatDate(rangedOrders[0]?.date)}`} to {formatDate(rangedOrders.at(-1)?.date)} range are shown.
      </p>
    </main>
  )
}

export default SalesReports
