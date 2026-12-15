function StatCard({ icon, label, value, comparison, tone = 'green' }) {
  return (
    <article className={`admin-stat-card tone-${tone}`}>
      <div className="admin-stat-top">
        <span className="admin-stat-icon" aria-hidden="true">{icon}</span>
        <span className="admin-stat-label">{label}</span>
      </div>
      <strong className="admin-stat-value">{value}</strong>
      {comparison && <span className="admin-stat-comparison">{comparison}</span>}
    </article>
  )
}

export default StatCard
