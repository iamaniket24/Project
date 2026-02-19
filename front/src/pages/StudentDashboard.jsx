import { useAuth } from '../context/AuthContext'
import Navbar from '../components/Navbar'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function StudentDashboard() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('my-courses')
  const [searchQuery, setSearchQuery] = useState('')
  const [showVideoModal, setShowVideoModal] = useState(false)
  const [currentVideoUrl, setCurrentVideoUrl] = useState('')

  const handleContinueLearning = (courseId, courseTitle) => {
    // Show video modal instead of navigating
    setCurrentVideoUrl('https://www.youtube.com/embed/UrsmFxEIp5k')
    setShowVideoModal(true)
  }

  const handleViewCertificate = (courseId, courseTitle) => {
    // Navigate to certificate page
    navigate(`/certificate/${courseId}`)
  }

  const handleEnroll = (courseId, courseTitle) => {
    const confirmed = window.confirm(`Would you like to enroll in "${courseTitle}"?\n\nIn a real application, this would complete the enrollment process.`)
    if (confirmed) {
      alert(`Successfully enrolled in "${courseTitle}"!\n\nCourse ID: ${courseId}\n\nYou can now access this course from "My Courses" tab.`)
    }
  }

  const handleSubmitAssignment = (assignmentId, assignmentTitle) => {
    const confirmed = window.confirm(`Are you sure you want to submit "${assignmentTitle}"?\n\nIn a real application, this would allow you to upload your submission.`)
    if (confirmed) {
      alert(`Assignment "${assignmentTitle}" submitted successfully!\n\nAssignment ID: ${assignmentId}\n\nYour submission is now pending review by your instructor.`)
    }
  }

  const handleViewFeedback = (assignmentId, assignmentTitle, score) => {
    alert(`View Feedback functionality:\n\nAssignment: "${assignmentTitle}"\nScore: ${score}%\n\nIn a real application, this would display detailed feedback and comments from your instructor.`)
  }

  const stats = [
    { label: 'Enrolled Courses', value: '8', icon: '📚', color: 'bg-blue-500' },
    { label: 'Completed', value: '3', icon: '✅', color: 'bg-green-500' },
    { label: 'In Progress', value: '5', icon: '🔄', color: 'bg-purple-500' },
    { label: 'Certificates', value: '2', icon: '🏆', color: 'bg-orange-500' },
  ]

  const enrolledCourses = [
    {
      id: 1,
      title: 'Web Development Fundamentals',
      instructor: 'John Teacher',
      progress: 75,
      lessons: '18/24',
      image: '🌐',
      nextLesson: 'React Hooks'
    },
    {
      id: 2,
      title: 'Data Science Essentials',
      instructor: 'Jane Smith',
      progress: 45,
      lessons: '9/20',
      image: '📊',
      nextLesson: 'Data Visualization'
    },
    {
      id: 3,
      title: 'UI/UX Design Masterclass',
      instructor: 'Mike Johnson',
      progress: 30,
      lessons: '6/22',
      image: '🎨',
      nextLesson: 'Design Principles'
    },
    {
      id: 4,
      title: 'Python for Beginners',
      instructor: 'Sarah Wilson',
      progress: 100,
      lessons: '20/20',
      image: '🐍',
      nextLesson: 'Course Completed! 🎉'
    },
  ]

  const availableCourses = [
    {
      id: 5,
      title: 'Mobile App Development',
      instructor: 'David Brown',
      students: 1234,
      rating: 4.7,
      price: '₹4067',
      image: '📱',
      duration: '6 weeks'
    },
    {
      id: 6,
      title: 'Machine Learning Basics',
      instructor: 'Emily Davis',
      students: 2156,
      rating: 4.9,
      price: '$59',
      image: '🤖',
      duration: '8 weeks'
    },
    {
      id: 7,
      title: 'Cloud Computing',
      instructor: 'Robert Lee',
      students: 987,
      rating: 4.6,
      price: '₹4482',
      image: '☁️',
      duration: '5 weeks'
    },
  ]

  const assignments = [
    { id: 1, title: 'JavaScript Basics Quiz', course: 'Web Development', status: 'Submitted', score: 92, due: '2024-01-15' },
    { id: 2, title: 'React Component Project', course: 'Web Development', status: 'Pending', score: null, due: '2024-01-20' },
    { id: 3, title: 'Data Analysis Assignment', course: 'Data Science', status: 'Graded', score: 88, due: '2024-01-18' },
  ]

  const demoLectures = [
    {
      id: 'demo1',
      title: 'React Tutorial for Beginners',
      instructor: 'CodeWithHarry',
      videoUrl: 'https://www.youtube.com/embed/UrsmFxEIp5k',
      pdfUrl: 'https://drive.google.com/file/d/1example/view?usp=sharing', // Placeholder PDF
      description: 'Learn React from scratch with this comprehensive tutorial.'
    },
    {
      id: 'demo2',
      title: 'Python Full Course',
      instructor: 'Apna College',
      videoUrl: 'https://www.youtube.com/embed/UrsmFxEIp5k',
      pdfUrl: 'https://drive.google.com/file/d/1example2/view?usp=sharing', // Placeholder PDF
      description: 'Complete Python programming course for beginners.'
    },
    {
      id: 'demo3',
      title: 'JavaScript Fundamentals',
      instructor: 'freeCodeCamp',
      videoUrl: 'https://www.youtube.com/embed/UrsmFxEIp5k',
      pdfUrl: 'https://drive.google.com/file/d/1example3/view?usp=sharing', // Placeholder PDF
      description: 'Master JavaScript basics with practical examples.'
    },
    {
      id: 'demo4',
      title: 'Data Structures & Algorithms',
      instructor: 'Abdul Bari',
      videoUrl: 'https://www.youtube.com/embed/UrsmFxEIp5k',
      pdfUrl: 'https://drive.google.com/file/d/1example4/view?usp=sharing', // Placeholder PDF
      description: 'Master DSA concepts with clear explanations and examples.'
    },
    {
      id: 'demo5',
      title: 'Machine Learning Basics',
      instructor: 'Krish Naik',
      videoUrl: 'https://www.youtube.com/embed/UrsmFxEIp5k',
      pdfUrl: 'https://drive.google.com/file/d/1example5/view?usp=sharing', // Placeholder PDF
      description: 'Introduction to machine learning algorithms and applications.'
    },
    {
      id: 'demo6',
      title: 'Web Development Complete Course',
      instructor: 'Thapa Technical',
      videoUrl: 'https://www.youtube.com/embed/UrsmFxEIp5k',
      pdfUrl: 'https://drive.google.com/file/d/1example6/view?usp=sharing', // Placeholder PDF
      description: 'Complete web development journey from HTML to advanced frameworks.'
    },
    {
      id: 'demo7',
      title: 'Database Design & SQL',
      instructor: 'Telusko',
      videoUrl: 'https://www.youtube.com/embed/UrsmFxEIp5k',
      pdfUrl: 'https://drive.google.com/file/d/1example7/view?usp=sharing', // Placeholder PDF
      description: 'Learn database design, SQL queries, and database management.'
    },
    {
      id: 'demo8',
      title: 'Cyber Security Fundamentals',
      instructor: 'NetworkChuck',
      videoUrl: 'https://www.youtube.com/embed/UrsmFxEIp5k',
      pdfUrl: 'https://drive.google.com/file/d/1example8/view?usp=sharing', // Placeholder PDF
      description: 'Understanding cybersecurity concepts and best practices.'
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Student Dashboard</h1>
          <p className="text-gray-600 mt-2">Welcome back, {user?.name || 'Student'}! Ready to learn?</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div key={index} className="card">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm mb-1">{stat.label}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                </div>
                <div className={`${stat.color} w-12 h-12 rounded-lg flex items-center justify-center text-2xl`}>
                  {stat.icon}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="mb-6">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              {['my-courses', 'browse', 'assignments'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`py-4 px-1 border-b-2 font-medium text-sm ${
                    activeTab === tab
                      ? 'border-primary-500 text-primary-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  {tab === 'my-courses' ? 'My Courses' : tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Tab Content */}
        {activeTab === 'my-courses' && (
          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-6">My Courses</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {enrolledCourses.map((course) => (
                <div key={course.id} className="card hover:shadow-xl transition-shadow">
                  <div className="flex items-start mb-4">
                    <div className="text-4xl mr-4">{course.image}</div>
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-gray-900 mb-1">{course.title}</h3>
                      <p className="text-sm text-gray-600 mb-3">By {course.instructor}</p>
                      <div className="mb-3">
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-gray-600">Progress</span>
                          <span className="font-semibold">{course.progress}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className={`h-2 rounded-full transition-all duration-300 ${
                              course.progress === 100 ? 'bg-green-500' : 'bg-primary-600'
                            }`}
                            style={{ width: `${course.progress}%` }}
                          ></div>
                        </div>
                      </div>
                      <p className="text-sm text-gray-600 mb-4">
                        Lessons: {course.lessons} • Next: {course.nextLesson}
                      </p>
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleContinueLearning(course.id, course.title)}
                          className="flex-1 btn-primary text-sm py-2"
                        >
                          Continue Learning
                        </button>
                        {course.progress === 100 && (
                          <button
                            onClick={() => handleViewCertificate(course.id, course.title)}
                            className="btn-secondary text-sm py-2"
                          >
                            🏆 Certificate
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Demo Lectures Section */}
            <h2 className="text-xl font-bold text-gray-900 mb-6 mt-12">Demo Lectures</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {demoLectures.map((lecture) => (
                <div key={lecture.id} className="card hover:shadow-xl transition-shadow">
                  <div className="mb-4">
                    <iframe
                      width="100%"
                      height="200"
                      src={lecture.videoUrl}
                      title={lecture.title}
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="rounded-lg"
                    ></iframe>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{lecture.title}</h3>
                  <p className="text-sm text-gray-600 mb-3">By {lecture.instructor}</p>
                  <p className="text-sm text-gray-700 mb-4">{lecture.description}</p>
                  <div className="flex gap-2">
                    <a
                      href={lecture.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 btn-secondary text-sm py-2 text-center"
                    >
                      📄 View PDF
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'browse' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-gray-900">Browse Courses</h2>
              <input
                type="text"
                placeholder="Search courses..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="input-field max-w-xs"
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {availableCourses.map((course) => (
                <div key={course.id} className="card hover:shadow-xl transition-shadow">
                  <div className="text-5xl text-center mb-4">{course.image}</div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{course.title}</h3>
                  <p className="text-sm text-gray-600 mb-4">By {course.instructor}</p>
                  <div className="flex items-center justify-between mb-4 text-sm">
                    <span className="flex items-center text-gray-600">
                      ⭐ {course.rating}
                    </span>
                    <span className="text-gray-600">
                      👥 {course.students}
                    </span>
                    <span className="text-gray-600">
                      ⏱️ {course.duration}
                    </span>
                  </div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-2xl font-bold text-primary-600">{course.price}</span>
                  </div>
                  <button 
                    onClick={() => handleEnroll(course.id, course.title)}
                    className="btn-primary w-full text-sm py-2"
                  >
                    Enroll Now
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'assignments' && (
          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-6">My Assignments</h2>
            <div className="space-y-4">
              {assignments.map((assignment) => (
                <div key={assignment.id} className="card">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">{assignment.title}</h3>
                      <p className="text-gray-600 mb-4">{assignment.course}</p>
                      <div className="flex items-center space-x-6 text-sm">
                        <div>
                          <span className="text-gray-600">Status: </span>
                          <span className={`font-semibold ${
                            assignment.status === 'Submitted' ? 'text-blue-600' :
                            assignment.status === 'Graded' ? 'text-green-600' :
                            'text-orange-600'
                          }`}>
                            {assignment.status}
                          </span>
                        </div>
                        {assignment.score !== null && (
                          <div>
                            <span className="text-gray-600">Score: </span>
                            <span className="font-semibold text-primary-600">{assignment.score}%</span>
                          </div>
                        )}
                        <div>
                          <span className="text-gray-600">Due: </span>
                          <span className="font-semibold">{assignment.due}</span>
                        </div>
                      </div>
                    </div>
                    {assignment.status === 'Pending' && (
                      <button 
                        onClick={() => handleSubmitAssignment(assignment.id, assignment.title)}
                        className="btn-primary ml-4"
                      >
                        Submit
                      </button>
                    )}
                    {assignment.status === 'Graded' && (
                      <button 
                        onClick={() => handleViewFeedback(assignment.id, assignment.title, assignment.score)}
                        className="btn-secondary ml-4"
                      >
                        View Feedback
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Video Modal */}
        {showVideoModal && (
          <div className="fixed inset-0 bg-black/75 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-hidden">
              <div className="flex justify-between items-center p-4 border-b">
                <h3 className="text-lg font-bold text-gray-900">Continue Learning</h3>
                <button
                  onClick={() => setShowVideoModal(false)}
                  className="text-gray-500 hover:text-gray-700 text-2xl"
                >
                  ×
                </button>
              </div>
              <div className="p-4">
                <iframe
                  width="100%"
                  height="500"
                  src={currentVideoUrl}
                  title="Continue Learning Video"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="rounded-lg"
                ></iframe>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

