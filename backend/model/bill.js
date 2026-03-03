
const mongoose = require('mongoose')

const billSchema = new mongoose.Schema({
    consultationFee: {
        type: Number, 
        required: true
        
    },
    LabaratoryFee:{
        type: Number,
        required: true
    },
    TotalAmount:{
        type: Number,
        required: true
    },
    PaymentDate:{
        type: Date,
        required: true       
    },
    patientNumber: {
        
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'Patient', 
        required: true
    },
    doctorID: {
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'Doctor', 
        required: true
    }
})


const Bill = mongoose.model('Bill', billSchema)
module.exports = Bill