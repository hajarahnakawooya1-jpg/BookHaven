import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useAdminStore } from '../../admin/AdminStore'

function CoursePage() {
  const { courseId } = useParams()
  const { learningContent } = useAdminStore()
  const learningCourses = learningContent.filter(
    item => item.contentType === 'course' && item.status === 'Published'
  )
  const course = learningCourses.find(item => item.id === courseId)
  const [currentLessonIndex, setCurrentLessonIndex] = useState(0)
  const [completedLessons, setCompletedLessons] = useState([])

  if (!course) {
    return (
      <main className="learning-main learning-empty-state">
        <h1>Course not found</h1>
        <p>This course is not available in the sample course catalogue.</p>
        <Link className="learning-button" to="/learning/courses">Back to courses</Link>
      </main>
    )
  }

  const lessons = course.modules.flatMap((module, moduleIndex) =>
    module.lessons.map((lesson, lessonIndex) => ({
      ...lesson,
      moduleTitle: module.title,
      moduleIndex,
      lessonIndex,
    }))
  )
  const currentLesson = lessons[currentLessonIndex]
  const progress = Math.round((completedLessons.length / lessons.length) * 100)

  function markCurrentLessonComplete() {
    setCompletedLessons(current =>
      current.includes(currentLessonIndex)
        ? current
        : [...current, currentLessonIndex]
    )
  }

  function goToNextLesson() {
    markCurrentLessonComplete()
    setCurrentLessonIndex(index => Math.min(index + 1, lessons.length - 1))
  }

  function goToPreviousLesson() {
    setCurrentLessonIndex(index => Math.max(index - 1, 0))
  }

  return (
    <main className="learning-main">
      <div className="learning-course-detail">
        <div className="course-detail-main">
          <Link className="learning-back-link" to="/learning/courses">
            ← All mini courses
          </Link>
          <header className="course-detail-header">
            <img src={course.image} alt={`${course.title} course`} />
            <div>
              <span className="learning-tag">{course.level} · {course.duration}</span>
              <h1>{course.title}</h1>
              <p>{course.description}</p>
            </div>
          </header>

          <section className="course-overview">
            <h2>What you will explore</h2>
            <ul>
              {course.objectives.map(objective => <li key={objective}>{objective}</li>)}
            </ul>
          </section>

          <section className="course-lesson-panel" aria-live="polite">
            <div className="course-lesson-meta">
              <span>{currentLesson.moduleTitle}</span>
              <span>Lesson {currentLessonIndex + 1} of {lessons.length}</span>
            </div>
            <h2>{currentLesson.title}</h2>
            {currentLesson.content.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
            <div className="course-lesson-actions">
              <button
                className="learning-button learning-button-light"
                type="button"
                onClick={goToPreviousLesson}
                disabled={currentLessonIndex === 0}
              >
                Previous lesson
              </button>
              <button
                className="learning-button"
                type="button"
                onClick={markCurrentLessonComplete}
                disabled={completedLessons.includes(currentLessonIndex)}
              >
                {completedLessons.includes(currentLessonIndex)
                  ? 'Lesson completed'
                  : 'Mark lesson complete'}
              </button>
              <button
                className="learning-button learning-button-gold"
                type="button"
                onClick={goToNextLesson}
                disabled={currentLessonIndex === lessons.length - 1}
              >
                Next lesson
              </button>
            </div>
          </section>

          <p className="course-disclaimer">
            This sample course does not provide an accredited certificate.
          </p>
        </div>

        <aside className="course-syllabus">
          <div className="course-progress-heading">
            <h2>Your progress</h2>
            <strong>{progress}%</strong>
          </div>
          <div
            className="challenge-progress-track"
            role="progressbar"
            aria-label="Course completion"
            aria-valuemin="0"
            aria-valuemax={lessons.length}
            aria-valuenow={completedLessons.length}
          >
            <span style={{ width: `${progress}%` }} />
          </div>
          <p className="course-lesson-count">
            {completedLessons.length} of {lessons.length} lessons completed
          </p>
          <h2>Course syllabus</h2>
          {course.modules.map((module, moduleIndex) => (
            <section className="syllabus-module" key={module.title}>
              <h3>{moduleIndex + 1}. {module.title}</h3>
              {module.lessons.map(lesson => {
                const lessonIndex = lessons.findIndex(
                  item => item.title === lesson.title
                )
                return (
                  <button
                    className={currentLessonIndex === lessonIndex ? 'selected' : ''}
                    key={lesson.title}
                    type="button"
                    onClick={() => setCurrentLessonIndex(lessonIndex)}
                  >
                    <span aria-hidden="true">
                      {completedLessons.includes(lessonIndex) ? '✓' : '○'}
                    </span>
                    {lesson.title}
                  </button>
                )
              })}
            </section>
          ))}
        </aside>
      </div>
    </main>
  )
}

export default CoursePage
