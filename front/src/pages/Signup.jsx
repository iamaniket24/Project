import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import Navbar from '../components/Navbar'
import { authAPI } from '../services/api'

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
  const [success, setSuccess] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSignup = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess(false)

    // Debug logging
    console.log('Form data:', {
      name: formData.name,
      email: formData.email,
      password: formData.password,
      confirmPassword: formData.confirmPassword,
      match: formData.password === formData.confirmPassword
    })

    if (!formData.name.trim()) return setError('Name is required')
    if (!formData.email.trim()) return setError('Email is required')
    if (!formData.password) return setError('Password is required')
    if (!formData.confirmPassword) return setError('Please confirm your password')
    if (formData.password.length < 6) {
      return setError('Password must be at least 6 characters')
    }
    if (formData.password !== formData.confirmPassword) {
      console.error('Password mismatch:', {
        password: JSON.stringify(formData.password),
        confirmPassword: JSON.stringify(formData.confirmPassword)
      })
      return setError('Passwords do not match')
    }

    try {
      const [firstName, ...lastNameParts] = formData.name.trim().split(' ')
      const lastName = lastNameParts.join(' ') || firstName

      const response = await authAPI.signup({
        firstName: firstName,
        lastName: lastName,
        email: formData.email.trim(),
        password: formData.password,
        confirmPassword: formData.confirmPassword,
        role: formData.role
      })

      console.log('Signup response:', response.data)
      
      if (!response.data) {
        return setError('Signup failed - no response from server')
      }
      
      // Show success message
      setSuccess(true)
      setError('')
      
      // Redirect to login after 2 seconds to show success
      setTimeout(() => {
        navigate('/login')
      }, 2000)
      
    } catch (err) {
      console.error('Signup error:', err)
      setError(err.response?.data?.message || err.message || 'Signup failed')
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

          {success && (
            <div className="alert alert-success" role="alert">
              ✓ Account created successfully! Redirecting to login page...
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
                className={`form-control form-control-custom ${
                  formData.confirmPassword && formData.password !== formData.confirmPassword
                    ? 'is-invalid'
                    : ''
                }`}
                placeholder="Confirm your password"
                value={formData.confirmPassword}
                onChange={handleChange}
              />
              {formData.confirmPassword && formData.password !== formData.confirmPassword && (
                <small className="text-danger d-block mt-1">Passwords do not match</small>
              )}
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
