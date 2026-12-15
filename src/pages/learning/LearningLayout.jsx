import { Outlet } from 'react-router-dom'
import LearningFooter from '../../components/learning/LearningFooter'
import LearningNavigation from '../../components/learning/LearningNavigation'
import './LearningCentre.css'
import './LearningContent.css'

function LearningLayout() {
  return (
    <div className="learning-app">
      <LearningNavigation />
      <Outlet />
      <LearningFooter />
    </div>
  )
}

export default LearningLayout
