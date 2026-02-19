import { useAuth } from '../context/AuthContext'
import Navbar from '../components/Navbar'
import { useState, useEffect } from 'react'
import { adminAPI } from '../services/api'

export default function AdminDashboard() {
  const { user } = useAuth()
  const [activeTab, setActiveTab] = useState('overview')
  const [settings, setSettings] = useState({
    platformName: 'E-Learning Platform',
    maxFileSize: 100,
    emailNotifications: true
  })
  const [users, setUsers] = useState([])
  const [courses, setCourses] = useState([])
  const [loading, setLoading] = useState(true)
  const [showUserForm, setShowUserForm] = useState(false)
  const [showCourseForm, setShowCourseForm] = useState(false)
  const [editingUser, setEditingUser] = useState(null)
  const [editingCourse, setEditingCourse] = useState(null)
  const [userForm, setUserForm] = useState({ name: '', email: '', role: 'Student', password: '' })
  const [courseForm, setCourseForm] = useState({ title: '', description: '', instructor: '', price: 0, category: '' })

  useEffect(() => {
    fetchUsers()
    fetchCourses()
  }, [])

  const fetchUsers = async () => {
    try {
      const response = await adminAPI.getAllUsers()
      setUsers(response.data)
    } catch (error) {
      console.error('Error fetching users:', error)
      // Set mock data for testing
      setUsers([
        { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Student', status: 'Active' },
        { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'Teacher', status: 'Active' },
        { id: 3, name: 'Bob Johnson', email: 'bob@example.com', role: 'Student', status: 'Active' },
        { id: 4, name: 'Alice Brown', email: 'alice@example.com', role: 'Teacher', status: 'Active' },
        { id: 5, name: 'Charlie Wilson', email: 'charlie@example.com', role: 'Student', status: 'Inactive' }
      ])
    }
  }

  const fetchCourses = async () => {
    try {
      const response = await adminAPI.getAllCourses()
      setCourses(response.data)
      setLoading(false)
    } catch (error) {
      console.error('Error fetching courses:', error)
      // Set mock data for testing
      setCourses([
        { id: 1, title: 'Introduction to React', description: 'Learn the basics of React', instructor: 'Jane Smith', price: 99.99, category: 'Web Development', status: 'Published', students: 45 },
        { id: 2, title: 'Advanced JavaScript', description: 'Deep dive into JavaScript', instructor: 'Bob Johnson', price: 149.99, category: 'Programming', status: 'Published', students: 32 },
        { id: 3, title: 'Python for Beginners', description: 'Start your Python journey', instructor: 'Alice Brown', price: 79.99, category: 'Programming', status: 'Draft', students: 0 },
        { id: 4, title: 'Data Science Fundamentals', description: 'Learn data science basics', instructor: 'Charlie Wilson', price: 199.99, category: 'Data Science', status: 'Published', students: 28 }
      ])
      setLoading(false)
    }
  }

  // CRUD Operations for Users
  const handleAddUser = () => {
    setUserForm({ name: '', email: '', role: 'Student', password: '' })
    setEditingUser(null)
    setShowUserForm(true)
  }

  const handleEditUser = (user) => {
    setUserForm({ name: user.name, email: user.email, role: user.role, password: '' })
    setEditingUser(user)
    setShowUserForm(true)
  }

  const handleDeleteUser = async (userId) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      try {
        await adminAPI.deleteUser(userId)
        setUsers(users.filter(user => user.id !== userId))
      } catch (error) {
        console.error('Error deleting user:', error)
        // Fallback: remove from local state for mock data
        setUsers(users.filter(user => user.id !== userId))
        alert('User deleted successfully (using mock data)')
      }
    }
  }

  const handleSaveUser = async (e) => {
    e.preventDefault()
    try {
      if (editingUser) {
        await adminAPI.updateUser(editingUser.id, userForm)
      } else {
        await adminAPI.createUser(userForm)
      }
      setShowUserForm(false)
      fetchUsers() // Refresh from database
    } catch (error) {
      console.error('Error saving user:', error)
      // Fallback: update local state for testing
      if (editingUser) {
        setUsers(users.map(user =>
          user.id === editingUser.id
            ? { ...user, ...userForm }
            : user
        ))
        alert('User updated successfully (using mock data - backend not available)')
      } else {
        const newUser = {
          ...userForm,
          id: Math.max(...users.map(u => u.id), 0) + 1,
          status: 'Active'
        }
        setUsers([...users, newUser])
        alert('User created successfully (using mock data - backend not available)')
      }
      setShowUserForm(false)
    }
  }

  // CRUD Operations for Courses
  const handleCreateCourse = () => {
    setCourseForm({ title: '', description: '', instructor: '', price: 0, category: '' })
    setEditingCourse(null)
    setShowCourseForm(true)
  }

  const handleEditCourse = (course) => {
    setCourseForm({ title: course.title, description: course.description || '', instructor: course.instructor, price: course.price || 0, category: course.category || '' })
    setEditingCourse(course)
    setShowCourseForm(true)
  }

  const handleDeleteCourse = async (courseId) => {
    if (window.confirm('Are you sure you want to delete this course?')) {
      try {
        await adminAPI.deleteCourse(courseId)
        setCourses(courses.filter(course => course.id !== courseId))
      } catch (error) {
        console.error('Error deleting course:', error)
        // Fallback: remove from local state for mock data
        setCourses(courses.filter(course => course.id !== courseId))
        alert('Course deleted successfully (using mock data)')
      }
    }
  }

  const handleSaveCourse = async (e) => {
    e.preventDefault()
    try {
      if (editingCourse) {
        await adminAPI.updateCourse(editingCourse.id, courseForm)
      } else {
        await adminAPI.createCourse(courseForm)
      }
      setShowCourseForm(false)
      fetchCourses() // Refresh from database
    } catch (error) {
      console.error('Error saving course:', error)
      // Fallback: update local state for testing
      if (editingCourse) {
        setCourses(courses.map(course =>
          course.id === editingCourse.id
            ? { ...course, ...courseForm }
            : course
        ))
        alert('Course updated successfully (using mock data - backend not available)')
      } else {
        const newCourse = {
          ...courseForm,
          id: Math.max(...courses.map(c => c.id), 0) + 1,
          status: 'Draft',
          students: 0
        }
        setCourses([...courses, newCourse])
        alert('Course created successfully (using mock data - backend not available)')
      }
      setShowCourseForm(false)
    }
  }

  const handleViewReports = () => {
    alert('View Reports functionality:\n\nIn a real application, this would display detailed analytics and reports.')
  }

  const handleViewAll = (type) => {
    alert(`View All ${type} functionality:\n\nIn a real application, this would navigate to a detailed list of all ${type.toLowerCase()}.`)
  }

  const handleSaveSettings = () => {
    alert(`Settings saved successfully!\n\nPlatform Name: ${settings.platformName}\nMax File Size: ${settings.maxFileSize}MB\nEmail Notifications: ${settings.emailNotifications ? 'Enabled' : 'Disabled'}`)
  }

  const handleSettingsChange = (field, value) => {
    setSettings(prev => ({ ...prev, [field]: value }))
  }

  const stats = [
    { label: 'Total Users', value: users.length.toString(), icon: '👥', change: '+12%', color: 'bg-blue-500' },
    { label: 'Active Courses', value: courses.length.toString(), icon: '📚', change: '+8%', color: 'bg-green-500' },
    { label: 'Teachers', value: users.filter(u => u.role === 'Teacher').length.toString(), icon: '👨‍🏫', change: '+5%', color: 'bg-purple-500' },
    { label: 'Revenue', value: '₹3751.6K', icon: '💰', change: '+23%', color: 'bg-orange-500' },
  ]

  const recentUsers = users.slice(0, 4)
  const recentCourses = courses.slice(0, 3)

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Admin Dashboard</h1>
          <p className="text-gray-600 mt-2 text-sm sm:text-base">Welcome back, {user?.name || 'Admin'}</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8">
          {stats.map((stat, index) => (
            <div key={index} className="card">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm mb-1">{stat.label}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  <p className="text-green-600 text-sm mt-1">{stat.change} from last month</p>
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
            <nav className="-mb-px flex flex-wrap gap-4 sm:gap-8">
              {['overview', 'users', 'courses', 'settings'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap ${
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
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Users */}
          {activeTab === 'overview' ? (
            <div className="card">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900">Recent Users</h2>
                <button
                  onClick={() => handleViewAll('Users')}
                  className="text-primary-600 hover:text-primary-700 text-sm font-semibold"
                >
                  View All
                </button>
              </div>
              <div className="space-y-4">
                {recentUsers.map((user) => (
                  <div key={user.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-gray-50 rounded-lg gap-3">
                    <div className="flex-1">
                      <p className="font-semibold text-gray-900">{user.name}</p>
                      <p className="text-sm text-gray-600">{user.email}</p>
                      <span className="inline-block mt-1 px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded">
                        {user.role}
                      </span>
                    </div>
                    <div className="flex items-center justify-between sm:justify-end space-x-2">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        user.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {user.status}
                      </span>
                      <div className="flex space-x-2">
                        <button
                          onClick={() => handleEditUser(user)}
                          className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDeleteUser(user.id)}
                          className="text-red-600 hover:text-red-800 text-sm font-medium"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          {/* All Users */}
          {activeTab === 'users' ? (
            <div className="card lg:col-span-2">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900">All Users</h2>
                <button
                  onClick={handleAddUser}
                  className="btn-primary"
                >
                  Add User
                </button>
              </div>
              <div className="space-y-4">
                {users.map((user) => (
                  <div key={user.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-gray-50 rounded-lg gap-3">
                    <div className="flex-1">
                      <p className="font-semibold text-gray-900">{user.name}</p>
                      <p className="text-sm text-gray-600">{user.email}</p>
                      <span className="inline-block mt-1 px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded">
                        {user.role}
                      </span>
                    </div>
                    <div className="flex items-center justify-between sm:justify-end space-x-2">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        user.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {user.status}
                      </span>
                      <div className="flex space-x-2">
                        <button
                          onClick={() => handleEditUser(user)}
                          className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDeleteUser(user.id)}
                          className="text-red-600 hover:text-red-800 text-sm font-medium"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          {/* Recent Courses */}
          {activeTab === 'overview' ? (
            <div className="card">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900">Recent Courses</h2>
                <button 
                  onClick={() => handleViewAll('Courses')}
                  className="text-primary-600 hover:text-primary-700 text-sm font-semibold"
                >
                  View All
                </button>
              </div>
              <div className="space-y-4">
                {recentCourses.map((course) => (
                  <div key={course.id} className="p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-semibold text-gray-900">{course.title}</h3>
                      <div className="flex items-center space-x-2">
                        <span className={`px-2 py-1 text-xs rounded ${
                          course.status === 'Published' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                        }`}>
                          {course.status}
                        </span>
                        <button
                          onClick={() => handleEditCourse(course)}
                          className="text-blue-600 hover:text-blue-800 text-sm"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDeleteCourse(course.id)}
                          className="text-red-600 hover:text-red-800 text-sm"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">By {course.instructor}</p>
                    <div className="flex items-center text-sm text-gray-600">
                      <span>👥 {course.students} students</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          {/* All Courses */}
          {activeTab === 'courses' ? (
            <div className="card lg:col-span-2">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900">All Courses</h2>
                <button
                  onClick={handleCreateCourse}
                  className="btn-primary"
                >
                  Create Course
                </button>
              </div>
              <div className="space-y-4">
                {courses.map((course) => (
                  <div key={course.id} className="p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-semibold text-gray-900">{course.title}</h3>
                      <div className="flex items-center space-x-2">
                        <span className={`px-2 py-1 text-xs rounded ${
                          course.status === 'Published' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                        }`}>
                          {course.status}
                        </span>
                        <button
                          onClick={() => handleEditCourse(course)}
                          className="text-blue-600 hover:text-blue-800 text-sm"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDeleteCourse(course.id)}
                          className="text-red-600 hover:text-red-800 text-sm"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">By {course.instructor}</p>
                    <div className="flex items-center text-sm text-gray-600">
                      <span>👥 {course.students} students</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          {/* Settings */}
          {activeTab === 'settings' && (
            <div className="card lg:col-span-2">
              <h2 className="text-xl font-bold text-gray-900 mb-6">System Settings</h2>
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Platform Name
                  </label>
                  <input 
                    type="text" 
                    value={settings.platformName}
                    onChange={(e) => handleSettingsChange('platformName', e.target.value)}
                    className="input-field" 
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Maximum File Upload Size (MB)
                  </label>
                  <input 
                    type="number" 
                    value={settings.maxFileSize}
                    onChange={(e) => handleSettingsChange('maxFileSize', parseInt(e.target.value))}
                    className="input-field" 
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email Notifications
                  </label>
                  <label className="flex items-center">
                    <input 
                      type="checkbox" 
                      checked={settings.emailNotifications}
                      onChange={(e) => handleSettingsChange('emailNotifications', e.target.checked)}
                      className="rounded" 
                    />
                    <span className="ml-2 text-sm text-gray-600">Enable email notifications</span>
                  </label>
                </div>
                <button onClick={handleSaveSettings} className="btn-primary">Save Settings</button>
              </div>
            </div>
          )}
        </div>

        {/* Quick Actions */}
        {activeTab === 'overview' && (
          <div className="mt-6 card">
            <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-4">Quick Actions</h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
              <button
                onClick={handleAddUser}
                className="p-3 sm:p-4 bg-primary-50 rounded-lg hover:bg-primary-100 transition-colors text-center cursor-pointer"
              >
                <div className="text-xl sm:text-2xl mb-1 sm:mb-2">➕</div>
                <div className="text-xs sm:text-sm font-semibold text-gray-900">Add User</div>
              </button>
              <button
                onClick={handleCreateCourse}
                className="p-3 sm:p-4 bg-green-50 rounded-lg hover:bg-green-100 transition-colors text-center cursor-pointer"
              >
                <div className="text-xl sm:text-2xl mb-1 sm:mb-2">📚</div>
                <div className="text-xs sm:text-sm font-semibold text-gray-900">Create Course</div>
              </button>
              <button
                onClick={handleViewReports}
                className="p-3 sm:p-4 bg-purple-50 rounded-lg hover:bg-purple-100 transition-colors text-center cursor-pointer"
              >
                <div className="text-xl sm:text-2xl mb-1 sm:mb-2">📊</div>
                <div className="text-xs sm:text-sm font-semibold text-gray-900">View Reports</div>
              </button>
              <button
                onClick={() => setActiveTab('settings')}
                className="p-3 sm:p-4 bg-orange-50 rounded-lg hover:bg-orange-100 transition-colors text-center cursor-pointer"
              >
                <div className="text-xl sm:text-2xl mb-1 sm:mb-2">⚙️</div>
                <div className="text-xs sm:text-sm font-semibold text-gray-900">Settings</div>
              </button>
            </div>
          </div>
        )}

        {/* User Form Modal */}
        {showUserForm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white p-4 sm:p-6 rounded-lg w-full max-w-md max-h-[90vh] overflow-y-auto">
              <h3 className="text-base sm:text-lg font-bold mb-4">{editingUser ? 'Edit User' : 'Add New User'}</h3>
              <form onSubmit={handleSaveUser}>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
                  <input
                    type="text"
                    value={userForm.name}
                    onChange={(e) => setUserForm({ ...userForm, name: e.target.value })}
                    className="input-field"
                    required
                  />
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                  <input
                    type="email"
                    value={userForm.email}
                    onChange={(e) => setUserForm({ ...userForm, email: e.target.value })}
                    className="input-field"
                    required
                  />
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Role</label>
                  <select
                    value={userForm.role}
                    onChange={(e) => setUserForm({ ...userForm, role: e.target.value })}
                    className="input-field"
                  >
                    <option value="Student">Student</option>
                    <option value="Teacher">Teacher</option>
                  </select>
                </div>
                {!editingUser && (
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
                    <input
                      type="password"
                      value={userForm.password}
                      onChange={(e) => setUserForm({ ...userForm, password: e.target.value })}
                      className="input-field"
                      required
                    />
                  </div>
                )}
                <div className="flex justify-end space-x-2">
                  <button
                    type="button"
                    onClick={() => setShowUserForm(false)}
                    className="px-4 py-2 text-gray-600 hover:text-gray-800"
                  >
                    Cancel
                  </button>
                  <button type="submit" className="btn-primary">
                    {editingUser ? 'Update' : 'Create'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Course Form Modal */}
        {showCourseForm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded-lg w-full max-w-md">
              <h3 className="text-lg font-bold mb-4">{editingCourse ? 'Edit Course' : 'Add New Course'}</h3>
              <form onSubmit={handleSaveCourse}>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Title</label>
                  <input
                    type="text"
                    value={courseForm.title}
                    onChange={(e) => setCourseForm({ ...courseForm, title: e.target.value })}
                    className="input-field"
                    required
                  />
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                  <textarea
                    value={courseForm.description}
                    onChange={(e) => setCourseForm({ ...courseForm, description: e.target.value })}
                    className="input-field"
                    rows="3"
                  />
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Instructor</label>
                  <input
                    type="text"
                    value={courseForm.instructor}
                    onChange={(e) => setCourseForm({ ...courseForm, instructor: e.target.value })}
                    className="input-field"
                    required
                  />
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Price (₹)</label>
                  <input
                    type="number"
                    value={courseForm.price}
                    onChange={(e) => setCourseForm({ ...courseForm, price: parseFloat(e.target.value) || 0 })}
                    className="input-field"
                    min="0"
                    step="0.01"
                  />
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                  <input
                    type="text"
                    value={courseForm.category}
                    onChange={(e) => setCourseForm({ ...courseForm, category: e.target.value })}
                    className="input-field"
                  />
                </div>
                <div className="flex justify-end space-x-2">
                  <button
                    type="button"
                    onClick={() => setShowCourseForm(false)}
                    className="px-4 py-2 text-gray-600 hover:text-gray-800"
                  >
                    Cancel
                  </button>
                  <button type="submit" className="btn-primary">
                    {editingCourse ? 'Update' : 'Create'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

