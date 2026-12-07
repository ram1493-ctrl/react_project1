import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

function Home() {
  const navigate = useNavigate()

  useEffect(() => {
    document.title = 'Student Management System'
  }, [])

  return (
    <section className="home-page">
      <h1>Student Management System</h1>
      <p className="welcome">
        Welcome to the Student Management System. Manage student records and
        keep your institute organized.
      </p>
      <button className="primary-button" onClick={() => navigate('/students')}>
        View Students
      </button>
    </section>
  )
}

export default Home
