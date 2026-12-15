import { NavLink } from 'react-router-dom'

const learningLinks = [
  { to: '/learning', label: 'Overview', end: true },
  { to: '/learning/articles', label: 'Articles' },
  { to: '/learning/courses', label: 'Mini Courses' },
  { to: '/learning/resources', label: 'Study Resources' },
  { to: '/learning/reviews', label: 'Book Reviews' },
  { to: '/learning/community', label: 'Reading Community' },
]

function LearningNavigation() {
  return (
    <nav className="learning-navigation" aria-label="Learning Centre">
      <div className="learning-navigation-inner">
        {learningLinks.map(link => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.end}
            className={({ isActive }) => (isActive ? 'active' : '')}
          >
            {link.label}
          </NavLink>
        ))}
      </div>
    </nav>
  )
}

export default LearningNavigation
