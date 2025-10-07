import React from 'react'

function Contact() {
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
        Contact Us
      </h2>

      <p
        className="text-center mb-5"
        style={{
          maxWidth: '800px',
          margin: '0 auto',
          color: '#555',
          fontSize: '1.05rem',
          lineHeight: '1.7',
        }}
      >
        Have questions or need support? Reach out to our team, and we'll be happy to assist
        you. You can fill out the form below or use the contact details provided.
      </p>

      <div className="row">
        {/* Contact Form */}
        <div className="col-md-6 mb-4">
          <form>
            <div className="mb-3">
              <label className="form-label" style={{ fontWeight: '600' }}>Name</label>
              <input
                type="text"
                className="form-control"
                placeholder="Your Name"
                style={{ borderRadius: '8px', boxShadow: '0 2px 6px rgba(0,0,0,0.1)' }}
              />
            </div>
            <div className="mb-3">
              <label className="form-label" style={{ fontWeight: '600' }}>Email</label>
              <input
                type="email"
                className="form-control"
                placeholder="Your Email"
                style={{ borderRadius: '8px', boxShadow: '0 2px 6px rgba(0,0,0,0.1)' }}
              />
            </div>
            <div className="mb-3">
              <label className="form-label" style={{ fontWeight: '600' }}>Message</label>
              <textarea
                className="form-control"
                rows="5"
                placeholder="Your Message"
                style={{ borderRadius: '8px', boxShadow: '0 2px 6px rgba(0,0,0,0.1)' }}
              ></textarea>
            </div>
            <button
              type="submit"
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
              Send Message
            </button>
          </form>
        </div>

        {/* Contact Info */}
        <div className="col-md-6">
          <div
            style={{
              backgroundColor: '#ffffff',
              borderRadius: '14px',
              padding: '30px',
              boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
              transition: 'transform 0.3s ease, box-shadow 0.3s ease',
            }}
            className="info-card"
          >
            <h5 style={{ color: '#0d47a1', fontWeight: '600', marginBottom: '20px' }}>
              Get in Touch
            </h5>
            <p style={{ color: '#444', fontSize: '1rem', marginBottom: '10px' }}>
              📍 Address: 123 EduTrack Lane, Knowledge City
            </p>
            <p style={{ color: '#444', fontSize: '1rem', marginBottom: '10px' }}>
              📧 Email: support@edutrack.com
            </p>
            <p style={{ color: '#444', fontSize: '1rem', marginBottom: '10px' }}>
              📞 Phone: +91 9876543210
            </p>
            <p style={{ color: '#444', fontSize: '1rem' }}>
              ⏰ Mon - Fri: 9:00 AM - 6:00 PM
            </p>
          </div>
        </div>
      </div>

      {/* Animations */}
      <style>
        {`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(15px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .info-card:hover {
            transform: translateY(-8px);
            box-shadow: 0 8px 20px rgba(0,0,0,0.15);
          }
        `}
      </style>
    </div>
  )
}

export default Contact
