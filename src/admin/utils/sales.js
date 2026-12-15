import { getOrderTotal } from '../data/adminData'

export const salesCategories = [
  'Fiction',
  'Business',
  'Finance',
  'Self Development',
  'Technology',
  'Education',
]

export function getPaidOrders(orders) {
  return orders.filter(
    order => order.paymentStatus === 'Paid' && order.status !== 'Cancelled'
  )
}

export function getOrderUnits(order) {
  return order.items.reduce((total, item) => total + item.quantity, 0)
}

export function getSalesSummary(orders) {
  const paidOrders = getPaidOrders(orders)
  return {
    revenue: paidOrders.reduce((total, order) => total + getOrderTotal(order), 0),
    orderCount: orders.filter(order => order.status !== 'Cancelled').length,
    booksSold: paidOrders.reduce((total, order) => total + getOrderUnits(order), 0),
  }
}

function dateKey(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
}

function isSameMonth(first, second) {
  return first.getFullYear() === second.getFullYear() &&
    first.getMonth() === second.getMonth()
}

export function getRevenueSeries(orders, range, currentDate = new Date()) {
  const paidOrders = getPaidOrders(orders)
  let buckets = []

  if (range === 'Week') {
    buckets = Array.from({ length: 7 }, (_, index) => {
      const date = new Date(currentDate)
      date.setDate(currentDate.getDate() - (6 - index))
      return {
        key: dateKey(date),
        label: date.toLocaleDateString('en', { weekday: 'short' }),
        date,
      }
    })
  } else if (range === 'Month') {
    buckets = Array.from({ length: 6 }, (_, index) => {
      const date = new Date(currentDate.getFullYear(), currentDate.getMonth() - (5 - index), 1)
      return {
        key: `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`,
        label: date.toLocaleDateString('en', { month: 'short' }),
        date,
      }
    })
  } else {
    buckets = Array.from({ length: 12 }, (_, index) => {
      const date = new Date(currentDate.getFullYear(), index, 1)
      return {
        key: `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`,
        label: date.toLocaleDateString('en', { month: 'short' }),
        date,
      }
    })
  }

  return buckets.map(bucket => {
    const matchingOrders = paidOrders.filter(order => {
      const orderDate = new Date(`${order.date}T12:00:00`)
      if (range === 'Week') return order.date === bucket.key
      return isSameMonth(orderDate, bucket.date)
    })

    return {
      ...bucket,
      revenue: matchingOrders.reduce((sum, order) => sum + getOrderTotal(order), 0),
      orders: matchingOrders.length,
    }
  })
}

export function getCategorySales(orders) {
  const sales = new Map(
    salesCategories.map(category => [category, { category, units: 0, revenue: 0 }])
  )

  getPaidOrders(orders).forEach(order => {
    order.items.forEach(item => {
      const category = sales.get(item.category)
      if (category) {
        category.units += item.quantity
        category.revenue += item.unitPrice * item.quantity
      }
    })
  })

  return [...sales.values()]
}

export function getBestSellingBooks(orders) {
  const books = new Map()
  getPaidOrders(orders).forEach(order => {
    order.items.forEach(item => {
      const current = books.get(item.bookId) || {
        bookId: item.bookId,
        title: item.title,
        units: 0,
        revenue: 0,
      }
      current.units += item.quantity
      current.revenue += item.unitPrice * item.quantity
      books.set(item.bookId, current)
    })
  })
  return [...books.values()].sort((first, second) => second.units - first.units)
}

export function filterOrdersByRange(orders, range, currentDate = new Date()) {
  return orders.filter(order => {
    const date = new Date(`${order.date}T12:00:00`)
    if (range === 'Week') {
      const start = new Date(currentDate)
      start.setDate(currentDate.getDate() - 6)
      start.setHours(0, 0, 0, 0)
      return date >= start && date <= currentDate
    }
    if (range === 'Month') return isSameMonth(date, currentDate)
    return date.getFullYear() === currentDate.getFullYear()
  })
}
