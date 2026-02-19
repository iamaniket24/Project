import { useAuth } from '../context/AuthContext'
import Navbar from '../components/Navbar'
import { useState, useEffect } from 'react'

// In-memory storage for courses (simulating a database)
let coursesDatabase = {}

export default function TeacherDashboard() {
  const { user } = useAuth()
  const [activeTab, setActiveTab] = useState('courses')
  const [searchQuery, setSearchQuery] = useState('')
  const [courses, setCourses] = useState([])
  const [showCourseModal, setShowCourseModal] = useState(false)
  const [editingCourse, setEditingCourse] = useState(null)
  const [courseForm, setCourseForm] = useState({
    title: '',
    description: '',
    lessons: 0,
    status: 'Draft',
    image: '📚'
  })

  // Load courses from in-memory database on mount
  useEffect(() => {
    if (user?.id) {
      const userCourses = coursesDatabase[user.id] || []
      if (userCourses.length === 0) {
        // Initialize with default courses for new teachers
        const defaultCourses = [
          {
            id: 1,
            title: 'Web Development Fundamentals',
            description: 'Learn the basics of web development',
            students: 245,
            rating: 4.8,
            lessons: 24,
            status: 'Published',
            image: '🌐'
          },
          {
            id: 2,
            title: 'Advanced React Patterns',
            description: 'Master advanced React concepts and patterns',
            students: 189,
            rating: 4.9,
            lessons: 18,
            status: 'Published',
            image: '⚛️'
          },
          {
            id: 3,
            title: 'Full Stack Development',
            description: 'Complete full stack development course',
            students: 156,
            rating: 4.7,
            lessons: 32,
            status: 'Published',
            image: '💻'
          },
          {
            id: 4,
            title: 'Mobile App Development',
            description: 'Build mobile applications',
            students: 0,
            rating: 0,
            lessons: 0,
            status: 'Draft',
            image: '📱'
          },
        ]
        coursesDatabase[user.id] = defaultCourses
        setCourses(defaultCourses)
      } else {
        setCourses(userCourses)
      }
    }
  }, [user?.id])

  const handleCreateCourse = () => {
    setEditingCourse(null)
    setCourseForm({
      title: '',
      description: '',
      lessons: 0,
      status: 'Draft',
      image: '📚'
    })
    setShowCourseModal(true)
  }

  const handleEditCourse = (course) => {
    setEditingCourse(course)
    setCourseForm({
      title: course.title,
      description: course.description || '',
      lessons: course.lessons || 0,
      status: course.status || 'Draft',
      image: course.image || '📚'
    })
    setShowCourseModal(true)
  }

  const handleDeleteCourse = (courseId) => {
    if (window.confirm('Are you sure you want to delete this course?')) {
      const updatedCourses = courses.filter(course => course.id !== courseId)
      setCourses(updatedCourses)
      if (user?.id) {
        coursesDatabase[user.id] = updatedCourses
      }
    }
  }

  const handleSaveCourse = (e) => {
    e.preventDefault()
    
    if (!courseForm.title.trim()) {
      alert('Course title is required')
      return
    }

    if (editingCourse) {
      // Update existing course
      const updatedCourses = courses.map(course => 
        course.id === editingCourse.id
          ? { ...course, ...courseForm }
          : course
      )
      setCourses(updatedCourses)
      if (user?.id) {
        coursesDatabase[user.id] = updatedCourses
      }
    } else {
      // Create new course
      const newCourse = {
        id: Date.now(),
        ...courseForm,
        students: 0,
        rating: 0
      }
      const updatedCourses = [...courses, newCourse]
      setCourses(updatedCourses)
      if (user?.id) {
        coursesDatabase[user.id] = updatedCourses
      }
    }

    setShowCourseModal(false)
    setEditingCourse(null)
    setCourseForm({
      title: '',
      description: '',
      lessons: 0,
      status: 'Draft',
      image: '📚'
    })
  }

  const handleViewCourse = (course) => {
    alert(`Course Details:\n\nTitle: ${course.title}\nDescription: ${course.description || 'No description'}\nLessons: ${course.lessons}\nStatus: ${course.status}\nStudents: ${course.students}\nRating: ${course.rating > 0 ? course.rating : 'N/A'}`)
  }

  const handleViewProfile = (studentId, studentName) => {
    alert(`View Profile functionality:\n\nIn a real application, this would display the profile of ${studentName} (Student ID: ${studentId}).`)
  }

  const handleCreateAssignment = () => {
    alert('Create Assignment functionality:\n\nIn a real application, this would open a form to create a new assignment with title, description, due date, etc.')
  }

  const handleGradeAssignment = (assignmentId, assignmentTitle) => {
    alert(`Grade Assignment functionality:\n\nIn a real application, this would open a grading interface for "${assignmentTitle}" (Assignment ID: ${assignmentId}).`)
  }

  // Calculate stats from courses
  const totalCourses = courses.length
  const totalStudents = courses.reduce((sum, course) => sum + (course.students || 0), 0)
  const activeStudents = Math.floor(totalStudents * 0.7) // Estimate
  const coursesWithRating = courses.filter(c => c.rating > 0)
  const avgRating = coursesWithRating.length > 0
    ? (coursesWithRating.reduce((sum, course) => sum + course.rating, 0) / coursesWithRating.length).toFixed(1)
    : '0'

  const stats = [
    { label: 'My Courses', value: totalCourses.toString(), icon: '📚', color: 'bg-blue-500' },
    { label: 'Total Students', value: totalStudents.toLocaleString(), icon: '👥', color: 'bg-green-500' },
    { label: 'Active Students', value: activeStudents.toLocaleString(), icon: '✅', color: 'bg-purple-500' },
    { label: 'Average Rating', value: avgRating, icon: '⭐', color: 'bg-orange-500' },
  ]

  const recentStudents = [
    { id: 1, name: 'Alice Johnson', course: 'Web Development', progress: 75, joined: '2 days ago' },
    { id: 2, name: 'Bob Smith', course: 'Advanced React', progress: 45, joined: '5 days ago' },
    { id: 3, name: 'Carol White', course: 'Full Stack Development', progress: 90, joined: '1 week ago' },
    { id: 4, name: 'David Brown', course: 'Web Development', progress: 30, joined: '3 days ago' },
  ]

  const assignments = [
    { id: 1, title: 'JavaScript Basics Quiz', course: 'Web Development', submissions: 45, pending: 12, due: '2024-01-15' },
    { id: 2, title: 'React Component Project', course: 'Advanced React', submissions: 32, pending: 8, due: '2024-01-20' },
    { id: 3, title: 'Full Stack Assignment', course: 'Full Stack Development', submissions: 28, pending: 5, due: '2024-01-18' },
  ]

  const courseEmojis = ['📚', '🌐', '⚛️', '💻', '📱', '🎨', '🔧', '🚀', '📊', '🎯', '💡', '🌟']

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Teacher Dashboard</h1>
          <p className="text-gray-600 mt-2">Welcome back, {user?.name || 'Teacher'}</p>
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
              {['courses', 'students', 'assignments'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`py-4 px-1 border-b-2 font-medium text-sm ${
                    activeTab === tab
                      ? 'border-primary-500 text-primary-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Tab Content */}
        {activeTab === 'courses' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-gray-900">My Courses</h2>
              <button onClick={handleCreateCourse} className="btn-primary">
                ➕ Create New Course
              </button>
            </div>
            {courses.length === 0 ? (
              <div className="card text-center py-12">
                <p className="text-gray-600 mb-4">No courses yet. Create your first course!</p>
                <button onClick={handleCreateCourse} className="btn-primary">
                  ➕ Create New Course
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {courses.map((course) => (
                  <div key={course.id} className="card hover:shadow-xl transition-shadow">
                    <div className="text-5xl text-center mb-4">{course.image}</div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">{course.title}</h3>
                    {course.description && (
                      <p className="text-sm text-gray-600 mb-3 line-clamp-2">{course.description}</p>
                    )}
                    <div className="flex items-center justify-between mb-4">
                      <span className={`px-2 py-1 text-xs rounded ${
                        course.status === 'Published' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                      }`}>
                        {course.status}
                      </span>
                      {course.rating > 0 && (
                        <span className="flex items-center text-sm text-gray-600">
                          ⭐ {course.rating}
                        </span>
                      )}
                    </div>
                    <div className="space-y-2 mb-4 text-sm text-gray-600">
                      <div className="flex justify-between">
                        <span>👥 Students:</span>
                        <span className="font-semibold">{course.students}</span>
                      </div>
                      {course.lessons > 0 && (
                        <div className="flex justify-between">
                          <span>📖 Lessons:</span>
                          <span className="font-semibold">{course.lessons}</span>
                        </div>
                      )}
                    </div>
                    <div className="flex gap-2">
                      <button 
                        onClick={() => handleEditCourse(course)}
                        className="flex-1 btn-secondary text-sm py-2"
                      >
                        Edit
                      </button>
                      <button 
                        onClick={() => handleViewCourse(course)}
                        className="flex-1 btn-primary text-sm py-2"
                      >
                        View
                      </button>
                      <button 
                        onClick={() => handleDeleteCourse(course.id)}
                        className="px-3 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg text-sm transition-colors"
                      >
                        🗑️
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'students' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-gray-900">My Students</h2>
              <input
                type="text"
                placeholder="Search students..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="input-field max-w-xs"
              />
            </div>
            <div className="card">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 px-4 font-semibold text-gray-900">Student</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900">Course</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900">Progress</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900">Joined</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentStudents.map((student) => (
                      <tr key={student.id} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="py-3 px-4">
                          <div className="font-semibold text-gray-900">{student.name}</div>
                        </td>
                        <td className="py-3 px-4 text-gray-600">{student.course}</td>
                        <td className="py-3 px-4">
                          <div className="flex items-center">
                            <div className="w-24 bg-gray-200 rounded-full h-2 mr-2">
                              <div
                                className="bg-primary-600 h-2 rounded-full"
                                style={{ width: `${student.progress}%` }}
                              ></div>
                            </div>
                            <span className="text-sm text-gray-600">{student.progress}%</span>
                          </div>
                        </td>
                        <td className="py-3 px-4 text-gray-600">{student.joined}</td>
                        <td className="py-3 px-4">
                          <button 
                            onClick={() => handleViewProfile(student.id, student.name)}
                            className="text-primary-600 hover:text-primary-700 text-sm font-semibold"
                          >
                            View Profile
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'assignments' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-gray-900">Assignments</h2>
              <button onClick={handleCreateAssignment} className="btn-primary">
                ➕ Create Assignment
              </button>
            </div>
            <div className="space-y-4">
              {assignments.map((assignment) => (
                <div key={assignment.id} className="card">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">{assignment.title}</h3>
                      <p className="text-gray-600 mb-4">{assignment.course}</p>
                      <div className="flex items-center space-x-6 text-sm">
                        <div>
                          <span className="text-gray-600">Submissions: </span>
                          <span className="font-semibold text-green-600">{assignment.submissions}</span>
                        </div>
                        <div>
                          <span className="text-gray-600">Pending: </span>
                          <span className="font-semibold text-orange-600">{assignment.pending}</span>
                        </div>
                        <div>
                          <span className="text-gray-600">Due Date: </span>
                          <span className="font-semibold">{assignment.due}</span>
                        </div>
                      </div>
                    </div>
                    <button 
                      onClick={() => handleGradeAssignment(assignment.id, assignment.title)}
                      className="btn-primary ml-4"
                    >
                      Grade
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Course Modal */}
      {showCourseModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-900">
                  {editingCourse ? 'Edit Course' : 'Create New Course'}
                </h2>
                <button
                  onClick={() => {
                    setShowCourseModal(false)
                    setEditingCourse(null)
                    setCourseForm({
                      title: '',
                      description: '',
                      lessons: 0,
                      status: 'Draft',
                      image: '📚'
                    })
                  }}
                  className="text-gray-400 hover:text-gray-600 text-2xl"
                >
                  ×
                </button>
              </div>

              <form onSubmit={handleSaveCourse} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Course Title <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={courseForm.title}
                    onChange={(e) => setCourseForm({ ...courseForm, title: e.target.value })}
                    placeholder="Enter course title"
                    className="input-field"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Description
                  </label>
                  <textarea
                    value={courseForm.description}
                    onChange={(e) => setCourseForm({ ...courseForm, description: e.target.value })}
                    placeholder="Enter course description"
                    className="input-field"
                    rows="4"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Number of Lessons
                    </label>
                    <input
                      type="number"
                      value={courseForm.lessons}
                      onChange={(e) => setCourseForm({ ...courseForm, lessons: parseInt(e.target.value) || 0 })}
                      placeholder="0"
                      className="input-field"
                      min="0"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Status
                    </label>
                    <select
                      value={courseForm.status}
                      onChange={(e) => setCourseForm({ ...courseForm, status: e.target.value })}
                      className="input-field"
                    >
                      <option value="Draft">Draft</option>
                      <option value="Published">Published</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Course Icon
                  </label>
                  <div className="grid grid-cols-6 gap-2">
                    {courseEmojis.map((emoji) => (
                      <button
                        key={emoji}
                        type="button"
                        onClick={() => setCourseForm({ ...courseForm, image: emoji })}
                        className={`text-2xl p-2 rounded-lg border-2 transition-colors ${
                          courseForm.image === emoji
                            ? 'border-primary-600 bg-primary-50'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        {emoji}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex gap-3 pt-4">
                  <button
                    type="button"
                    onClick={() => {
                      setShowCourseModal(false)
                      setEditingCourse(null)
                      setCourseForm({
                        title: '',
                        description: '',
                        lessons: 0,
                        status: 'Draft',
                        image: '📚'
                      })
                    }}
                    className="flex-1 btn-secondary"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 btn-primary"
                  >
                    {editingCourse ? 'Update Course' : 'Create Course'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
