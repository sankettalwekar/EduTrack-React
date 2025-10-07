import React from 'react'
import { NavLink } from 'react-router'

function Home() {
  const container = {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #e3f2fd, #f8faff)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '60px 20px',
    textAlign: 'center',
    animation: 'fadeIn 1s ease-out',
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  }

  const heading = {
    fontSize: '2.4rem',
    fontWeight: '700',
    color: '#0d47a1',
    marginBottom: '12px',
    letterSpacing: '0.6px',
    animation: 'slideDown 1s ease-out',
  }

  const tagline = {
    color: '#37474f',
    fontSize: '1.15rem',
    marginBottom: '40px',
    maxWidth: '600px',
    animation: 'fadeIn 1.2s ease',
  }

  const cardGrid = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
    gap: '28px',
    width: '100%',
    maxWidth: '900px',
    marginTop: '25px',
  }

  const card = {
    background: 'rgba(255, 255, 255, 0.95)',
    borderRadius: '16px',
    padding: '28px 24px',
    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.08)',
    transition: 'all 0.3s ease',
    backdropFilter: 'blur(4px)',
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  }

  const icon = {
    fontSize: '2.5rem',
    marginBottom: '14px',
    color: '#1565c0',
  }

  const title = {
    fontWeight: '600',
    color: '#0d47a1',
    fontSize: '1.1rem',
    marginBottom: '10px',
  }

  const text = {
    color: '#546e7a',
    fontSize: '0.95rem',
    lineHeight: '1.5',
    marginBottom: '16px',
  }

  const button = {
    display: 'inline-block',
    background: 'linear-gradient(90deg, #1976d2, #42a5f5)',
    color: 'white',
    padding: '8px 18px',
    borderRadius: '8px',
    fontWeight: '600',
    textDecoration: 'none',
    transition: 'all 0.3s ease',
    boxShadow: '0 4px 12px rgba(25, 118, 210, 0.3)',
  }

  const footer = {
    marginTop: '60px',
    fontSize: '0.85rem',
    color: '#607d8b',
  }

  return (
    <div style={container}>
      <h1 style={heading}>📘 EduTrack Portal</h1>
      <p style={tagline}>
        Welcome to <strong>EduTrack</strong> — a smart, intuitive, and responsive platform for managing student
        information seamlessly. Designed with simplicity, performance, and modern education needs in mind.
      </p>

      <div style={cardGrid}>
        {/* Add Student Card */}
        <div
          style={card}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-8px)'
            e.currentTarget.style.boxShadow = '0 10px 28px rgba(25, 118, 210, 0.15)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)'
            e.currentTarget.style.boxShadow = '0 8px 24px rgba(0, 0, 0, 0.08)'
          }}
        >
          <div style={icon}>🧾</div>
          <h5 style={title}>Add Student Details</h5>
          <p style={text}>
            Register new students efficiently with structured forms and instant validation. Maintain data accuracy with ease.
          </p>
          <NavLink to="/student/add" style={button}>
            Add Student
          </NavLink>
        </div>

        {/* View Records Card */}
        <div
          style={card}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-8px)'
            e.currentTarget.style.boxShadow = '0 10px 28px rgba(25, 118, 210, 0.15)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)'
            e.currentTarget.style.boxShadow = '0 8px 24px rgba(0, 0, 0, 0.08)'
          }}
        >
          <div style={icon}>📊</div>
          <h5 style={title}>View Performance Data</h5>
          <p style={text}>
            Access a comprehensive view of student records with real-time updates and responsive table layouts.
          </p>
          <NavLink to="/student/display" style={button}>
            View Records
          </NavLink>
        </div>

        {/* Analytics Overview Card */}
        <div
          style={card}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-8px)'
            e.currentTarget.style.boxShadow = '0 10px 28px rgba(25, 118, 210, 0.15)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)'
            e.currentTarget.style.boxShadow = '0 8px 24px rgba(0, 0, 0, 0.08)'
          }}
        >
          <div style={icon}>⚙️</div>
          <h5 style={title}>Smart Insights</h5>
          <p style={text}>
            Get quick insights into student data trends and maintain organized academic records across departments.
          </p>
          <NavLink to="/student/display" style={button}>
            Explore More
          </NavLink>
        </div>
      </div>

      {/* Info Section */}
      <div
        style={{
          marginTop: '60px',
          maxWidth: '850px',
          textAlign: 'center',
          animation: 'fadeInUp 1s ease',
        }}
      >
        <h4 style={{ color: '#0d47a1', fontWeight: '600' }}>Why Choose EduTrack?</h4>
        <p style={{ color: '#546e7a', lineHeight: '1.7', marginTop: '12px', fontSize: '1rem' }}>
          🌐 Cloud-ready architecture | ⚡ Built with React.js + Axios | 🎯 Focused on performance and user experience  
          <br />📱 Fully responsive across all devices | 🧩 Modular, scalable, and developer-friendly
        </p>
      </div>

      {/* Footer */}
      <p style={footer}>© 2025 EduTrack | Crafted with ❤️ using React.js</p>

      <style>
        {`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
          }

          @keyframes slideDown {
            from { opacity: 0; transform: translateY(-30px); }
            to { opacity: 1; transform: translateY(0); }
          }

          @keyframes fadeInUp {
            from { opacity: 0; transform: translateY(40px); }
            to { opacity: 1; transform: translateY(0); }
          }

          @media (max-width: 768px) {
            h1 { font-size: 1.8rem !important; }
            p { font-size: 0.95rem !important; }
            div[style*="grid"] { grid-template-columns: 1fr !important; }
          }
        `}
      </style>
    </div>
  )
}

export default Home
