import React from 'react'
import { NavLink } from 'react-router'

function Header() {
  const navbarStyle = {
    background: 'linear-gradient(90deg, #1565c0, #42a5f5)',
    boxShadow: '0 3px 10px rgba(0,0,0,0.1)',
    position: 'sticky',
    top: 0,
    zIndex: 1000,
    transition: 'all 0.3s ease-in-out',
    animation: 'fadeDown 0.7s ease-in-out',
  }

  const brandStyle = {
    color: '#fff',
    fontWeight: '700',
    fontSize: '1.4rem',
    letterSpacing: '1px',
    textTransform: 'uppercase',
    textShadow: '0 1px 2px rgba(0,0,0,0.3)',
    transition: 'transform 0.3s ease, color 0.3s ease',
  }

  const linkStyle = {
    color: '#e3f2fd',
    fontWeight: '500',
    fontSize: '1rem',
    margin: '0 10px',
    transition: 'color 0.3s ease, transform 0.3s ease',
  }

  const activeLinkStyle = {
    color: '#fff',
    borderBottom: '2px solid #fff',
  }

  const handleHover = (e, enter) => {
    e.target.style.color = enter ? '#fff' : '#e3f2fd'
    e.target.style.transform = enter ? 'translateY(-2px)' : 'translateY(0)'
  }

  return (
    <div>
      <nav className="navbar navbar-expand-lg" style={navbarStyle}>
        <div className="container-fluid">
          <NavLink
            className="navbar-brand"
            to="#"
            style={brandStyle}
            onMouseEnter={(e) => (e.target.style.transform = 'scale(1.05)')}
            onMouseLeave={(e) => (e.target.style.transform = 'scale(1)')}
          >
            EduTrack
          </NavLink>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNavAltMarkup"
            aria-controls="navbarNavAltMarkup"
            aria-expanded="false"
            aria-label="Toggle navigation"
            style={{ borderColor: '#fff' }}
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarNavAltMarkup">
            <div className="navbar-nav ms-auto">
              <NavLink
                className="nav-link"
                aria-current="page"
                to="/"
                style={({ isActive }) => ({ ...linkStyle, ...(isActive ? activeLinkStyle : {}) })}
                onMouseEnter={(e) => handleHover(e, true)}
                onMouseLeave={(e) => handleHover(e, false)}
              >
                Home
              </NavLink>
              <NavLink
                className="nav-link"
                to="/student/add"
                style={({ isActive }) => ({ ...linkStyle, ...(isActive ? activeLinkStyle : {}) })}
                onMouseEnter={(e) => handleHover(e, true)}
                onMouseLeave={(e) => handleHover(e, false)}
              >
                Add Student
              </NavLink>
              <NavLink
                className="nav-link"
                to="/student/display"
                style={({ isActive }) => ({ ...linkStyle, ...(isActive ? activeLinkStyle : {}) })}
                onMouseEnter={(e) => handleHover(e, true)}
                onMouseLeave={(e) => handleHover(e, false)}
              >
                Students
              </NavLink>
              <NavLink
                className="nav-link"
                to="/about"
                style={({ isActive }) => ({ ...linkStyle, ...(isActive ? activeLinkStyle : {}) })}
                onMouseEnter={(e) => handleHover(e, true)}
                onMouseLeave={(e) => handleHover(e, false)}
              >
                About
              </NavLink>
              <NavLink
                className="nav-link"
                to="/contact"
                style={({ isActive }) => ({ ...linkStyle, ...(isActive ? activeLinkStyle : {}) })}
                onMouseEnter={(e) => handleHover(e, true)}
                onMouseLeave={(e) => handleHover(e, false)}
              >
                Contact
              </NavLink>
            </div>
          </div>
        </div>
      </nav>

      <style>
        {`
          @keyframes fadeDown {
            from { opacity: 0; transform: translateY(-10px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .navbar-nav .nav-link {
            position: relative;
          }
          .navbar-nav .nav-link::after {
            content: '';
            position: absolute;
            width: 0%;
            height: 2px;
            left: 0;
            bottom: 0;
            background-color: white;
            transition: width 0.3s ease;
          }
          .navbar-nav .nav-link:hover::after {
            width: 100%;
          }
        `}
      </style>
    </div>
  )
}

export default Header
