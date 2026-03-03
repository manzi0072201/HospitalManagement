import React from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import api from '../api/config'

const NavBar = ({ isLoggedIn = false }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const linkStyle = (path) => 
    `px-4 py-2 rounded-lg transition-all font-medium ${
      location.pathname === path 
        ? "bg-blue-600 text-white shadow-md transform scale-105" 
        : "text-gray-600 hover:bg-blue-50 hover:text-blue-600"
    }`;

  const handleLogout = () => {
    localStorage.removeItem('token');
    delete api.defaults.headers.common['Authorization'];
    navigate('/login');
    window.location.reload();
  };

  return (
    <nav className="bg-white shadow-lg border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center">
               <span className="text-2xl font-bold text-blue-600 tracking-tighter">
                🏥 HMS<span className="text-gray-400 font-light">Pro</span>
              </span>
            </Link>
          </div>
          
          <div className="hidden md:flex items-center space-x-1">
            {isLoggedIn ? (
              <>
                <Link to="/" className={linkStyle("/")}> 
                  Patients
                </Link>
                <Link to="/doctors" className={linkStyle("/doctors")}>
                  Doctors
                </Link>
                <Link to="/departments" className={linkStyle("/departments")}>
                  Departments
                </Link>
                <Link to="/bills" className={linkStyle("/bills")}>
                  Billing
                </Link>
                {/* 
                <Link to="/Salaryform" className={linkStyle("/Salaryform")}>
                  Bill Form
                </Link>
                <Link to="/Report" className={linkStyle("/Report")}>
                  Report
                </Link> 
                */}
                <div className="ml-4 pl-4 border-l border-gray-200">
                  <button 
                    onClick={handleLogout}
                    className="px-4 py-2 bg-red-50 hover:bg-red-100 text-red-600 rounded-lg font-medium transition-colors border border-red-200"
                  >
                    Logout
                  </button>
                </div>
              </>
            ) : (
              <div className="flex space-x-4">
                <Link to="/login" className="text-gray-600 hover:text-blue-600 font-medium px-3 py-2">Login</Link>
                <Link to="/register" className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition shadow">Register</Link>
              </div>
            )}
          </div>
          
          {/* Mobile menu button could go here */}
        </div>
      </div>
    </nav>
  )
}

export default NavBar