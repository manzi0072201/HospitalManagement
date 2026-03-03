import React, { useState } from 'react'
import api from '../api/config'
import { useNavigate, Link } from 'react-router-dom'

const Login = ({ onLogin }) => {
  const [data, setData] = useState({
    Email: '',
    Password: ''
  })
  const navigate = useNavigate()

  const handleChange = (e) => {
    setData({...data, [e.target.name]: e.target.value})
  }

  const submit = async (e) => {
    e.preventDefault()
    try {
      const res = await api.post('/auth/login', data)
      localStorage.setItem('token', res.data.token)
      api.defaults.headers.common['Authorization'] = `Bearer ${res.data.token}`
      onLogin && onLogin()
      navigate('/')
    } catch (err) {
      alert(err.response?.data?.message || 'Login failed')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form onSubmit={submit} className="w-full max-w-sm bg-white p-6 rounded shadow-lg">
        <h2 className="text-2xl font-bold mb-6 text-center text-blue-600">HMS Login</h2>
        
        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-bold mb-2">Email</label>
          <input 
            name="Email" 
            type="email" 
            value={data.Email} 
            onChange={handleChange} 
            placeholder="Enter your email" 
            className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required 
          />
        </div>

        <div className="mb-6">
          <label className="block text-gray-700 text-sm font-bold mb-2">Password</label>
          <input 
            name="Password" 
            type="password" 
            value={data.Password} 
            onChange={handleChange} 
            placeholder="Enter your password" 
            className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required 
          />
        </div>

        <button type="submit" className="w-full bg-blue-600 text-white font-bold py-2 px-4 rounded hover:bg-blue-700 transition duration-300">
          Login
        </button>
        <p className="mt-4 text-center text-sm text-gray-600">
          Don't have an account? <Link to="/register" className="text-blue-500 hover:text-blue-700">Register</Link>
        </p>
      </form>
    </div>
  )
}

export default Login
