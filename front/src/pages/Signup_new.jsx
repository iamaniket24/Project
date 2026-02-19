import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import Navbar from '../components/Navbar'

export default function Signup() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'student'
  })
  const [error, setError] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSignup = async (e) => {
    e.preventDefault()
    setError('')

    if (!formData.name.trim()) return setError('Name is required')
    if (!formData.email.trim()) return setError('Email is required')
    if (!formData.password) return setError('Password is required')
    if (formData.password !== formData.confirmPassword) {
      return setError('Passwords do not match')
    }
    if (formData.password.length < 6) {
      return setError('Password must be at least 6 characters')
    }

    try {
      const response = await fetch('http://localhost:8080/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          password: formData.password.trim(),
          role: formData.role
        })
      })

      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.message || 'Signup failed')
      }

      const user = await response.json()
      login(user)

      switch (user.role) {
        case 'admin': navigate('/admin/dashboard'); break
        case 'teacher': navigate('/teacher/dashboard'); break
        case 'student': navigate('/student/dashboard'); break
        default: navigate('/'); break
      }
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div className="gradient-bg">
      <Navbar />
      <div className="auth-container">
        <div className="auth-card p-5">
          <div className="text-center mb-5">
            <h1 className="fw-bold mb-2">Create Account</h1>
            <p className="text-muted">Join thousands of learners worldwide</p>
          </div>

          {error && (
            <div className="alert-error" role="alert">
              {error}
            </div>
          )}

          <form onSubmit={handleSignup}>
            <div className="form-group mb-3">
              <label className="form-label fw-600">Full Name</label>
              <input
                type="text"
                name="name"
                className="form-control form-control-custom"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleChange}
              />
            </div>

            <div className="form-group mb-3">
              <label className="form-label fw-600">Email Address</label>
              <input
                type="email"
                name="email"
                className="form-control form-control-custom"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
              />
            </div>

            <div className="form-group mb-3">
              <label className="form-label fw-600">Select Role</label>
              <select
                name="role"
                className="form-control form-control-custom"
                value={formData.role}
                onChange={handleChange}
              >
                <option value="student">Student</option>
                <option value="teacher">Teacher</option>
                <option value="admin">Admin</option>
              </select>
            </div>

            <div className="form-group mb-3">
              <label className="form-label fw-600">Password</label>
              <input
                type="password"
                name="password"
                className="form-control form-control-custom"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
              />
            </div>

            <div className="form-group mb-4">
              <label className="form-label fw-600">Confirm Password</label>
              <input
                type="password"
                name="confirmPassword"
                className="form-control form-control-custom"
                placeholder="Confirm your password"
                value={formData.confirmPassword}
                onChange={handleChange}
              />
            </div>

            <button type="submit" className="btn-primary-custom w-100 mb-3">
              Sign Up
            </button>
          </form>

          <div className="text-center">
            <p className="text-muted mb-0">
              Already have an account?{' '}
              <Link to="/login" className="text-primary fw-bold text-decoration-none">
                Sign In
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}