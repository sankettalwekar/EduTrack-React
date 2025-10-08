import { useEffect, useState } from 'react'
import axios from 'axios'
import { NavLink } from 'react-router'

function DisplayStudent() {
  const [student, setStudent] = useState([])

  async function fetchData() {
    const res = await axios.get('https://caebee905c8954b44aaa.free.beeceptor.com/api/users/')
    setStudent(res.data)
  }

  useEffect(() => { fetchData() }, [])

  async function deleteData(id) {
    if (window.confirm('Are you sure you want to delete this student?')) {
      await axios.delete(`https://caebee905c8954b44aaa.free.beeceptor.com/api/users/${id}/`)
      alert('Deleted successfully!')
      await fetchData()
    }
  }

  // === Inline Styles ===
  const containerStyle = {
    background: 'linear-gradient(135deg, #f8faff, #e3f2fd)',
    borderRadius: '16px',
    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.05)',
    padding: '36px',
    marginTop: '50px',
    animation: 'fadeIn 0.8s ease-out',
  }

  const titleStyle = {
    textAlign: 'center',
    color: '#1a237e',
    fontWeight: 700,
    fontSize: '1.7rem',
    letterSpacing: '0.4px',
    marginBottom: '30px',
  }

  const tableWrapper = {
    background: '#ffffff',
    borderRadius: '12px',
    boxShadow: '0 4px 18px rgba(0, 0, 0, 0.06)',
    overflow: 'hidden',
    padding: '10px',
  }

  const tableStyle = {
    width: '100%',
    borderCollapse: 'collapse',
    fontSize: '0.95rem',
  }

  const headerStyle = {
    backgroundColor: '#0d47a1',
    color: 'white',
    textAlign: 'center',
    padding: '12px 10px',
    fontWeight: 600,
    letterSpacing: '0.3px',
  }

  const rowStyle = {
    transition: 'all 0.25s ease',
  }

  const cellStyle = {
    padding: '14px 16px',
    textAlign: 'center',
    borderBottom: '1px solid #e0e0e0',
    backgroundColor: '#fdfdfd',
  }

  const btnBase = {
    fontSize: '13px',
    borderRadius: '6px',
    padding: '6px 12px',
    border: 'none',
    color: '#fff',
    transition: 'all 0.25s ease',
    textDecoration: 'none'
  }

  const updateBtn = {
    ...btnBase,
    backgroundColor: '#1a73e8',
  }

  const deleteBtn = {
    ...btnBase,
    backgroundColor: '#e53935',
  }

  return (
    <div className="container" style={containerStyle}>
      <h3 style={titleStyle}>Student Records</h3>

      <div style={tableWrapper}>
        <table style={tableStyle}>
          <thead>
            <tr>
              <th style={headerStyle}>Name</th>
              <th style={headerStyle}>Roll No</th>
              <th style={headerStyle}>Marks</th>
              <th style={headerStyle}>Action</th>
            </tr>
          </thead>

          <tbody>
            {student.map((e, index) => (
              <tr
                key={e.id}
                style={{
                  ...rowStyle,
                  animation: `slideUp 0.4s ease ${(index + 1) * 0.1}s forwards`,
                }}
                onMouseEnter={(ev) => {
                  ev.currentTarget.style.backgroundColor = '#eef3ff'
                  ev.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.04)'
                }}
                onMouseLeave={(ev) => {
                  ev.currentTarget.style.backgroundColor = 'transparent'
                  ev.currentTarget.style.boxShadow = 'none'
                }}
              >
                <td style={cellStyle}>{e.name}</td>
                <td style={cellStyle}>{e.roll}</td>
                <td style={cellStyle}>{e.marks}</td>
                <td style={cellStyle}>
                  <NavLink
                    to={`/student/update/${e.id}`}
                    style={updateBtn}
                    onMouseEnter={(ev) => (ev.currentTarget.style.transform = 'scale(1.05)')}
                    onMouseLeave={(ev) => (ev.currentTarget.style.transform = 'scale(1)')}
                  >
                    Update
                  </NavLink>
                  <button
                    onClick={() => deleteData(e.id)}
                    style={{ ...deleteBtn, marginLeft: '8px' }}
                    onMouseEnter={(ev) => (ev.currentTarget.style.transform = 'scale(1.05)')}
                    onMouseLeave={(ev) => (ev.currentTarget.style.transform = 'scale(1)')}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Inline animations */}
      <style>
        {`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
          }

          @keyframes slideUp {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
          }

          @media (max-width: 768px) {
            h3 {
              font-size: 1.4rem !important;
            }
            table {
              font-size: 0.85rem !important;
            }
            button, a {
              font-size: 12px !important;
              padding: 5px 8px !important;
            }
          }
        `}
      </style>
    </div>
  )
}

export default DisplayStudent
