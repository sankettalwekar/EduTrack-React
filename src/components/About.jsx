import React from 'react'

function About() {
  return (
    <div
      className="container mt-5 p-5"
      style={{
        background: 'linear-gradient(135deg, #f9fafc, #eef2f7)',
        borderRadius: '16px',
        boxShadow: '0 8px 24px rgba(0, 0, 0, 0.08)',
        animation: 'fadeIn 1s ease-in-out',
      }}
    >
      <h2
        className="text-center mb-4"
        style={{
          color: '#0d47a1',
          fontWeight: '700',
          letterSpacing: '1px',
          fontSize: '2rem',
          textTransform: 'uppercase',
        }}
      >
        About EduTrack
      </h2>

      <p
        className="text-center"
        style={{
          maxWidth: '850px',
          margin: '0 auto',
          color: '#555',
          fontSize: '1.05rem',
          lineHeight: '1.8',
        }}
      >
        <strong>EduTrack</strong> is a modern academic management platform designed to
        simplify the process of handling student information, performance monitoring, and
        academic analytics. Our mission is to empower educators and institutions through
        efficient data management and insightful tools.
      </p>

      <div className="row text-center mt-5">
        <div className="col-md-4 mb-4">
          <div
            style={{
              backgroundColor: '#ffffff',
              borderRadius: '14px',
              padding: '30px',
              boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
              transition: 'transform 0.3s ease, box-shadow 0.3s ease',
            }}
            className="about-card"
          >
            <div style={{ fontSize: '2.2rem', color: '#1976d2' }}>📚</div>
            <h5 style={{ fontWeight: '600', marginTop: '15px', color: '#0d47a1' }}>
              Simplified Management
            </h5>
            <p style={{ color: '#444', fontSize: '0.95rem' }}>
              Effortlessly handle student records, attendance, and grades with ease and accuracy.
            </p>
          </div>
        </div>

        <div className="col-md-4 mb-4">
          <div
            style={{
              backgroundColor: '#ffffff',
              borderRadius: '14px',
              padding: '30px',
              boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
              transition: 'transform 0.3s ease, box-shadow 0.3s ease',
            }}
            className="about-card"
          >
            <div style={{ fontSize: '2.2rem', color: '#388e3c' }}>📈</div>
            <h5 style={{ fontWeight: '600', marginTop: '15px', color: '#1b5e20' }}>
              Data-Driven Insights
            </h5>
            <p style={{ color: '#444', fontSize: '0.95rem' }}>
              Leverage performance analytics to improve teaching outcomes and student engagement.
            </p>
          </div>
        </div>

        <div className="col-md-4 mb-4">
          <div
            style={{
              backgroundColor: '#ffffff',
              borderRadius: '14px',
              padding: '30px',
              boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
              transition: 'transform 0.3s ease, box-shadow 0.3s ease',
            }}
            className="about-card"
          >
            <div style={{ fontSize: '2.2rem', color: '#f57c00' }}>🤝</div>
            <h5 style={{ fontWeight: '600', marginTop: '15px', color: '#e65100' }}>
              Collaborative Platform
            </h5>
            <p style={{ color: '#444', fontSize: '0.95rem' }}>
              Foster communication and collaboration between teachers, students, and administrators.
            </p>
          </div>
        </div>
      </div>

      <div className="text-center mt-5">
        <h4 style={{ color: '#0d47a1', fontWeight: '700', marginBottom: '10px' }}>
          Our Vision
        </h4>
        <p
          style={{
            color: '#555',
            maxWidth: '700px',
            margin: '0 auto',
            fontSize: '1rem',
            lineHeight: '1.7',
          }}
        >
          At <strong>EduTrack</strong>, we envision a future where technology bridges the
          gap between education and innovation — empowering every institution to achieve
          excellence with ease, transparency, and smart insights.
        </p>
      </div>

      <div className="text-center mt-5">
        <button
          style={{
            backgroundColor: '#0d47a1',
            color: 'white',
            border: 'none',
            borderRadius: '25px',
            padding: '12px 30px',
            fontWeight: '600',
            fontSize: '1rem',
            transition: 'all 0.3s ease',
            boxShadow: '0 4px 15px rgba(13,71,161,0.3)',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-3px)'
            e.currentTarget.style.boxShadow = '0 6px 18px rgba(13,71,161,0.45)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)'
            e.currentTarget.style.boxShadow = '0 4px 15px rgba(13,71,161,0.3)'
          }}
        >
          Learn More
        </button>
      </div>

      <style>
        {`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(15px); }
            to { opacity: 1; transform: translateY(0); }
          }

          .about-card:hover {
            transform: translateY(-10px);
            box-shadow: 0 8px 20px rgba(0,0,0,0.15);
          }
        `}
      </style>
    </div>
  )
}

export default About
