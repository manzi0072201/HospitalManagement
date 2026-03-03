import React, { useState, useEffect } from 'react'
import api from '../api/config'

const Department = () => {
    const [departments, setDepartments] = useState([])
    const [name, setName] = useState('')
    
    const fetchData = React.useCallback(async () => {
        try {
            const res = await api.get('/departments')
            setDepartments(res.data)
        } catch (err) {
            console.error(err)
        }
    }, [])

    useEffect(() => {
        // eslint-disable-next-line
        fetchData()
    }, [fetchData])

    const handleSubmit = async (e) => {
        e.preventDefault()
        try {
            await api.post('/departments', { DepartmentName: name })
            setName('')
            fetchData()
            alert('Department added!')
        } catch (err) {
            alert(err.response?.data?.message || 'Error')
        }
    }

    return (
        <div className="container mx-auto p-4 max-w-2xl bg-gray-50 min-h-screen">
            <h1 className="text-3xl font-bold mb-6 text-gray-800 text-center">Departments</h1>
            
            <form onSubmit={handleSubmit} className="flex gap-4 mb-8 bg-white p-6 rounded-lg shadow-md border border-gray-200">
                <input 
                    value={name} 
                    onChange={e => setName(e.target.value)} 
                    placeholder="Enter Department Name" 
                    className="flex-1 border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition duration-200" 
                    required 
                />
                <button type="submit" className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 font-semibold transition duration-200 shadow hover:shadow-lg">
                    Add Department
                </button>
            </form>

            <div className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-200">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-100">
                        <tr>
                            <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Department Name</th>
                            <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider hidden sm:table-cell">ID</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {departments.map(d => (
                            <tr key={d._id} className="hover:bg-gray-50 transition duration-150">
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-medium">{d.DepartmentName}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 font-mono text-xs hidden sm:table-cell">{d._id}</td>
                            </tr>
                        ))}
                         {departments.length === 0 && (
                            <tr>
                                <td colSpan="2" className="px-6 py-8 text-center text-gray-500 italic">No departments found. Add one above!</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default Department
