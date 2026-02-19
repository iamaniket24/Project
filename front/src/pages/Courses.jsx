import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import Navbar from '../components/Navbar'

export default function Courses() {
  const { isAuthenticated } = useAuth()
  const navigate = useNavigate()
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')

  const categories = ['all', 'web development', 'data science', 'design', 'business', 'programming', 'mobile']

  const allCourses = [
    {
      id: 1,
      title: 'Web Development Fundamentals',
      instructor: 'John Teacher',
      students: 1245,
      rating: 4.8,
      price: '₹4067',
      duration: '6 weeks',
      category: 'web development',
      image: '🌐',
      description: 'Learn the fundamentals of web development including HTML, CSS, and JavaScript.'
    },
    {
      id: 2,
      title: 'Advanced React Patterns',
      instructor: 'Jane Smith',
      students: 856,
      rating: 4.9,
      price: '₹4897',
      duration: '8 weeks',
      category: 'web development',
      image: '⚛️',
      description: 'Master advanced React patterns and build scalable applications.'
    },
    {
      id: 3,
      title: 'Data Science Essentials',
      instructor: 'Mike Johnson',
      students: 2156,
      rating: 4.7,
      price: '₹4482',
      duration: '10 weeks',
      category: 'data science',
      image: '📊',
      description: 'Introduction to data science with Python, pandas, and matplotlib.'
    },
    {
      id: 4,
      title: 'UI/UX Design Masterclass',
      instructor: 'Sarah Wilson',
      students: 987,
      rating: 4.9,
      price: '₹5312',
      duration: '7 weeks',
      category: 'design',
      image: '🎨',
      description: 'Learn user interface and user experience design principles.'
    },
    {
      id: 5,
      title: 'Python for Beginners',
      instructor: 'David Brown',
      students: 3421,
      rating: 4.8,
      price: '₹3237',
      duration: '5 weeks',
      category: 'programming',
      image: '🐍',
      description: 'Start your programming journey with Python from scratch.'
    },
    {
      id: 6,
      title: 'Mobile App Development',
      instructor: 'Emily Davis',
      students: 1234,
      rating: 4.7,
      price: '₹4069',
      duration: '8 weeks',
      category: 'mobile',
      image: '📱',
      description: 'Build native mobile apps for iOS and Android using React Native.'
    },
    {
      id: 7,
      title: 'Digital Marketing Strategy',
      instructor: 'Robert Lee',
      students: 1890,
      rating: 4.6,
      price: '₹3652',
      duration: '6 weeks',
      category: 'business',
      image: '📈',
      description: 'Learn effective digital marketing strategies for your business.'
    },
    {
      id: 8,
      title: 'Full Stack Development',
      instructor: 'Jennifer Martinez',
      students: 1654,
      rating: 4.9,
      price: '₹5727',
      duration: '12 weeks',
      category: 'web development',
      image: '💻',
      description: 'Master both frontend and backend development to become a full stack developer.'
    },
    {
      id: 9,
      title: 'Machine Learning Basics',
      instructor: 'Chris Anderson',
      students: 2103,
      rating: 4.8,
      price: '₹4897',
      duration: '9 weeks',
      category: 'data science',
      image: '🤖',
      description: 'Introduction to machine learning algorithms and applications.'
    },
    {
      id: 10,
      title: 'Business Analytics',
      instructor: 'Lisa Taylor',
      students: 1456,
      rating: 4.7,
      price: '₹4067',
      duration: '7 weeks',
      category: 'business',
      image: '📊',
      description: 'Use data analytics to make informed business decisions.'
    },
    {
      id: 11,
      title: 'Graphic Design Fundamentals',
      instructor: 'Tom White',
      students: 1123,
      rating: 4.8,
      price: '₹3652',
      duration: '6 weeks',
      category: 'design',
      image: '🎨',
      description: 'Learn the principles of graphic design and visual communication.'
    },
    {
      id: 12,
      title: 'Swift iOS Development',
      instructor: 'Anna Garcia',
      students: 876,
      rating: 4.7,
      price: '₹4482',
      duration: '8 weeks',
      category: 'mobile',
      image: '📱',
      description: 'Build iOS applications using Swift and Xcode.'
    },
  ]

  const filteredCourses = allCourses.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         course.instructor.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === 'all' || course.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const handleEnroll = (courseId) => {
    if (!isAuthenticated) {
      navigate('/login')
      return
    }
    // Show enrollment success message (in a real app, this would make an API call)
    alert(`Successfully enrolled in course! (Course ID: ${courseId})`)
  }

  return (
    <div className="gradient-bg">
      <Navbar />
      
      {/* Header Section */}
      <section className="course-header">
        <div className="container">
          <h1 className="display-4 fw-bold mb-3">Explore Courses</h1>
          <p className="fs-5" style={{ opacity: 0.9 }}>Discover courses that match your interests and goals</p>
        </div>
      </section>

      {/* Search and Filter Section */}
      <section className="py-4">
        <div className="container">
          <div className="card-custom p-4 mb-4">
            <div className="row g-3">
              <div className="col-md-6">
                <label className="form-label fw-600">Search Courses</label>
                <input
                  type="text"
                  placeholder="Search by course name or instructor..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="form-control form-control-custom"
                />
              </div>
              <div className="col-md-6">
                <label className="form-label fw-600">Category</label>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="form-control form-control-custom"
                >
                  {categories.map(cat => (
                    <option key={cat} value={cat}>
                      {cat.charAt(0).toUpperCase() + cat.slice(1)}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Results Count */}
          <div className="mb-4">
            <p className="text-muted">
              Showing <span className="fw-bold text-dark">{filteredCourses.length}</span> courses
              {selectedCategory !== 'all' && ` in ${selectedCategory}`}
            </p>
          </div>

          {/* Courses Grid */}
          <div className="row g-4 mb-5">
            {filteredCourses.map((course) => (
              <div key={course.id} className="col-lg-4 col-md-6">
                <div className="course-card">
                  <div className="course-image">
                    {course.image}
                  </div>
                  <div className="course-info">
                    <div className="mb-2">
                      <span className="badge-category">
                        {course.category}
                      </span>
                    </div>
                    <h5 className="course-title">{course.title}</h5>
                    <p className="course-instructor">By {course.instructor}</p>
                    <p className="text-muted small" style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{course.description}</p>
                    
                    <div className="course-stats">
                      <span>⭐ {course.rating}</span>
                      <span>👥 {course.students.toLocaleString()}</span>
                      <span>⏱️ {course.duration}</span>
                    </div>

                    <div className="course-price">{course.price}</div>

                    <button
                      onClick={() => handleEnroll(course.id)}
                      className="btn-primary-custom w-100"
                      style={{ padding: '10px 0', fontSize: '0.9rem' }}
                    >
                      {isAuthenticated ? 'Enroll Now' : 'Login to Enroll'}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredCourses.length === 0 && (
            <div className="text-center py-5">
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🔍</div>
              <h4 className="fw-bold mb-2">No courses found</h4>
              <p className="text-muted mb-4">Try adjusting your search or filter criteria</p>
              <button
                onClick={() => {
                  setSearchQuery('')
                  setSelectedCategory('all')
                }}
                className="btn-secondary-custom"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-5">
        <div className="container">
          <div className="card-custom gradient-primary-to-purple text-white text-center p-5">
            <h3 className="fw-bold mb-3">Want to Teach?</h3>
            <p className="fs-5 mb-4">
              Share your knowledge and create courses on our platform.
            </p>
            <Link
              to="/login"
              className="btn btn-light btn-lg fw-bold"
            >
              Become an Instructor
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

