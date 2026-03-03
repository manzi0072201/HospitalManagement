const express = require('express');
const router = express.Router();
const patientController = require('../controller/patientController');

// GET all patients
router.get('/', patientController.getAllPatients);

// POST a new Patient
router.post('/', patientController.createPatient);

// GET a single Patient by ID
router.get('/:id', patientController.getPatientById);

// UPDATE a Patient
router.put('/:id', patientController.updatePatient);

// DELETE a Patient
router.delete('/:id', patientController.deletePatient);

module.exports = router;
