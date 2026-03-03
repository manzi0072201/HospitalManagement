const mongoose = require('mongoose')

const patientSchema = new mongoose.Schema({
    FirstName: {
        type: String, 
        required: true
    },
    LastName:{
        type: String,
        required: true
    },
    Address:{
        type: String,
        required: true
    },
    Telephone:{
        type: String,
        required: true,
        unique: true
    },
    Gender:{
        type: String,
        required: true,
        enum :['Male','Female']
    },
    RegistrationDate: {
        type: Date,
        required: true,
        default: Date.now
    }
})

const Patient = mongoose.model('Patient', patientSchema)
module.exports = Patient



