import { useEffect, useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import StudentList from './pages/StudentList'
import StudentData from './pages/StudentData'
import AddStudent from './pages/AddStudent'
import Registration from './pages/Registration'
import './App.css'

const initialStudents = [
  { id: 'STD_1', name: 'Arun', age: 21, department: 'Computer Science' },
  { id: 'STD_2', name: 'Priya', age: 22, department: 'Information Technology' },
  { id: 'STD_3', name: 'Kumar', age: 20, department: 'Computer Science' },
]

const normalizeStudentId = (student) => {
  if (String(student.id).startsWith('STD_')) return student

  const numericId = Number(student.id)
  if (Number.isInteger(numericId) && numericId >= 0) {
    return { ...student, id: `STD_${numericId}` }
  }

  return student
}

const loadStudents = () => {
  try {
    const savedStudents = localStorage.getItem('students')
    if (!savedStudents) return initialStudents

    const parsedStudents = JSON.parse(savedStudents)
    if (Array.isArray(parsedStudents)) return parsedStudents.map(normalizeStudentId)

    console.error('Saved student data must be an array.')
  } catch (error) {
    console.error('Unable to load saved student data from local storage.', error)
  }

  return initialStudents
}

function App() {
  const [students, setStudents] = useState(loadStudents)

  useEffect(() => {
    try {
      localStorage.setItem('students', JSON.stringify(students))
    } catch (error) {
      console.error('Unable to save student data to local storage.', error)
    }
  }, [students])

  const addStudent = (student) => {
    setStudents((currentStudents) => {
      const currentMaxId = Math.max(
        0,
        ...currentStudents.map(({ id }) => {
          const match = String(id).match(/^STD_(\d+)$/)
          return match ? Number(match[1]) : 0
        }),
      )
      return [...currentStudents, { ...student, id: `STD_${currentMaxId + 1}` }]
    })
  }

  const updateStudent = (studentId, updatedDetails) => {
    setStudents((currentStudents) =>
      currentStudents.map((student) =>
        student.id === studentId ? { ...student, ...updatedDetails } : student,
      ),
    )
  }

  const deleteStudent = (studentId) => {
    setStudents((currentStudents) =>
      currentStudents.filter((student) => student.id !== studentId),
    )
  }

  return (
    <BrowserRouter>
      <Navbar />
      <main className="app-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            path="/students"
            element={<StudentList students={students} />}
          />
          <Route
            path="/student-data"
            element={
              <StudentData
                students={students}
                onDeleteStudent={deleteStudent}
              />
            }
          />
          <Route
            path="/add-student"
            element={<AddStudent onAddStudent={addStudent} />}
          />
          <Route
            path="/registration"
            element={
              <Registration
                students={students}
                onRegister={addStudent}
                onUpdateStudent={updateStudent}
              />
            }
          />
          <Route
            path="/registration/:studentId"
            element={
              <Registration
                students={students}
                onRegister={addStudent}
                onUpdateStudent={updateStudent}
              />
            }
          />
        </Routes>
      </main>
    </BrowserRouter>
  )
}

export default App
