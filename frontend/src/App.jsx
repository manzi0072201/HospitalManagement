import React, { useState, useEffect } from 'react'
import NavBar from './components/NavBar'
import Department from './Pages/Department'
import Doctors from './Pages/Doctors'
import Patients from './Pages/Patients'
import Bill from './Pages/Bill'
import Login from './Pages/Login'
import Register from './Pages/Register'

import{BrowserRouter as Router, Routes, Route, Navigate} from 'react-router-dom'
import api from './api/config'

const Protected = ({ children }) => {
  const token = localStorage.getItem('token')
  
  if (!token) return <Navigate to="/login" replace />
  
  // Side effects should be in useEffect, but for auth header setup 
  // it's acceptable to do it here for simplicity or move it to an effect.
  // However, simple assignment is better handled in the main App effect or interceptors.
  
  return children
}

const App = () => {
  const [loggedIn, setLoggedIn] = useState(false)

  useEffect(() => {
    const checkAuth = () => {
        const token = localStorage.getItem('token')
        if (token) {
          api.defaults.headers.common['Authorization'] = `Bearer ${token}`
          setLoggedIn(true)
        }
    }
    checkAuth()
  }, [])

  return (
    <div className="bg-gray-50 min-h-screen">
      <Router>
        <NavBar isLoggedIn={loggedIn} />  
        <div className="p-4">
          <Routes>
            <Route path="/login" element={<Login onLogin={() => setLoggedIn(true)} />} />
            <Route path="/register" element={<Register onRegister={() => setLoggedIn(true)} />} />
            
            {/* Protected Routes */}
            <Route path="/" element={<Protected><Patients /></Protected>} />
            <Route path="/doctors" element={<Protected><Doctors /></Protected>} />
            <Route path="/departments" element={<Protected><Department /></Protected>} />
            <Route path="/bills" element={<Protected><Bill /></Protected>} />
            
            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </Router>
    </div>
  )
}

export default App