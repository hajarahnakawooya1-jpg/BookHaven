function CategoryChart({ categories }) {
  const colors = ['#183d32', '#b89655', '#557c66', '#8ca58f', '#b47c51', '#9b98a1']
  const total = categories.reduce((sum, category) => sum + category.units, 0)
  let currentOffset = 0
  const segments = categories.map((category, index) => {
    const fraction = total === 0 ? 0 : category.units / total
    const segment = {
      ...category,
      color: colors[index % colors.length],
      dash: fraction * 100,
      offset: currentOffset,
    }
    currentOffset += fraction * 100
    return segment
  })

  return (
    <section className="admin-panel category-chart-panel">
      <div className="admin-panel-heading">
        <div>
          <h2>Sales by category</h2>
          <p>Paid book units in sample orders</p>
        </div>
      </div>
      <div className="category-chart-content">
        <div className="category-donut-wrap">
          <svg
            className="category-donut"
            viewBox="0 0 42 42"
            role="img"
            aria-label={`Sales by category, ${total} paid units`}
          >
            <circle className="donut-track" cx="21" cy="21" r="15.9" />
            {segments.map(segment => (
              <circle
                key={segment.category}
                className="donut-segment"
                cx="21"
                cy="21"
                r="15.9"
                stroke={segment.color}
                strokeDasharray={`${segment.dash} ${100 - segment.dash}`}
                strokeDashoffset={-segment.offset}
              />
            ))}
          </svg>
          <div className="donut-total">
            <strong>{total}</strong>
            <span>units</span>
          </div>
        </div>
        <div className="category-legend">
          {segments.map(segment => (
            <div className="category-legend-row" key={segment.category}>
              <span className="category-legend-name">
                <i style={{ backgroundColor: segment.color }} />
                {segment.category}
              </span>
              <strong>{segment.units}</strong>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default CategoryChart
