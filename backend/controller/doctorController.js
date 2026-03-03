const Doctor = require('../model/doctor')

// GET ALL DOCTORS
exports.getAllDoctors = async (req, res) => {
    try {
        // Exclude password field
        const doctors = await Doctor.find().select('-Password').populate('DepartmentCode');
        res.json(doctors);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

// GET DOCTOR BY ID
exports.getDoctorById = async (req, res) => {
    try {
        const doctor = await Doctor.findById(req.params.id).select('-Password').populate('DepartmentCode');
        if (!doctor) return res.status(404).json({ message: 'Doctor not found' });
        res.json(doctor);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

// UPDATE DOCTOR
exports.updateDoctor = async (req, res) => {
    try {
        const doctor = await Doctor.findByIdAndUpdate(req.params.id, req.body, { new: true }).select('-Password');
        if (!doctor) return res.status(404).json({ message: 'Doctor not found' });
        res.json(doctor);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
}

// DELETE DOCTOR
exports.deleteDoctor = async (req, res) => {
    try {
        const doctor = await Doctor.findByIdAndDelete(req.params.id);
        if (!doctor) return res.status(404).json({ message: 'Doctor not found' });
        res.json({ message: 'Doctor deleted' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}
