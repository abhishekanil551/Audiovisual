import { Link } from "react-router-dom"
import { useState, useRef } from "react"

function Navbar() {
  const [open, setOpen] = useState(false)
  const timerRef = useRef(null)

  const handleEnter = () => {
    clearTimeout(timerRef.current)
    setOpen(true)
  }

  const handleLeave = () => {
    timerRef.current = setTimeout(() => {
      setOpen(false)
    }, 400) 
  }

  return (
    <nav className="navbar">
      <div
        className="hover-container"
        onMouseEnter={handleEnter}
        onMouseLeave={handleLeave}
      >
        <Link to="/" className="nav-title">
          Audiovisual
        </Link>

        {open && (
          <ul className="dropdown">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/favorites">Favorites</Link></li>
          </ul>
        )}
      </div>
    </nav>
  )
}

export default Navbar
