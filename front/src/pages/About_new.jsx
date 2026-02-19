import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'

export default function About() {
  const values = [
    {
      icon: '🎓',
      title: 'Quality Education',
      description: 'We provide high-quality courses taught by industry experts and experienced educators.'
    },
    {
      icon: '🌍',
      title: 'Global Accessibility',
      description: 'Our platform is accessible worldwide, breaking geographical barriers to education.'
    },
    {
      icon: '💡',
      title: 'Innovation',
      description: 'We constantly innovate to provide the best learning technologies and methodologies.'
    },
    {
      icon: '🤝',
      title: 'Community',
      description: 'Join a vibrant community of learners and instructors from around the world.'
    },
    {
      icon: '⭐',
      title: 'Excellence',
      description: 'We strive for excellence in every aspect of our platform and services.'
    },
    {
      icon: '🔒',
      title: 'Trust & Security',
      description: 'Your data and privacy are our top priority with industry-leading security measures.'
    }
  ]

  return (
    <div className="gradient-bg">
      <Navbar />

      {/* Hero Section */}
      <section className="course-header">
        <div className="container">
          <div className="text-center">
            <h1 className="display-4 fw-bold mb-3">About E-Learning Platform</h1>
            <p className="fs-5" style={{ opacity: 0.9 }}>
              Empowering learners worldwide with accessible, quality education
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-5">
        <div className="container">
          <div className="row g-4 align-items-center">
            <div className="col-lg-6">
              <h2 className="fw-bold mb-4" style={{ fontSize: '2rem' }}>Our Mission</h2>
              <p className="fs-5 text-muted mb-3">
                At E-Learning Platform, we believe education should be accessible to everyone, regardless of their background or location. Our mission is to democratize quality education by providing world-class courses and resources to learners around the globe.
              </p>
              <p className="fs-5 text-muted mb-3">
                We bring together passionate instructors and curious learners to create a vibrant community where knowledge is shared, skills are developed, and futures are transformed.
              </p>
            </div>
            <div className="col-lg-6">
              <div className="card-custom p-5 text-center gradient-primary text-white">
                <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🚀</div>
                <h3 className="fw-bold mb-3">Transform Your Future</h3>
                <p>Start your learning journey today and unlock unlimited possibilities</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-5 bg-light">
        <div className="container">
          <h2 className="fw-bold text-center mb-5" style={{ fontSize: '2rem' }}>Our Values</h2>
          <div className="row g-4">
            {values.map((value, index) => (
              <div key={index} className="col-md-6 col-lg-4">
                <div className="card-custom p-4 h-100">
                  <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>{value.icon}</div>
                  <h5 className="fw-bold mb-2">{value.title}</h5>
                  <p className="text-muted">{value.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Platform Highlights */}
      <section className="py-5">
        <div className="container">
          <h2 className="fw-bold text-center mb-5" style={{ fontSize: '2rem' }}>Why Choose Us?</h2>
          <div className="row g-4">
            <div className="col-md-6 col-lg-3">
              <div className="card-custom p-4 text-center">
                <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>📚</div>
                <h5 className="fw-bold mb-2">10K+ Courses</h5>
                <p className="text-muted text-sm">Comprehensive course library covering all subjects</p>
              </div>
            </div>
            <div className="col-md-6 col-lg-3">
              <div className="card-custom p-4 text-center">
                <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>👥</div>
                <h5 className="fw-bold mb-2">10K+ Students</h5>
                <p className="text-muted text-sm">Active learners worldwide</p>
              </div>
            </div>
            <div className="col-md-6 col-lg-3">
              <div className="card-custom p-4 text-center">
                <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>👨‍🏫</div>
                <h5 className="fw-bold mb-2">Expert Instructors</h5>
                <p className="text-muted text-sm">Industry professionals teaching cutting-edge skills</p>
              </div>
            </div>
            <div className="col-md-6 col-lg-3">
              <div className="card-custom p-4 text-center">
                <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>🏆</div>
                <h5 className="fw-bold mb-2">Certificates</h5>
                <p className="text-muted text-sm">Earn certificates upon completion</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-5">
        <div className="container">
          <div className="card-custom gradient-primary-to-purple text-white text-center p-5">
            <h2 className="fw-bold mb-3">Ready to Join Us?</h2>
            <p className="fs-5 mb-4">
              Start your learning journey today and be part of our growing community.
            </p>
            <div className="d-flex gap-3 justify-content-center">
              <Link to="/login" className="btn btn-light btn-lg fw-bold">
                Get Started
              </Link>
              <Link to="/courses" className="btn btn-outline-light btn-lg fw-bold">
                Browse Courses
              </Link>
            </div>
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
              <h6 className="fw-bold mb-3 text-white">Quick Links</h6>
              <ul className="list-unstyled small">
                <li><Link to="/" className="text-decoration-none text-light">Home</Link></li>
                <li><Link to="/courses" className="text-decoration-none text-light">Courses</Link></li>
                <li><Link to="/about" className="text-decoration-none text-light">About Us</Link></li>
              </ul>
            </div>
            <div className="col-md-3">
              <h6 className="fw-bold mb-3 text-white">Support</h6>
              <ul className="list-unstyled small">
                <li><a href="#" className="text-decoration-none text-light">Help Center</a></li>
                <li><a href="#" className="text-decoration-none text-light">Contact Us</a></li>
                <li><a href="#" className="text-decoration-none text-light">FAQs</a></li>
              </ul>
            </div>
            <div className="col-md-3">
              <h6 className="fw-bold mb-3 text-white">Connect</h6>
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