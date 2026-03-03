const Bill = require('../model/bill')
const Patient = require('../model/patient')

exports.createBill = async (req, res) => {
    try {
        const { consultationFee, LabaratoryFee, PaymentDate, patientNumber, doctorID } = req.body
        
        console.log("Creating bill with data:", req.body);

        // Calculate total amount
        const TotalAmount = Number(consultationFee) + Number(LabaratoryFee)

        if (isNaN(TotalAmount)) {
            return res.status(400).json({ error: "Invalid fees provided" });
        }

        const bill = new Bill({
            consultationFee: Number(consultationFee),
            LabaratoryFee: Number(LabaratoryFee),
            TotalAmount,
            PaymentDate: new Date(PaymentDate),
            patientNumber,
            doctorID
        })

        await bill.save()
        res.status(201).json(bill)
    } catch (err) {
        console.error(err)
        res.status(500).json({ error: err.message })
    }
}

exports.getBills = async (req, res) => {
    try {
        const bills = await Bill.find()
            .populate('patientNumber', 'FirstName LastName') // Populate patient details
            .populate('doctorID', 'FirstName LastName') // Populate doctor details
        res.json(bills)
    } catch (err) {
        console.error(err)
        res.status(500).json({ error: err.message })
    }
}

exports.deleteBill = async (req, res) => {
    try {
        await Bill.findByIdAndDelete(req.params.id)
        res.json({ message: 'Bill deleted successfully' })
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
}
