import { useMemo } from 'react'
import { getRevenueSeries } from '../utils/sales'

function SalesChart({ orders, range, onRangeChange, showRange = true }) {
  const series = useMemo(() => getRevenueSeries(orders, range), [orders, range])
  const chartWidth = 720
  const chartHeight = 250
  const left = 54
  const right = 18
  const top = 18
  const bottom = 36
  const plotWidth = chartWidth - left - right
  const plotHeight = chartHeight - top - bottom
  const maxRevenue = Math.max(...series.map(point => point.revenue), 1)
  const points = series.map((point, index) => {
    const x = left + (series.length === 1 ? 0 : (index * plotWidth) / (series.length - 1))
    const y = top + plotHeight - (point.revenue / maxRevenue) * plotHeight
    return { ...point, x, y }
  })
  const line = points.map(point => `${point.x},${point.y}`).join(' ')
  const area = `${left},${top + plotHeight} ${line} ${left + plotWidth},${top + plotHeight}`

  return (
    <section className="admin-panel sales-chart-panel">
      <div className="admin-panel-heading">
        <div>
          <h2>Sales overview</h2>
          <p>Revenue and paid orders from sample records</p>
        </div>
        {showRange && (
          <label className="admin-range-select">
            <span className="visually-hidden">Chart date range</span>
            <select value={range} onChange={event => onRangeChange(event.target.value)}>
              <option>Week</option>
              <option>Month</option>
              <option>Year</option>
            </select>
          </label>
        )}
      </div>

      <div className="sales-chart-legend">
        <span><i className="legend-dot revenue-dot" />Revenue (UGX)</span>
        <span><i className="legend-dot orders-dot" />Paid orders</span>
      </div>

      <div className="sales-chart-scroll">
        <svg
          className="sales-chart-svg"
          viewBox={`0 0 ${chartWidth} ${chartHeight}`}
          role="img"
          aria-label={`${range} revenue chart in Uganda shillings with order volume`}
        >
          {[0, 1, 2, 3].map(step => {
            const y = top + (plotHeight * step) / 3
            const value = Math.round(maxRevenue * (1 - step / 3))
            return (
              <g key={step}>
                <line x1={left} y1={y} x2={left + plotWidth} y2={y} className="chart-grid-line" />
                <text x={left - 8} y={y + 4} textAnchor="end" className="chart-axis-label">
                  {value === 0 ? '0' : `${Math.round(value / 1000)}k`}
                </text>
              </g>
            )
          })}
          <polygon points={area} className="chart-area" />
          <polyline points={line} className="chart-line" />
          {points.map(point => (
            <g key={point.key}>
              <circle cx={point.x} cy={point.y} r="4" className="chart-point">
                <title>{point.label}: UGX {point.revenue.toLocaleString('en-UG')}, {point.orders} orders</title>
              </circle>
              <text x={point.x} y={chartHeight - 10} textAnchor="middle" className="chart-axis-label">
                {point.label}
              </text>
            </g>
          ))}
        </svg>
      </div>
      <p className="chart-note">Order volume is available in each data point on hover.</p>
    </section>
  )
}

export default SalesChart
