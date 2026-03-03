
const mongoose = require('mongoose')

const doctorSchema = new mongoose.Schema({
    FirstName: {
        type: String, 
        required: true,
        // unique: true // Removing unique constraint on FirstName because multiple people can have the same name.
    },
    LastName:{
        type: String,
        required: true,
        // unique: true // Removing unique constraint on LastName.
    },
    Email: { // Added Email for login
        type: String,
        required: true,
        unique: true
    },
    Password: { // Added Password field
        type: String,
        required: true
    },
    Specialization:{
        type: String,
        required: true
    },
    Telephone:{
        type: String, // Changed to String as phone numbers can contain symbols like + and leading zeros
        required: true,
        unique: true
    },
    DepartmentCode: {
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'Department', 
        required: true
    }

})


const Doctor = mongoose.model('Doctor', doctorSchema)
module.exports = Doctor