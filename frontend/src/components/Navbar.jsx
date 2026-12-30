
import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { Video, Menu, X } from "lucide-react"

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(
    localStorage.getItem("isLoggedIn") === "true"
  )

  const navigate = useNavigate()

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn")
    setIsLoggedIn(false)
    setMenuOpen(false)
    navigate("/")
  }

  return (
    <nav className="navbar">

      <Link to="/" className="logo">
        <Video size={26} />
        <span>ConnectMeet</span>
      </Link>

      <div className={`nav-links ${menuOpen ? "active" : ""}`}>

        <a href="/#features" onClick={() => setMenuOpen(false)}>
          Features
        </a>

        <a href="/#about" onClick={() => setMenuOpen(false)}>
          About
        </a>

        {isLoggedIn ? (
          <>
            <Link to="/dashboard" onClick={() => setMenuOpen(false)}>
              Dashboard
            </Link>

            <button onClick={handleLogout} className="nav-button">
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" onClick={() => setMenuOpen(false)}>
              Login
            </Link>

            <Link
              to="/register"
              className="nav-button"
              onClick={() => setMenuOpen(false)}
            >
              Get Started
            </Link>
          </>
        )}

      </div>

      <button
        className="menu-button"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? <X /> : <Menu />}
      </button>

    </nav>
  )
}

export default Navbar
