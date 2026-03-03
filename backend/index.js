const express = require('express');
const cors  = require('cors')
const mongoose = require('mongoose')
const connectDB = require('./config/db')
const dotenv = require('dotenv');

dotenv.config();

connectDB()

const app = express()
app.use(cors())
app.use(express.json())

// Import Routes
const authRoutes = require('./routes/authRoutes');
const doctorRoutes = require('./routes/doctorRoutes');
const patientRoutes = require('./routes/patientRoutes');
const departmentRoutes = require('./routes/departmentRoutes');
const billRoutes = require('./routes/billRoutes');
app.use('/auth', authRoutes);
app.use('/doctors', doctorRoutes);
app.use('/patients', patientRoutes);
app.use('/departments', departmentRoutes);
app.use('/bills', billRoutes);

// Use Routes
app.use('/api/auth', authRoutes);
app.use('/api/doctors', doctorRoutes);
app.use('/api/patients', patientRoutes);
app.use('/api/departments', departmentRoutes);

const PORT = process.env.PORT || 4000
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`)
})




