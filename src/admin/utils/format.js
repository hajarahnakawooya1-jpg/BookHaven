export function formatUGX(amount) {
  return `UGX ${Number(amount || 0).toLocaleString('en-UG')}`
}

export function formatDate(date) {
  if (!date) return '—'
  return new Date(`${date}T12:00:00`).toLocaleDateString('en-UG', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

export function getAvailability(stock, threshold) {
  if (stock <= 0) return 'Out of Stock'
  if (stock <= threshold) return 'Low Stock'
  return 'In Stock'
}

export function downloadCsv(filename, rows) {
  if (rows.length === 0) return
  const csv = rows
    .map(row =>
      row
        .map(value => `"${String(value ?? '').replace(/"/g, '""')}"`)
        .join(',')
    )
    .join('\r\n')
  const blob = new Blob([`\uFEFF${csv}`], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  link.remove()
  URL.revokeObjectURL(url)
}
