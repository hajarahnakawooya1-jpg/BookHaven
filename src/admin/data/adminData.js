import books from '../../data/books'
import learningArticles from '../../data/learningArticles'
import learningCourses from '../../data/learningCourses'
import studyResources from '../../data/studyResources'
import bookReviews from '../../data/bookReviews'

export const initialBooks = books

export const sampleCustomers = [
  {
    id: 'CUS-001',
    name: 'Sarah Nakato',
    email: 'sarah.nakato@example.test',
    phone: '+256 700 100 201',
    registeredAt: '2026-03-12',
  },
  {
    id: 'CUS-002',
    name: 'Daniel Okello',
    email: 'daniel.okello@example.test',
    phone: '+256 700 100 202',
    registeredAt: '2026-04-08',
  },
  {
    id: 'CUS-003',
    name: 'Amina Namusoke',
    email: 'amina.namusoke@example.test',
    phone: '+256 700 100 203',
    registeredAt: '2026-06-22',
  },
  {
    id: 'CUS-004',
    name: 'Peter Mugisha',
    email: 'peter.mugisha@example.test',
    phone: '+256 700 100 204',
    registeredAt: '2026-08-03',
  },
  {
    id: 'CUS-005',
    name: 'Grace Atim',
    email: 'grace.atim@example.test',
    phone: '+256 700 100 205',
    registeredAt: '2026-09-17',
  },
]

export const sampleOrders = [
  {
    id: 'BH-2026-1208',
    customerId: 'CUS-001',
    date: '2026-12-12',
    items: [{ bookId: 1, title: 'Atomic Habits', category: 'Self Development', unitPrice: 45000, quantity: 1 }],
    paymentStatus: 'Paid',
    status: 'Delivered',
  },
  {
    id: 'BH-2026-1207',
    customerId: 'CUS-002',
    date: '2026-12-11',
    items: [
      { bookId: 3, title: 'The Psychology of Money', category: 'Finance', unitPrice: 40000, quantity: 1 },
      { bookId: 2, title: 'Rich Dad Poor Dad', category: 'Business', unitPrice: 35000, quantity: 1 },
    ],
    paymentStatus: 'Paid',
    status: 'Shipped',
  },
  {
    id: 'BH-2026-1206',
    customerId: 'CUS-003',
    date: '2026-12-09',
    items: [{ bookId: 6, title: 'Learning How to Learn', category: 'Education', unitPrice: 32000, quantity: 2 }],
    paymentStatus: 'Pending',
    status: 'Processing',
  },
  {
    id: 'BH-2026-1205',
    customerId: 'CUS-004',
    date: '2026-12-06',
    items: [
      { bookId: 4, title: 'The Alchemist', category: 'Fiction', unitPrice: 30000, quantity: 1 },
      { bookId: 1, title: 'Atomic Habits', category: 'Self Development', unitPrice: 45000, quantity: 1 },
    ],
    paymentStatus: 'Paid',
    status: 'Delivered',
  },
  {
    id: 'BH-2026-1204',
    customerId: 'CUS-005',
    date: '2026-11-25',
    items: [{ bookId: 5, title: 'The Digital Skills Handbook', category: 'Technology', unitPrice: 38000, quantity: 1 }],
    paymentStatus: 'Paid',
    status: 'Processing',
  },
  {
    id: 'BH-2026-1203',
    customerId: 'CUS-001',
    date: '2026-11-18',
    items: [{ bookId: 2, title: 'Rich Dad Poor Dad', category: 'Business', unitPrice: 35000, quantity: 2 }],
    paymentStatus: 'Paid',
    status: 'Shipped',
  },
  {
    id: 'BH-2026-1202',
    customerId: 'CUS-002',
    date: '2026-10-12',
    items: [{ bookId: 3, title: 'The Psychology of Money', category: 'Finance', unitPrice: 40000, quantity: 1 }],
    paymentStatus: 'Failed',
    status: 'Cancelled',
  },
  {
    id: 'BH-2026-1201',
    customerId: 'CUS-003',
    date: '2026-09-04',
    items: [{ bookId: 4, title: 'The Alchemist', category: 'Fiction', unitPrice: 30000, quantity: 2 }],
    paymentStatus: 'Paid',
    status: 'Delivered',
  },
]

export const initialLearningContent = [
  ...learningArticles.map(item => ({
    ...item,
    contentType: 'article',
    description: item.introduction,
    status: 'Published',
  })),
  ...learningCourses.map(item => ({
    ...item,
    contentType: 'course',
    status: 'Published',
  })),
  ...studyResources.map(item => ({
    ...item,
    contentType: 'resource',
    status: 'Published',
  })),
  ...bookReviews.map(item => {
    const book = books.find(candidate => candidate.id === item.bookId)
    return {
      ...item,
      id: `book-review-${item.bookId}`,
      contentType: 'review',
      title: book ? book.title : 'Book review',
      description: item.summary,
      status: 'Published',
    }
  }),
  {
    id: 'monthly-reading-challenge',
    contentType: 'challenge',
    title: 'Your Reading Journey',
    description: 'Set a personal goal for this month and celebrate every book you finish.',
    status: 'Published',
  },
]

export const sampleCustomerReviews = [
  {
    id: 'REV-001',
    customerName: 'Sarah N.',
    bookTitle: 'Atomic Habits',
    rating: 5,
    text: 'An approachable read with ideas I could start trying straight away.',
    date: '2026-12-04',
    status: 'Pending',
  },
  {
    id: 'REV-002',
    customerName: 'Daniel O.',
    bookTitle: 'The Psychology of Money',
    rating: 4,
    text: 'Clear stories that made me think about how I make financial decisions.',
    date: '2026-11-28',
    status: 'Approved',
  },
  {
    id: 'REV-003',
    customerName: 'Amina N.',
    bookTitle: 'The Alchemist',
    rating: 5,
    text: 'A thoughtful story that gave our reading group plenty to discuss.',
    date: '2026-11-20',
    status: 'Pending',
  },
  {
    id: 'REV-004',
    customerName: 'Peter M.',
    bookTitle: 'Rich Dad Poor Dad',
    rating: 3,
    text: 'A useful conversation starter about money, though I wanted more local examples.',
    date: '2026-10-16',
    status: 'Rejected',
  },
]

export const initialSettings = {
  storeName: 'BookHaven',
  description: 'A bookstore and learning space for curious minds.',
  contactEmail: 'hello@bookhaven.example',
  contactPhone: '+256 700 000 000',
  currency: 'UGX',
  lowStockThreshold: 5,
  adminName: 'BookHaven Admin',
  adminEmail: 'admin@bookhaven.example',
  emailNotifications: true,
  lowStockNotifications: true,
  orderNotifications: true,
}

export const initialCategories = [
  'Fiction',
  'Business',
  'Finance',
  'Self Development',
  'Technology',
  'Education',
]

export const dateRanges = ['Week', 'Month', 'Year']

export function getOrderTotal(order) {
  return order.items.reduce(
    (total, item) => total + item.unitPrice * item.quantity,
    0
  )
}
