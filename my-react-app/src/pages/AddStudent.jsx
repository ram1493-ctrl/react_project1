import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

function AddStudent({
  onAddStudent,
  onUpdateStudent,
  initialStudent,
  title = 'Add Student',
  pageTitle = 'Add Student - Student Management',
  successMessage = 'Student added successfully!',
  submitLabel = 'Submit',
}) {
  const navigate = useNavigate()
  const [name, setName] = useState(initialStudent?.name ?? '')
  const [age, setAge] = useState(initialStudent ? String(initialStudent.age) : '')
  const [department, setDepartment] = useState(initialStudent?.department ?? '')
  const [errors, setErrors] = useState({})

  useEffect(() => {
    document.title = pageTitle
  }, [pageTitle])

  const clearFieldError = (field) => {
    setErrors((currentErrors) => {
      if (!currentErrors[field]) return currentErrors

      const nextErrors = { ...currentErrors }
      delete nextErrors[field]
      return nextErrors
    })
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const newErrors = {}

    if (!name.trim()) {
      newErrors.name = 'Student name is required.'
    }
    if (!age || !Number.isFinite(Number(age))) {
      newErrors.age = 'Age is required.'
    } else if (Number(age) < 18) {
      newErrors.age = 'Age must be at least 18.'
    }
    if (!department.trim()) {
      newErrors.department = 'Department is required.'
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    setErrors({})
    const updatedDetails = {
      name: name.trim(),
      age: Number(age),
      department: department.trim(),
    }

    if (initialStudent) {
      onUpdateStudent(initialStudent.id, updatedDetails)
    } else {
      onAddStudent(updatedDetails)
    }

    navigate(initialStudent ? '/student-data' : '/students', {
      state: { successMessage },
    })
  }

  return (
    <section className="form-page">
      <div className="form-card">
        <p className="eyebrow">{initialStudent ? 'Edit Record' : 'New Record'}</p>
        <h1>{title}</h1>

        <form onSubmit={handleSubmit} noValidate>
          <label htmlFor="name">Student Name</label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(event) => {
              setName(event.target.value)
              clearFieldError('name')
            }}
            placeholder="Enter student name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'name-error' : undefined}
          />
          {errors.name && (
            <p id="name-error" className="field-error" role="alert">{errors.name}</p>
          )}

          <label htmlFor="age">Age</label>
          <input
            id="age"
            type="number"
            min="1"
            value={age}
            onChange={(event) => {
              setAge(event.target.value)
              clearFieldError('age')
            }}
            placeholder="Enter age"
            aria-invalid={Boolean(errors.age)}
            aria-describedby={errors.age ? 'age-error' : undefined}
          />
          {errors.age && (
            <p id="age-error" className="field-error" role="alert">{errors.age}</p>
          )}

          <label htmlFor="department">Department</label>
          <select
            id="department"
            value={department}
            onChange={(event) => {
              setDepartment(event.target.value)
              clearFieldError('department')
            }}
            aria-invalid={Boolean(errors.department)}
            aria-describedby={errors.department ? 'department-error' : undefined}
          >
            <option value="">Select a department</option>
            <option value="Computer Science">Computer Science</option>
            <option value="Information Technology">Information Technology</option>
            <option value="Electronics">Electronics</option>
            <option value="Mechanical">Mechanical</option>
            <option value="Civil">Civil</option>
          </select>
          {errors.department && (
            <p id="department-error" className="field-error" role="alert">{errors.department}</p>
          )}

          <div className="form-actions">
            <button
              type="button"
              className="secondary-button"
              onClick={() => navigate('/students')}
            >
              Cancel
            </button>
            <button type="submit" className="primary-button">{submitLabel}</button>
          </div>
        </form>
      </div>
    </section>
  )
}

export default AddStudent
