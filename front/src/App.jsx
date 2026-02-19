import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import Home from './pages/Home'
import AdminDashboard from './pages/AdminDashboard'
import TeacherDashboard from './pages/TeacherDashboard'
import StudentDashboard from './pages/StudentDashboard'
import Login from './pages/Login'
import Signup from './pages/Signup'
import About from './pages/About'
import Courses from './pages/Courses'
import CourseDetail from './pages/CourseDetail'
import Certificate from './pages/Certificate'
import { useAuth } from './context/AuthContext'

function ProtectedRoute({ children, allowedRoles }) {
  const { user, isAuthenticated, isLoading } = useAuth()
  
  // Wait for auth to load before making decision
  if (isLoading) {
    return <div className="d-flex justify-content-center align-items-center" style={{ height: '100vh' }}>Loading...</div>
  }
  
  console.log('ProtectedRoute check:', { user, isAuthenticated, allowedRoles })
  
  if (!isAuthenticated) {
    console.log('Not authenticated, redirecting to login')
    return <Navigate to="/login" replace />
  }
  
  if (allowedRoles && user) {
    // Normalize role to lowercase for comparison
    const userRole = user.role.toLowerCase()
    const isAllowed = allowedRoles.some(role => role.toLowerCase() === userRole)
    
    if (!isAllowed) {
      console.log('User role not allowed:', { userRole, allowedRoles })
      return <Navigate to="/" replace />
    }
  }
  
  console.log('Route allowed, rendering children')
  return children
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/about" element={<About />} />
      <Route path="/courses" element={<Courses />} />
      <Route
        path="/course/:courseId"
        element={
          <ProtectedRoute allowedRoles={['student']}>
            <CourseDetail />
          </ProtectedRoute>
        }
      />
      <Route
        path="/certificate/:courseId"
        element={
          <ProtectedRoute allowedRoles={['student']}>
            <Certificate />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/dashboard"
        element={
          <ProtectedRoute allowedRoles={['admin']}>
            <AdminDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/teacher/dashboard"
        element={
          <ProtectedRoute allowedRoles={['teacher']}>
            <TeacherDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/student/dashboard"
        element={
          <ProtectedRoute allowedRoles={['student']}>
            <StudentDashboard />
          </ProtectedRoute>
        }
      />
    </Routes>
  )
}

function App() {
  return (
    <Router>
      <AppRoutes />
    </Router>
  )
}

export default App

