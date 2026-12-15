import LearningCourseCard from '../../components/learning/LearningCourseCard'
import { useAdminStore } from '../../admin/AdminStore'

function CoursesPage() {
  const { learningContent } = useAdminStore()
  const learningCourses = learningContent.filter(
    item => item.contentType === 'course' && item.status === 'Published'
  )
  return (
    <main className="learning-main">
      <section className="learning-page-heading">
        <p className="learning-eyebrow">LEARN AT YOUR OWN PACE</p>
        <h1>Mini Courses</h1>
        <p>
          Short, practical introductions to skills you can explore one lesson
          at a time.
        </p>
      </section>
      <section className="learning-section">
        <div className="learning-card-grid">
          {learningCourses.map(course => (
            <LearningCourseCard course={course} key={course.id} />
          ))}
        </div>
        <p className="course-disclaimer">
          These sample courses do not provide accredited certificates.
        </p>
      </section>
    </main>
  )
}

export default CoursesPage
