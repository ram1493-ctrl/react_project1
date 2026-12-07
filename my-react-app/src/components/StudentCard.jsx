function StudentCard({ student }) {
  return (
    <article className="student-card">
      <div className="student-avatar" aria-hidden="true">
        {student.name.charAt(0).toUpperCase()}
      </div>
      <h3>{student.name}</h3>
      <p><strong>Age:</strong> {student.age}</p>
      <p><strong>Department:</strong> {student.department}</p>
    </article>
  )
}

export default StudentCard
