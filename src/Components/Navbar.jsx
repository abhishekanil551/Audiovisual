import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <Link 
        to="/" 
        style={{ 
          textDecoration: "none", 
          color: "inherit",
          display: "flex" 
        }}
      >
        <h2 style={{
          margin: 0,
          fontFamily: "'Syncopate', sans-serif", 
          textTransform: "uppercase",
          letterSpacing: "12px", 
          fontSize: "1.2rem",
          cursor: "pointer"
        }}>
          Audiovisual
        </h2>
      </Link>
    </nav>
  );
}
export default Navbar;