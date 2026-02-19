import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'

export default function Home() {
  return (
    <div className="gradient-bg">
      <Navbar />
      
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container">
          <div className="text-center">
            <h1 className="hero-title mb-4">
              Learn Without
              <span className="text-primary"> Limits</span>
            </h1>
            <p className="fs-5 text-muted mb-4 mx-auto" style={{ maxWidth: '600px' }}>
              Join thousands of students and educators in a modern learning platform designed for the future of education.
            </p>
            <div className="d-flex flex-column flex-sm-row gap-3 justify-content-center">
              <Link to="/login" className="btn-primary-custom">
                Start Learning Today
              </Link>
              <Link to="/courses" className="btn-secondary-custom">
                Explore Courses
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-5">
        <div className="container">
          <h2 className="text-center fw-bold mb-5" style={{ fontSize: '2rem' }}>
            Why Choose Our Platform?
          </h2>
          <div className="row g-4">
            <div className="col-md-4">
              <div className="card-custom p-4 text-center h-100">
                <div className="feature-icon">
                  <svg className="w-6 h-6" style={{ width: '24px', height: '24px' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>
                <h3 className="fw-bold mb-2">Comprehensive Courses</h3>
                <p className="text-muted">
                  Access a wide range of courses designed by expert instructors to help you achieve your goals.
                </p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card-custom p-4 text-center h-100">
                <div className="feature-icon">
                  <svg className="w-6 h-6" style={{ width: '24px', height: '24px' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="fw-bold mb-2">Interactive Learning</h3>
                <p className="text-muted">
                  Engage with interactive content, quizzes, and assignments that make learning fun and effective.
                </p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card-custom p-4 text-center h-100">
                <div className="feature-icon">
                  <svg className="w-6 h-6" style={{ width: '24px', height: '24px' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="fw-bold mb-2">Learn at Your Pace</h3>
                <p className="text-muted">
                  Study whenever and wherever you want with our flexible learning schedule and mobile-friendly platform.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section py-5">
        <div className="container">
          <div className="row g-4 text-center">
            <div className="col-md-3">
              <div className="stat-item">
                <div className="stat-number">10K+</div>
                <div className="stat-label">Active Students</div>
              </div>
            </div>
            <div className="col-md-3">
              <div className="stat-item">
                <div className="stat-number">500+</div>
                <div className="stat-label">Courses Available</div>
              </div>
            </div>
            <div className="col-md-3">
              <div className="stat-item">
                <div className="stat-number">200+</div>
                <div className="stat-label">Expert Instructors</div>
              </div>
            </div>
            <div className="col-md-3">
              <div className="stat-item">
                <div className="stat-number">95%</div>
                <div className="stat-label">Satisfaction Rate</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-5">
        <div className="container">
          <div className="card-custom gradient-primary-to-purple text-white text-center p-5">
            <h2 className="fw-bold mb-3">Ready to Start Your Learning Journey?</h2>
            <p className="fs-5 mb-4">
              Join our community today and unlock unlimited learning opportunities.
            </p>
            <Link to="/login" className="btn btn-light btn-lg fw-bold">
              Get Started Now
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-dark text-light py-5">
        <div className="container">
          <div className="row g-4">
            <div className="col-md-3">
              <div className="d-flex align-items-center gap-2 mb-3">
                <div className="logo-icon">E</div>
                <span className="fw-bold" style={{ fontSize: '1.25rem' }}>E-Learning</span>
              </div>
              <p className="small">
                Empowering learners worldwide with quality education and innovative learning solutions.
              </p>
            </div>
            <div className="col-md-3">
              <h5 className="fw-bold mb-3 text-white">Quick Links</h5>
              <ul className="list-unstyled small">
                <li><Link to="/" className="text-decoration-none text-light">Home</Link></li>
                <li><Link to="/courses" className="text-decoration-none text-light">Courses</Link></li>
                <li><Link to="/about" className="text-decoration-none text-light">About Us</Link></li>
              </ul>
            </div>
            <div className="col-md-3">
              <h5 className="fw-bold mb-3 text-white">Support</h5>
              <ul className="list-unstyled small">
                <li><a href="#" className="text-decoration-none text-light">Help Center</a></li>
                <li><a href="#" className="text-decoration-none text-light">Contact Us</a></li>
                <li><a href="#" className="text-decoration-none text-light">FAQs</a></li>
              </ul>
            </div>
            <div className="col-md-3">
              <h5 className="fw-bold mb-3 text-white">Connect</h5>
              <div className="d-flex gap-3">
                <a href="#" className="text-decoration-none text-light">Facebook</a>
                <a href="#" className="text-decoration-none text-light">Twitter</a>
                <a href="#" className="text-decoration-none text-light">LinkedIn</a>
              </div>
            </div>
          </div>
          <div className="border-top border-secondary-subtle mt-4 pt-4 text-center small">
            <p>&copy; 2026 E-Learning Platform. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

