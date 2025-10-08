import { useForm } from 'react-hook-form'
import axios from 'axios'
import { useNavigate } from 'react-router'

function AddStudent() {
  const { handleSubmit, register } = useForm()
  const nav = useNavigate()

  async function saveData(data) {
    try {
      const res = await axios.post('https://caebee905c8954b44aaa.free.beeceptor.com/api/users/', data)
      alert('Successfully added!')
      console.log('res-->', res)
      nav('/student/display')
    } catch (error) {
      alert('Something went wrong!')
    }
  }

  // Inline Styles
  const containerStyle = {
    minHeight: '100vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    background: 'linear-gradient(135deg, #e3f2fd, #f8faff)',
    animation: 'fadeIn 0.8s ease-out',
  }

  const formCard = {
    background: 'rgba(255, 255, 255, 0.9)',
    backdropFilter: 'blur(8px)',
    padding: '40px 50px',
    borderRadius: '16px',
    boxShadow: '0 10px 28px rgba(0, 0, 0, 0.08)',
    width: '100%',
    maxWidth: '480px',
    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
  }

  const headingStyle = {
    textAlign: 'center',
    marginBottom: '28px',
    color: '#1565c0',
    fontWeight: '700',
    letterSpacing: '0.5px',
  }

  const labelStyle = {
    fontWeight: '600',
    color: '#0d47a1',
    fontSize: '0.95rem',
    marginBottom: '6px',
    display: 'block',
  }

  const inputStyle = {
    border: '1px solid #bbdefb',
    borderRadius: '8px',
    padding: '10px 12px',
    width: '100%',
    marginBottom: '18px',
    transition: 'all 0.2s ease',
  }

  const buttonStyle = {
    background: 'linear-gradient(90deg, #1976d2, #42a5f5)',
    border: 'none',
    color: '#fff',
    fontWeight: '600',
    borderRadius: '8px',
    padding: '10px 16px',
    width: '100%',
    cursor: 'pointer',
    boxShadow: '0 3px 10px rgba(25, 118, 210, 0.3)',
    transition: 'all 0.3s ease',
  }

  return (
    <div style={containerStyle}>
      <form
        onSubmit={handleSubmit(saveData)}
        style={formCard}
        onMouseEnter={(ev) => {
          ev.currentTarget.style.transform = 'scale(1.02)'
          ev.currentTarget.style.boxShadow = '0 14px 30px rgba(0,0,0,0.1)'
        }}
        onMouseLeave={(ev) => {
          ev.currentTarget.style.transform = 'scale(1)'
          ev.currentTarget.style.boxShadow = '0 10px 28px rgba(0,0,0,0.08)'
        }}
      >
        <h3 style={headingStyle}>🎓 Student Form</h3>

        <label style={labelStyle}>Roll:</label>
        <input type="number" {...register('roll')} style={inputStyle}
          onFocus={(e) => (e.target.style.boxShadow = '0 0 6px rgba(33,150,243,0.5)')}
          onBlur={(e) => (e.target.style.boxShadow = 'none')}
        />

        <label style={labelStyle}>Name:</label>
        <input type="text" {...register('name')} style={inputStyle}
          onFocus={(e) => (e.target.style.boxShadow = '0 0 6px rgba(33,150,243,0.5)')}
          onBlur={(e) => (e.target.style.boxShadow = 'none')}
        />

        <label style={labelStyle}>Marks:</label>
        <input type="number" {...register('marks')} style={inputStyle}
          onFocus={(e) => (e.target.style.boxShadow = '0 0 6px rgba(33,150,243,0.5)')}
          onBlur={(e) => (e.target.style.boxShadow = 'none')}
        />

        <button
          type="submit"
          style={buttonStyle}
          onMouseEnter={(e) => {
            e.target.style.transform = 'scale(1.03)'
            e.target.style.boxShadow = '0 6px 14px rgba(25,118,210,0.4)'
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = 'scale(1)'
            e.target.style.boxShadow = '0 3px 10px rgba(25,118,210,0.3)'
          }}
        >
          Add Student
        </button>

        {/* Subtle Animations */}
        <style>
          {`
            @keyframes fadeIn {
              from { opacity: 0; transform: translateY(20px); }
              to { opacity: 1; transform: translateY(0); }
            }
            @media (max-width: 768px) {
              form { padding: 30px !important; }
              h3 { font-size: 1.4rem !important; }
            }
          `}
        </style>
      </form>
    </div>
  )
}

export default AddStudent
