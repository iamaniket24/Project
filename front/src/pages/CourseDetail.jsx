import { useParams, useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import Navbar from '../components/Navbar'
import { useState } from 'react'

export default function CourseDetail() {
  const { courseId } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()
  const [currentLesson, setCurrentLesson] = useState(0)
  const [completedLessons, setCompletedLessons] = useState(new Set())
  const [showCompletionModal, setShowCompletionModal] = useState(false)

  // Course data - in real app, this would come from API
  const courses = {
    1: {
      title: 'Web Development Fundamentals',
      instructor: 'John Teacher',
      description: 'Learn the fundamentals of web development including HTML, CSS, and JavaScript.',
      image: '🌐',
      totalLessons: 24,
      lessons: [
        { id: 1, title: 'Introduction to Web Development', duration: '15 min', content: 'Overview of web development basics' },
        { id: 2, title: 'HTML Basics', duration: '20 min', content: 'Learn HTML structure and elements' },
        { id: 3, title: 'CSS Fundamentals', duration: '25 min', content: 'Styling web pages with CSS' },
        { id: 4, title: 'JavaScript Basics', duration: '30 min', content: 'Introduction to JavaScript' },
        { id: 5, title: 'React Hooks', duration: '35 min', content: 'Understanding React Hooks' },
        { id: 6, title: 'State Management', duration: '40 min', content: 'Managing state in React' },
      ]
    },
    2: {
      title: 'Data Science Essentials',
      instructor: 'Jane Smith',
      description: 'Introduction to data science with Python, pandas, and matplotlib.',
      image: '📊',
      totalLessons: 20,
      lessons: [
        { id: 1, title: 'Introduction to Data Science', duration: '20 min', content: 'Overview of data science field' },
        { id: 2, title: 'Python Basics for Data Science', duration: '25 min', content: 'Python fundamentals' },
        { id: 3, title: 'Working with Pandas', duration: '30 min', content: 'Data manipulation with pandas' },
        { id: 4, title: 'Data Visualization', duration: '35 min', content: 'Creating visualizations with matplotlib' },
      ]
    },
    3: {
      title: 'UI/UX Design Masterclass',
      instructor: 'Mike Johnson',
      description: 'Learn user interface and user experience design principles.',
      image: '🎨',
      totalLessons: 22,
      lessons: [
        { id: 1, title: 'Introduction to UI/UX Design', duration: '20 min', content: 'Understanding design principles' },
        { id: 2, title: 'Design Principles', duration: '25 min', content: 'Core design principles' },
        { id: 3, title: 'Color Theory', duration: '30 min', content: 'Using colors effectively' },
      ]
    },
    4: {
      title: 'Python for Beginners',
      instructor: 'Sarah Wilson',
      description: 'Start your programming journey with Python from scratch.',
      image: '🐍',
      totalLessons: 20,
      lessons: [
        { id: 1, title: 'Introduction to Python', duration: '15 min', content: 'Getting started with Python' },
        { id: 2, title: 'Python Syntax', duration: '20 min', content: 'Basic Python syntax' },
        { id: 3, title: 'Variables and Data Types', duration: '25 min', content: 'Understanding data types' },
      ]
    }
  }

  const course = courses[courseId] || {
    title: 'Course Not Found',
    instructor: 'Unknown',
    description: 'This course could not be found.',
    image: '📚',
    totalLessons: 0,
    lessons: []
  }

  const handleCompleteLesson = (lessonId) => {
    setCompletedLessons(prev => {
      const newSet = new Set(prev)
      newSet.add(lessonId)
      
      // Check if course is now completed
      if (newSet.size === course.lessons.length && course.lessons.length > 0) {
        setTimeout(() => {
          setShowCompletionModal(true)
        }, 500)
      }
      
      return newSet
    })
    
    // Move to next lesson if available
    if (currentLesson < course.lessons.length - 1) {
      setTimeout(() => {
        setCurrentLesson(currentLesson + 1)
      }, 500)
    }
  }

  const handleNextLesson = () => {
    if (currentLesson < course.lessons.length - 1) {
      setCurrentLesson(currentLesson + 1)
    }
  }

  const handlePreviousLesson = () => {
    if (currentLesson > 0) {
      setCurrentLesson(currentLesson - 1)
    }
  }

  const progress = course.lessons.length > 0 
    ? (completedLessons.size / course.lessons.length) * 100 
    : 0

  const isCourseCompleted = progress === 100 && course.lessons.length > 0

  if (!user) {
    navigate('/login')
    return null
  }

  const currentLessonData = course.lessons[currentLesson]

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      {/* Course Header */}
      <div className="bg-gradient-to-r from-primary-600 to-purple-600 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link to="/student/dashboard" className="text-white/80 hover:text-white mb-4 inline-block text-sm">
            ← Back to Dashboard
          </Link>
          <div className="flex items-center space-x-4 mb-4">
            <div className="text-5xl">{course.image}</div>
            <div>
              <h1 className="text-3xl md:text-4xl font-bold mb-2">{course.title}</h1>
              <p className="text-primary-100">By {course.instructor}</p>
            </div>
          </div>
          <p className="text-lg text-white/90 max-w-3xl">{course.description}</p>
          
          {/* Progress Bar */}
          <div className="mt-6">
            <div className="flex justify-between text-sm mb-2">
              <span>Course Progress</span>
              <span className="font-semibold">{Math.round(progress)}%</span>
            </div>
            <div className="w-full bg-white/20 rounded-full h-3">
              <div
                className="bg-white h-3 rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
            <p className="text-sm mt-2 text-white/80">
              {completedLessons.size} of {course.lessons.length} lessons completed
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Lessons Sidebar */}
          <div className="lg:col-span-1">
            <div className="card sticky top-24">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Lessons</h2>
              <div className="space-y-2 max-h-[600px] overflow-y-auto">
                {course.lessons.map((lesson, index) => (
                  <button
                    key={lesson.id}
                    onClick={() => setCurrentLesson(index)}
                    className={`w-full text-left p-3 rounded-lg transition-colors ${
                      index === currentLesson
                        ? 'bg-primary-100 text-primary-700 border-2 border-primary-500'
                        : completedLessons.has(lesson.id)
                        ? 'bg-green-50 text-gray-700 hover:bg-green-100'
                        : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">{lesson.title}</span>
                      {completedLessons.has(lesson.id) && (
                        <span className="text-green-600">✓</span>
                      )}
                    </div>
                    <span className="text-xs text-gray-500">{lesson.duration}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Lesson Content */}
          <div className="lg:col-span-3">
            {currentLessonData ? (
              <div className="card">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <span className="text-sm text-gray-500">Lesson {currentLesson + 1} of {course.lessons.length}</span>
                    <h2 className="text-2xl font-bold text-gray-900 mt-1">{currentLessonData.title}</h2>
                  </div>
                  <span className="text-sm text-gray-600">⏱️ {currentLessonData.duration}</span>
                </div>

                {/* Lesson Video/Content Placeholder */}
                <div className="bg-gray-100 rounded-lg aspect-video mb-6 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-6xl mb-4">▶️</div>
                    <p className="text-gray-600">Video Lesson Placeholder</p>
                    <p className="text-sm text-gray-500 mt-2">{currentLessonData.content}</p>
                  </div>
                </div>

                {/* Lesson Content */}
                <div className="prose max-w-none mb-8">
                  <p className="text-gray-700 leading-relaxed">
                    {currentLessonData.content}. In this lesson, you'll learn the fundamentals and build a strong foundation 
                    for the rest of the course. Make sure to practice the concepts and complete any exercises provided.
                  </p>
                </div>

                {/* Completion Certificate Notice */}
                {isCourseCompleted && (
                  <div className="bg-gradient-to-r from-green-50 to-primary-50 border-l-4 border-green-500 p-4 mb-6 rounded">
                    <div className="flex items-center">
                      <span className="text-3xl mr-3">🎉</span>
                      <div>
                        <h3 className="font-bold text-gray-900 mb-1">Congratulations! Course Completed!</h3>
                        <p className="text-sm text-gray-600 mb-3">
                          You've completed all lessons. You can now download your certificate.
                        </p>
                        <Link 
                          to={`/certificate/${courseId}`}
                          className="btn-primary text-sm py-2 inline-block"
                        >
                          🏆 View Certificate
                        </Link>
                      </div>
                    </div>
                  </div>
                )}

                {/* Navigation Buttons */}
                <div className="flex justify-between items-center pt-6 border-t border-gray-200">
                  <button
                    onClick={handlePreviousLesson}
                    disabled={currentLesson === 0}
                    className={`btn-secondary ${currentLesson === 0 ? 'opacity-50 cursor-not-allowed' : ''}`}
                  >
                    ← Previous Lesson
                  </button>

                  {!completedLessons.has(currentLessonData.id) ? (
                    <button
                      onClick={() => handleCompleteLesson(currentLessonData.id)}
                      className="btn-primary"
                    >
                      ✓ Mark as Complete
                    </button>
                  ) : (
                    <span className="text-green-600 font-semibold flex items-center">
                      ✓ Lesson Completed
                    </span>
                  )}

                  <button
                    onClick={handleNextLesson}
                    disabled={currentLesson === course.lessons.length - 1}
                    className={`btn-primary ${currentLesson === course.lessons.length - 1 ? 'opacity-50 cursor-not-allowed' : ''}`}
                  >
                    Next Lesson →
                  </button>
                </div>
              </div>
            ) : (
              <div className="card text-center py-12">
                <div className="text-6xl mb-4">📚</div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">No Lessons Available</h2>
                <p className="text-gray-600 mb-6">This course doesn't have any lessons yet.</p>
                <Link to="/student/dashboard" className="btn-primary">
                  Back to Dashboard
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Completion Modal */}
      {showCompletionModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="card max-w-md w-full bg-white">
            <div className="text-center py-6">
              <div className="text-6xl mb-4">🎉</div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Congratulations!</h2>
              <p className="text-gray-600 mb-6">
                You've successfully completed <span className="font-semibold text-primary-600">{course.title}</span>
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Link
                  to={`/certificate/${courseId}`}
                  className="btn-primary"
                  onClick={() => setShowCompletionModal(false)}
                >
                  🏆 View Certificate
                </Link>
                <button
                  onClick={() => setShowCompletionModal(false)}
                  className="btn-secondary"
                >
                  Continue Learning
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

