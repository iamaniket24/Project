import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, isAuthenticated, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const getDashboardPath = () => {
    if (!user) return '/login'
    const role = user.role.toLowerCase()
    switch (role) {
      case 'admin':
        return '/admin/dashboard'
      case 'teacher':
        return '/teacher/dashboard'
      case 'student':
        return '/student/dashboard'
      default:
        return '/login'
    }
  }

  return (
    <nav className="navbar navbar-light navbar-custom" style={{backgroundColor: 'white', padding: '1rem 0', boxShadow: '0 2px 4px rgba(0,0,0,0.1)'}}>
      <div className="container-fluid px-4">
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%'}}>
          {/* Logo */}
          <Link to="/" style={{textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem'}}>
            <div style={{width: '40px', height: '40px', background: 'linear-gradient(135deg, #0d6efd 0%, #0b5ed7 100%)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 'bold', fontSize: '1.25rem'}}>E</div>
            <span style={{fontSize: '1.5rem', fontWeight: '700', color: '#212529'}}>E-Learning</span>
          </Link>

          {/* Navigation Links */}
          <div style={{display: 'flex', gap: '2rem', alignItems: 'center', flex: 1, marginLeft: '3rem'}}>
            <Link to="/" style={{color: '#495057', textDecoration: 'none', fontSize: '1rem', fontWeight: '500'}}>Home</Link>
            <Link to="/courses" style={{color: '#495057', textDecoration: 'none', fontSize: '1rem', fontWeight: '500'}}>Courses</Link>
            <Link to="/about" style={{color: '#495057', textDecoration: 'none', fontSize: '1rem', fontWeight: '500'}}>About</Link>
          </div>

          {/* Auth Buttons */}
          <div style={{display: 'flex', gap: '1rem', alignItems: 'center'}}>
            {isAuthenticated ? (
              <>
                <span style={{color: '#6c757d', fontSize: '0.9rem'}}>
                  Welcome, <span style={{fontWeight: '600'}}>{user.firstName} {user.lastName}</span>
                </span>
                <Link
                  to={getDashboardPath()}
                  style={{padding: '0.5rem 1rem', border: '1px solid #0d6efd', color: '#0d6efd', textDecoration: 'none', borderRadius: '4px', fontSize: '0.875rem'}}
                >
                  Dashboard
                </Link>
                <button
                  onClick={handleLogout}
                  style={{padding: '0.5rem 1rem', backgroundColor: '#e9ecef', border: 'none', color: '#212529', borderRadius: '4px', fontSize: '0.875rem', cursor: 'pointer'}}
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link 
                  to="/login" 
                  style={{padding: '0.5rem 1rem', border: '1px solid #0d6efd', color: '#0d6efd', textDecoration: 'none', borderRadius: '4px', fontSize: '0.875rem'}}
                >
                  Login
                </Link>
                <Link 
                  to="/signup" 
                  style={{padding: '0.5rem 1rem', background: 'linear-gradient(135deg, #0d6efd 0%, #0b5ed7 100%)', color: 'white', textDecoration: 'none', borderRadius: '4px', fontSize: '0.875rem'}}
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}

