import { useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import StudentCard from '../components/StudentCard'

function StudentList({ students }) {
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    document.title = `Students (${students.length}) - Student Management`
  }, [students.length])

  return (
    <section className="page-section">
      <div className="page-header">
        <div>
          <p className="eyebrow">Student Directory</p>
          <h1>Student List</h1>
        </div>
        <button className="primary-button" onClick={() => navigate('/add-student')}>
          Add Student
        </button>
      </div>

      {location.state?.successMessage && (
        <p className="success-message" role="status">
          {location.state.successMessage}
        </p>
      )}

      <div className="student-grid">
        {students.map((student) => (
          <StudentCard key={student.id} student={student} />
        ))}
      </div>
    </section>
  )
}

export default StudentList
