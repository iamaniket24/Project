import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import Navbar from '../components/Navbar'
import { authAPI } from '../services/api'

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleLogin = async (e) => {
    e.preventDefault()
    setError('')

    if (!email.trim()) return setError('Email is required')
    if (!password) return setError('Password is required')

    try {
      const response = await authAPI.login({
        email: email.trim(),
        password
      })

      console.log('Login response:', response.data)
      
      // Extract user from the LoginResponseDTO
      const loginData = response.data
      const user = loginData.user
      const token = loginData.token
      
      if (!user) {
        return setError('Invalid login response from server')
      }
      
      // Store token if needed
      if (token) {
        localStorage.setItem('authToken', token)
      }
      
      login(user)

      // Normalize role to lowercase for navigation
      const role = user.role.toLowerCase()
      switch (role) {
        case 'admin': navigate('/admin/dashboard'); break
        case 'teacher': navigate('/teacher/dashboard'); break
        case 'student': navigate('/student/dashboard'); break
        default: navigate('/'); break
      }
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Invalid email or password')
    }
  }

  return (
    <div className="gradient-bg">
      <Navbar />
      <div className="auth-container">
        <div className="auth-card p-5">
          <div className="text-center mb-5">
            <h1 className="fw-bold mb-2">Welcome Back</h1>
            <p className="text-muted">Login to your E-Learning account</p>
          </div>

          {error && (
            <div className="alert-error" role="alert">
              {error}
            </div>
          )}

          <form onSubmit={handleLogin}>
            <div className="form-group mb-3">
              <label className="form-label fw-600">Email Address</label>
              <input
                type="email"
                className="form-control form-control-custom"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="form-group mb-4">
              <label className="form-label fw-600">Password</label>
              <input
                type="password"
                className="form-control form-control-custom"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <button type="submit" className="btn-primary-custom w-100 mb-3">
              Sign In
            </button>
          </form>

          <div className="text-center">
            <p className="text-muted mb-0">
              Don't have an account?{' '}
              <Link to="/signup" className="text-primary fw-bold text-decoration-none">
                Sign Up
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
