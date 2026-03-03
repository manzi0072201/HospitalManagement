const express = require('express');
const router = express.Router();
const authController = require('../controller/AuthController');

// Register Doctor
router.post('/register', authController.registerDoctor);

// Login Doctor
router.post('/login', authController.login);

// Register Patient (This might be redundant if patientController handles it, but keeping for completeness)
router.post('/register-patient', authController.registerPatient);

module.exports = router;
