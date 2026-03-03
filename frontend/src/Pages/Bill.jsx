import React, { useState, useEffect } from 'react'
import api from '../api/config'

const Bill = () => {
    const [bills, setBills] = useState([])
    const [patients, setPatients] = useState([])
    const [doctors, setDoctors] = useState([])
    const [newBill, setNewBill] = useState({
        consultationFee: '',
        LabaratoryFee: '',
        PaymentDate: '',
        patientNumber: '',
        doctorID: ''
    })

    const fetchBills = React.useCallback(async () => {
        try {
            const res = await api.get('/bills')
            setBills(res.data)
        } catch (err) {
            console.error(err)
        }
    }, [])

    const fetchPatients = React.useCallback(async () => {
        try {
            const res = await api.get('/patients')
            setPatients(res.data)
        } catch (err) {
            console.error(err)
        }
    }, [])

    const fetchDoctors = React.useCallback(async () => {
        try {
            const res = await api.get('/doctors')
            setDoctors(res.data)
        } catch (err) {
            console.error(err)
        }
    }, [])

    useEffect(() => {
        // eslint-disable-next-line
        fetchBills()
        fetchPatients()
        fetchDoctors()
    }, [fetchBills, fetchPatients, fetchDoctors])

    const handleChange = (e) => {
        setNewBill({ ...newBill, [e.target.name]: e.target.value })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        try {
            await api.post('/bills', newBill)
            setNewBill({
                consultationFee: '',
                LabaratoryFee: '',
                PaymentDate: '',
                patientNumber: '',
                doctorID: ''
            })
            fetchBills()
            alert('Bill added successfully!')
        } catch (err) {
            console.error("Error adding bill:", err)
            // alert(err.response?.data?.error || 'Error adding bill') 
        }
    }

    return (
        <div className="container mx-auto p-4 max-w-4xl bg-gray-50 min-h-screen">
            <h1 className="text-3xl font-bold mb-6 text-gray-800 text-center">Billing Management</h1>
            
            <form onSubmit={handleSubmit} className="mb-8 bg-white p-6 rounded-lg shadow-md border border-gray-200 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label className="block text-gray-700 text-sm font-bold mb-2">Patient</label>
                    <select 
                        name="patientNumber" 
                        value={newBill.patientNumber} 
                        onChange={handleChange} 
                        className="w-full border border-gray-300 p-2 rounded focus:ring-2 focus:ring-blue-500" 
                        required
                    >
                        <option value="">Select Patient</option>
                        {patients.map(p => (
                            <option key={p._id} value={p._id}>{p.FirstName} {p.LastName}</option>
                        ))}
                    </select>
                </div>
                <div>
                    <label className="block text-gray-700 text-sm font-bold mb-2">Doctor</label>
                    <select 
                        name="doctorID" 
                        value={newBill.doctorID} 
                        onChange={handleChange} 
                        className="w-full border border-gray-300 p-2 rounded focus:ring-2 focus:ring-blue-500" 
                        required
                    >
                        <option value="">Select Doctor</option>
                        {doctors.map(d => (
                            <option key={d._id} value={d._id}>{d.FirstName} {d.LastName}</option>
                        ))}
                    </select>
                </div>
                <div>
                    <label className="block text-gray-700 text-sm font-bold mb-2">Consultation Fee</label>
                    <input 
                        type="number" 
                        name="consultationFee" 
                        value={newBill.consultationFee} 
                        onChange={handleChange} 
                        className="w-full border border-gray-300 p-2 rounded focus:ring-2 focus:ring-blue-500" 
                        required 
                    />
                </div>
                <div>
                    <label className="block text-gray-700 text-sm font-bold mb-2">Laboratory Fee</label>
                    <input 
                        type="number" 
                        name="LabaratoryFee" 
                        value={newBill.LabaratoryFee} 
                        onChange={handleChange} 
                        className="w-full border border-gray-300 p-2 rounded focus:ring-2 focus:ring-blue-500" 
                        required 
                    />
                </div>
                <div>
                    <label className="block text-gray-700 text-sm font-bold mb-2">Payment Date</label>
                    <input 
                        type="date" 
                        name="PaymentDate" 
                        value={newBill.PaymentDate} 
                        onChange={handleChange} 
                        className="w-full border border-gray-300 p-2 rounded focus:ring-2 focus:ring-blue-500" 
                        required 
                    />
                </div>
                <div className="md:col-span-2">
                    <button type="submit" className="w-full bg-green-600 text-white p-3 rounded-lg hover:bg-green-700 font-bold transition">
                        Generate Bill
                    </button>
                </div>
            </form>

            <div className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-200">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-100">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-bold text-gray-600 uppercase">Patient</th>
                            <th className="px-6 py-3 text-left text-xs font-bold text-gray-600 uppercase">Doctor</th>
                            <th className="px-6 py-3 text-left text-xs font-bold text-gray-600 uppercase">Total Amount</th>
                            <th className="px-6 py-3 text-left text-xs font-bold text-gray-600 uppercase">Date</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                        {bills.map(bill => (
                            <tr key={bill._id}>
                                <td className="px-6 py-4">{bill.patientNumber?.FirstName || 'Unknown'} {bill.patientNumber?.LastName}</td>
                                <td className="px-6 py-4">{bill.doctorID?.FirstName || 'Unknown'} {bill.doctorID?.LastName}</td>
                                <td className="px-6 py-4 font-bold text-green-600">${bill.TotalAmount}</td>
                                <td className="px-6 py-4">{new Date(bill.PaymentDate).toLocaleDateString()}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default Bill
