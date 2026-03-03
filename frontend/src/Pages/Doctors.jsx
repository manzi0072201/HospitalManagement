import React, { useState, useEffect } from 'react'
import api from '../api/config'

const Doctors = () => {
    const [doctors, setDoctors] = useState([])

    useEffect(() => {
        const fetchDoctors = async () => {
            try {
                const res = await api.get('/doctors');
                setDoctors(res.data);
            } catch (err) {
                console.error("Failed to load doctors", err);
            }
        };
        fetchDoctors();
    }, []);

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this doctor?")) return;
        try {
            await api.delete(`/doctors/${id}`);
            setDoctors(doctors.filter(d => d._id !== id));
        } catch (err) {
             console.error(err);
            alert("Failed to delete doctor");
        }
    };

    return (
        <div className="container mx-auto p-4">
            <h1 className="text-2xl font-bold mb-6 text-gray-800">Doctors Directory</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {doctors.map(doc => (
                    <div key={doc._id} className="bg-white p-6 rounded-lg shadow hover:shadow-md transition-shadow">
                        <div className="flex justify-between items-start mb-4">
                            <div>
                                <h3 className="text-xl font-bold text-gray-800">{doc.FirstName} {doc.LastName}</h3>
                                <p className="text-blue-600 font-medium">{doc.Specialization}</p>
                            </div>
                            <span className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded">
                                {doc.DepartmentCode?.DepartmentName || "Unknown Dept"}
                            </span>
                        </div>
                        
                        <div className="space-y-2 text-sm text-gray-600 mb-4">
                            <p><span className="font-semibold">Email:</span> {doc.Email}</p>
                            <p><span className="font-semibold">Phone:</span> {doc.Telephone}</p>
                        </div>
                        
                        <div className="pt-4 border-t border-gray-100 flex justify-end">
                            <button 
                                onClick={() => handleDelete(doc._id)}
                                className="text-red-500 hover:text-red-700 text-sm font-medium"
                            >
                                Remove Access
                            </button>
                        </div>
                    </div>
                ))}
            </div>
            {doctors.length === 0 && (
                <p className="text-center text-gray-500 mt-10">No doctors registered yet.</p>
            )}
        </div>
    );
};

export default Doctors;
