import { lazy } from 'react'
import { Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { Home } from './pages/Home'

const page = <K extends string>(load: () => Promise<Record<K, React.ComponentType>>, name: K) =>
  lazy(() => load().then((m) => ({ default: m[name] })))

const Courses = page(() => import('./pages/Courses'), 'Courses')
const CourseDetails = page(() => import('./pages/CourseDetails'), 'CourseDetails')
const Lesson = page(() => import('./pages/Lesson'), 'Lesson')
const Quiz = page(() => import('./pages/Quiz'), 'Quiz')
const Path = page(() => import('./pages/Path'), 'Path')
const Dashboard = page(() => import('./pages/Dashboard'), 'Dashboard')
const Quizzes = page(() => import('./pages/Quizzes'), 'Quizzes')
const Assistant = page(() => import('./pages/Assistant'), 'Assistant')
const About = page(() => import('./pages/About'), 'About')
const SignIn = page(() => import('./pages/SignIn'), 'SignIn')
const GetStarted = page(() => import('./pages/GetStarted'), 'GetStarted')
const Preferences = page(() => import('./pages/Preferences'), 'Preferences')
const NotFound = page(() => import('./pages/NotFound'), 'NotFound')

export function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="courses" element={<Courses />} />
        <Route path="courses/:courseId" element={<CourseDetails />} />
        <Route path="courses/:courseId/lessons/:lessonId" element={<Lesson />} />
        <Route path="courses/:courseId/quiz" element={<Quiz />} />
        <Route path="paths/:pathId" element={<Path />} />
        <Route path="learning" element={<Dashboard />} />
        <Route path="learning/quizzes" element={<Quizzes />} />
        <Route path="learning/assistant" element={<Assistant />} />
        <Route path="about" element={<About />} />
        <Route path="sign-in" element={<SignIn />} />
        <Route path="start" element={<GetStarted />} />
        <Route path="preferences" element={<Preferences />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
