import { Link, NavLink } from 'react-router-dom'

function Navbar() {
  return (
    <nav className="navbar">
      <Link className="brand" to="/">
        Student Portal
      </Link>
      <div className="nav-links">
        <NavLink to="/" end>
          Home
        </NavLink>
        <NavLink to="/students">
          Students
        </NavLink>
        <NavLink to="/student-data">
          Student Data
        </NavLink>
        <NavLink to="/add-student">
          Add Student
        </NavLink>
        <NavLink to="/registration">
          Registration
        </NavLink>
      </div>
    </nav>
  )
}

export default Navbar
