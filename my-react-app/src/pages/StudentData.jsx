import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

function StudentData({ students, onDeleteStudent }) {
  const navigate = useNavigate()

  useEffect(() => {
    document.title = 'Student Data - Student Management'
  }, [])

  return (
    <section className="page-section">
      <div className="page-header">
        <div>
          <p className="eyebrow">Manage Records</p>
          <h1>Student Data</h1>
        </div>
      </div>

      <div className="table-wrapper">
        <table className="student-table">
          <thead>
            <tr>
              <th scope="col">ID</th>
              <th scope="col">Name</th>
              <th scope="col">Age</th>
              <th scope="col">Department</th>
              <th scope="col">Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student) => {
              return (
                <tr key={student.id}>
                  <td>{String(student.id).startsWith('STD_') ? student.id : `STD_${student.id}`}</td>
                  <td>{student.name}</td>
                  <td>{student.age}</td>
                  <td>{student.department}</td>
                  <td className="table-actions">
                    <button
                      className="secondary-button table-button"
                      onClick={() => navigate(`/registration/${student.id}`)}
                    >
                      Update
                    </button>
                    <button
                      className="delete-button table-button"
                      onClick={() => onDeleteStudent(student.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              )
            })}
            {students.length === 0 && (
              <tr>
                <td className="empty-table" colSpan="5">No student records found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  )
}

export default StudentData
