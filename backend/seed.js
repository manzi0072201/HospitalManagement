const mongoose = require('mongoose');
const Department = require('./model/department');
const connectDB = require('./config/db');
const dotenv = require('dotenv');

dotenv.config();

const seedDepartments = async () => {
    await connectDB();
    
    const departments = [
        { DepartmentName: 'Cardiology' },
        { DepartmentName: 'Neurology' },
        { DepartmentName: 'Orthopedics' },
        { DepartmentName: 'Pediatrics' }
    ];

    try {
        await Department.deleteMany(); // Clear existing
        await Department.insertMany(departments);
        console.log('Departments seeded successfully');
        process.exit();
    } catch (error) {
        console.error('Error seeding departments:', error);
        process.exit(1);
    }
};

seedDepartments();
