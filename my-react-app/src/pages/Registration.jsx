import { useParams } from 'react-router-dom'
import AddStudent from './AddStudent'

function Registration({ students, onRegister, onUpdateStudent }) {
  const { studentId } = useParams()
  const student = students.find((item) => String(item.id) === studentId)
  const isEditing = Boolean(studentId && student)

  if (studentId && !student) {
    return (
      <section className="page-section">
        <p className="error-message" role="alert">Student record not found.</p>
      </section>
    )
  }

  return (
    <AddStudent
      onAddStudent={onRegister}
      onUpdateStudent={onUpdateStudent}
      initialStudent={student}
      title={isEditing ? 'Update Registration' : 'Registration'}
      pageTitle={`${isEditing ? 'Update Registration' : 'Registration'} - Student Management`}
      successMessage={isEditing ? 'Student updated successfully!' : 'Registration completed successfully!'}
      submitLabel={isEditing ? 'Save Changes' : 'Register'}
    />
  )
}

export default Registration
