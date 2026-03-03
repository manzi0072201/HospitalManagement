const express = require('express');
const router = express.Router();
const doctorController = require('../controller/doctorController');

// GET all Doctors
router.get('/', doctorController.getAllDoctors);

// GET a single Doctor by ID
router.get('/:id', doctorController.getDoctorById);

// UPDATE a Doctor
router.put('/:id', doctorController.updateDoctor);

// DELETE a Doctor
router.delete('/:id', doctorController.deleteDoctor);

module.exports = router;
