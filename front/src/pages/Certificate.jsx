import { useParams, useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import Navbar from '../components/Navbar'
import { useState } from 'react'

export default function Certificate() {
  const { courseId } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()

  // Course data - in real app, this would come from API
  const courseData = {
    1: { title: 'Web Development Fundamentals', instructor: 'John Teacher', date: 'January 15, 2024' },
    4: { title: 'Python for Beginners', instructor: 'Sarah Wilson', date: 'January 20, 2024' },
  }

  const course = courseData[courseId] || {
    title: 'Course Completion',
    instructor: 'Instructor Name',
    date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
  }

  const handleDownload = () => {
    // In a real app, this would generate and download a PDF certificate
    alert(`Downloading certificate for "${course.title}"...\n\nIn a real application, this would download a PDF certificate.`)
  }

  const handlePrint = () => {
    window.print()
  }

  if (!user) {
    navigate('/login')
    return null
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <Navbar />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Certificate */}
        <div className="card bg-gradient-to-br from-yellow-50 via-white to-purple-50 border-4 border-primary-600 shadow-2xl print:shadow-none print:border-2">
          <div className="text-center py-12 px-8 print:py-8">
            {/* Decorative Border */}
            <div className="border-4 border-primary-500 rounded-lg p-8 mb-6">
              {/* Header */}
              <div className="mb-8">
                <div className="text-6xl mb-4">🏆</div>
                <h1 className="text-4xl md:text-5xl font-bold text-primary-600 mb-2">CERTIFICATE</h1>
                <h2 className="text-2xl text-gray-700 font-semibold">OF COMPLETION</h2>
              </div>

              {/* Certificate Body */}
              <div className="mb-8 space-y-4">
                <p className="text-lg text-gray-600">This is to certify that</p>
                <div className="border-b-2 border-primary-400 mx-auto max-w-md my-4"></div>
                <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                  {user.name || 'Student Name'}
                </h3>
                <p className="text-lg text-gray-600">has successfully completed the course</p>
                <h4 className="text-2xl md:text-3xl font-bold text-primary-600 mb-2">
                  {course.title}
                </h4>
                <p className="text-lg text-gray-600">taught by</p>
                <p className="text-xl font-semibold text-gray-700">{course.instructor}</p>
              </div>

              {/* Date and Signature */}
              <div className="mt-12 grid md:grid-cols-2 gap-8">
                <div>
                  <div className="border-t-2 border-gray-400 mt-16 pt-2 text-center">
                    <p className="text-sm text-gray-600">Date</p>
                    <p className="font-semibold text-gray-900">{course.date}</p>
                  </div>
                </div>
                <div>
                  <div className="border-t-2 border-gray-400 mt-16 pt-2 text-center">
                    <p className="text-sm text-gray-600">Instructor Signature</p>
                    <p className="font-semibold text-gray-900">{course.instructor}</p>
                  </div>
                </div>
              </div>

              {/* Certificate ID */}
              <div className="mt-8 pt-4 border-t border-gray-300">
                <p className="text-xs text-gray-500">
                  Certificate ID: CERT-{courseId}-{user.id}-{Date.now().toString().slice(-6)}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center print:hidden">
          <button onClick={handleDownload} className="btn-primary">
            📥 Download Certificate (PDF)
          </button>
          <button onClick={handlePrint} className="btn-secondary">
            🖨️ Print Certificate
          </button>
          <Link to="/student/dashboard" className="btn-secondary text-center">
            ← Back to Dashboard
          </Link>
        </div>

        {/* Print Note */}
        <div className="mt-6 text-center text-sm text-gray-600 print:hidden">
          <p>💡 Tip: Use the Print button for best results. You can save as PDF from the print dialog.</p>
        </div>
      </div>
    </div>
  )
}

