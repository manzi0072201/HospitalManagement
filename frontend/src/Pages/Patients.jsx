import React, { useState, useEffect } from 'react'
import api from '../api/config'

const Patients = () => {
    const [patients, setPatients] = useState([])
    const [form, setForm] = useState({
        FirstName: '',
        LastName: '',
        Address: '',
        Telephone: '',
        Gender: 'Male',
        RegistrationDate: new Date().toISOString().split('T')[0]
    })
    const [editingId, setEditingId] = useState(null)
    const [showForm, setShowForm] = useState(false)

    const fetchPatients = React.useCallback(async () => {
        try {
            const { data } = await api.get('/patients')
            setPatients(data)
        } catch (err) {
            console.error(err)
        }
    }, [])

    useEffect(() => {
        // eslint-disable-next-line
        fetchPatients()
    }, [fetchPatients])

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        try {
            if (editingId) {
                await api.put(`/patients/${editingId}`, form)
            } else {
                await api.post('/patients', form)
            }
            fetchPatients()
            handleReset()
            alert('Success!')
        } catch (err) {
            alert(err.response?.data?.message || 'Error saving patient')
        }
    }

    const handleEdit = (p) => {
        setForm({
            FirstName: p.FirstName,
            LastName: p.LastName,
            Address: p.Address,
            Telephone: p.Telephone,
            Gender: p.Gender,
            RegistrationDate: p.RegistrationDate ? p.RegistrationDate.split('T')[0] : ''
        })
        setEditingId(p._id)
        setShowForm(true)
    }

    const handleDelete = async (id) => {
        if (!window.confirm('Delete this patient?')) return
        try {
            await api.delete(`/patients/${id}`)
            fetchPatients()
        } catch (error) {
            console.error(error)
            alert('Failed to delete')
        }
    }

    const handleReset = () => {
        setForm({
            FirstName: '',
            LastName: '',
            Address: '',
            Telephone: '',
            Gender: 'Male',
            RegistrationDate: new Date().toISOString().split('T')[0]
        })
        setEditingId(null)
        setShowForm(false)
    }

    return (
        <div className="container mx-auto p-6 bg-gray-50 min-h-screen">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold text-gray-800 tracking-tight">Patients Management</h1>
                <button 
                    onClick={() => setShowForm(!showForm)}
                    className={`px-5 py-2.5 rounded-lg font-medium transition-colors shadow-sm ${
                        showForm 
                        ? 'bg-gray-200 text-gray-700 hover:bg-gray-300' 
                        : 'bg-blue-600 text-white hover:bg-blue-700 shadow-blue-200'
                    }`}
                >
                    {showForm ? 'Close Form' : '+ Add New Patient'}
                </button>
            </div>

            {showForm && (
                <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100 mb-8 transform transition-all duration-300">
                    <h2 className="text-xl font-semibold mb-6 text-gray-700 border-b pb-2">
                        {editingId ? 'Edit Patient Details' : 'New Patient Registration'}
                    </h2>
                    <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-1">
                            <label className="text-sm font-medium text-gray-600">First Name</label>
                            <input name="FirstName" value={form.FirstName} onChange={handleChange} placeholder="e.g. John" className="w-full border border-gray-300 p-2.5 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none" required />
                        </div>
                        <div className="space-y-1">
                            <label className="text-sm font-medium text-gray-600">Last Name</label>
                            <input name="LastName" value={form.LastName} onChange={handleChange} placeholder="e.g. Doe" className="w-full border border-gray-300 p-2.5 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none" required />
                        </div>
                        <div className="space-y-1">
                            <label className="text-sm font-medium text-gray-600">Address</label>
                            <input name="Address" value={form.Address} onChange={handleChange} placeholder="e.g. 123 Main St" className="w-full border border-gray-300 p-2.5 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none" required />
                        </div>
                        <div className="space-y-1">
                            <label className="text-sm font-medium text-gray-600">Phone Number</label>
                            <input name="Telephone" value={form.Telephone} onChange={handleChange} placeholder="e.g. +1 555-0123" className="w-full border border-gray-300 p-2.5 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none" required />
                        </div>
                        <div className="space-y-1">
                            <label className="text-sm font-medium text-gray-600">Gender</label>
                            <select name="Gender" value={form.Gender} onChange={handleChange} className="w-full border border-gray-300 p-2.5 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none">
                                <option value="Male">Male</option>
                                <option value="Female">Female</option>
                            </select>
                        </div>
                        <div className="space-y-1">
                            <label className="text-sm font-medium text-gray-600">Registration Date</label>
                            <input type="date" name="RegistrationDate" value={form.RegistrationDate} onChange={handleChange} className="w-full border border-gray-300 p-2.5 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" required />
                        </div>
                        
                        <div className="md:col-span-2 flex gap-3 mt-4 pt-4 border-t border-gray-100">
                            <button type="submit" className="flex-1 bg-green-600 text-white py-2.5 rounded-lg hover:bg-green-700 font-semibold shadow hover:shadow-lg transition duration-200">
                                {editingId ? 'Update Changes' : 'Save Patient'}
                            </button>
                            <button type="button" onClick={handleReset} className="px-6 bg-gray-100 text-gray-600 py-2.5 rounded-lg hover:bg-gray-200 font-medium transition duration-200">
                                Cancel
                            </button>
                        </div>
                    </form>
                </div>
            )}

            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-200">
                <div className="overflow-x-auto">
                    <table className="min-w-full leading-normal">
                        <thead>
                            <tr>
                                <th className="px-6 py-4 border-b border-gray-200 bg-gray-50 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Patient Name</th>
                                <th className="px-6 py-4 border-b border-gray-200 bg-gray-50 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Contact</th>
                                <th className="px-6 py-4 border-b border-gray-200 bg-gray-50 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Address</th>
                                <th className="px-6 py-4 border-b border-gray-200 bg-gray-50 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Status</th>
                                <th className="px-6 py-4 border-b border-gray-200 bg-gray-50 text-center text-xs font-bold text-gray-500 uppercase tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {patients.map(p => (
                                <tr key={p._id} className="hover:bg-blue-50 transition duration-150">
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="flex items-center">
                                            <div className="flex-shrink-0 h-10 w-10 text-white bg-blue-500 rounded-full flex items-center justify-center font-bold text-lg">
                                                {p.FirstName[0]}
                                            </div>
                                            <div className="ml-4">
                                                <div className="text-sm font-semibold text-gray-900">{p.FirstName} {p.LastName}</div>
                                                <div className="text-xs text-gray-500">Reg: {p.RegistrationDate?.split('T')[0]}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="text-sm text-gray-900">{p.Telephone}</div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="text-sm text-gray-900 truncate max-w-xs" title={p.Address}>{p.Address}</div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${p.Gender === 'Male' ? 'bg-blue-100 text-blue-800' : 'bg-pink-100 text-pink-800'}`}>
                                            {p.Gender}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-center text-sm font-medium">
                                        <button onClick={() => handleEdit(p)} className="text-blue-600 hover:text-blue-900 mx-2 bg-blue-50 px-3 py-1 rounded hover:bg-blue-100 transition">Edit</button>
                                        <button onClick={() => handleDelete(p._id)} className="text-red-600 hover:text-red-900 mx-2 bg-red-50 px-3 py-1 rounded hover:bg-red-100 transition">Delete</button>
                                    </td>
                                </tr>
                            ))}
                             {patients.length === 0 && (
                                <tr>
                                    <td colSpan="5" className="px-6 py-12 text-center text-gray-500">
                                        <div className="flex flex-col items-center justify-center">
                                            <span className="text-4xl mb-2">🧑‍⚕️</span>
                                            <p className="text-lg font-medium">No patients found</p>
                                            <p className="text-sm text-gray-400">Add a new patient to get started.</p>
                                        </div>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}

export default Patients
