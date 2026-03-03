import React, { useState, useEffect } from 'react'
import api from '../api/config'
import { useNavigate, Link } from 'react-router-dom'

const Register = () => {
  const [data, setData] = useState({
    FirstName: '',
    LastName: '',
    Email: '',
    Password: '',
    Specialization: '',
    Telephone: '',
    DepartmentCode: ''
  })
  const [departments, setDepartments] = useState([])
  const navigate = useNavigate()

  useEffect(() => {
    const fetchDepartments = async () => {
      try {
        const res = await api.get('/departments')
        setDepartments(res.data)
      } catch (err) {
        console.error("Failed to load departments", err)
      }
    }
    fetchDepartments()
  }, [])

  const handleChange = (e) => {
    setData({...data, [e.target.name]: e.target.value})
  }

  const submit = async (e) => {
    if (!data.DepartmentCode) {
      alert("Please select a department")
      return
    }

    e.preventDefault()
    try {
      await api.post('/auth/register', data)
      alert("Registration Successful! Please login.")
      navigate('/login')
    } catch (err) {
      alert(err.response?.data?.message || 'Registration failed')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 py-10">
      <form onSubmit={submit} className="w-full max-w-lg bg-white p-8 rounded shadow-lg">
        <h2 className="text-2xl font-bold mb-6 text-center text-blue-600">Doctor Registration</h2>
        
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-gray-700 text-sm font-bold mb-2">First Name</label>
            <input name="FirstName" value={data.FirstName} onChange={handleChange} className="w-full px-3 py-2 border rounded" required />
          </div>
          <div>
            <label className="block text-gray-700 text-sm font-bold mb-2">Last Name</label>
            <input name="LastName" value={data.LastName} onChange={handleChange} className="w-full px-3 py-2 border rounded" required />
          </div>
        </div>

        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-bold mb-2">Email</label>
          <input name="Email" type="email" value={data.Email} onChange={handleChange} className="w-full px-3 py-2 border rounded" required />
        </div>

        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-bold mb-2">Password</label>
          <input name="Password" type="password" value={data.Password} onChange={handleChange} className="w-full px-3 py-2 border rounded" required />
        </div>

        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-gray-700 text-sm font-bold mb-2">Specialization</label>
            <input name="Specialization" value={data.Specialization} onChange={handleChange} className="w-full px-3 py-2 border rounded" required />
          </div>
          <div>
            <label className="block text-gray-700 text-sm font-bold mb-2">Phone</label>
            <input name="Telephone" value={data.Telephone} onChange={handleChange} className="w-full px-3 py-2 border rounded" required />
          </div>
        </div>

        <div className="mb-6">
          <label className="block text-gray-700 text-sm font-bold mb-2">Department</label>
          <select name="DepartmentCode" value={data.DepartmentCode} onChange={handleChange} className="w-full px-3 py-2 border rounded" required>
            <option value="">Select Department</option>
            {departments.map(dept => (
              <option key={dept._id} value={dept._id}>{dept.DepartmentName}</option>
            ))}
          </select>
          {departments.length === 0 && <p className="text-xs text-red-500 mt-1">No departments found. Please ask admin to add one.</p>}
        </div>

        <button type="submit" className="w-full bg-blue-600 text-white font-bold py-2 px-4 rounded hover:bg-blue-700">Register</button>
        <p className="mt-4 text-center text-sm text-gray-600">
           Already have an account? <Link to="/login" className="text-blue-500 hover:text-blue-700">Login</Link>
        </p>
      </form>
    </div>
  )
}

export default Register
