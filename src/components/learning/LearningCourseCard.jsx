import { Link } from 'react-router-dom'

function LearningCourseCard({ course }) {
  const lessonCount = course.modules.reduce(
    (total, module) => total + module.lessons.length,
    0
  )

  return (
    <article className="learning-card course-card">
      <img
        className="learning-card-image"
        src={course.image}
        alt={`${course.title} course cover`}
      />
      <div className="learning-card-body">
        <div className="learning-card-meta">
          <span className="learning-tag">{course.level}</span>
          <span>{course.duration}</span>
        </div>
        <h3>{course.title}</h3>
        <p>{course.description}</p>
        <div className="course-card-footer">
          <span>{lessonCount} short lessons</span>
          <Link className="learning-button learning-button-small" to={`/learning/courses/${course.id}`}>
            Start course
          </Link>
        </div>
      </div>
    </article>
  )
}

export default LearningCourseCard
