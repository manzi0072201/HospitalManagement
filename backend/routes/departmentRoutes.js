const express = require('express');
const router = express.Router();
const departmentController = require('../controller/departmentController');

router.get('/', departmentController.getAllDepartments);
router.post('/', departmentController.createDepartment);

module.exports = router;
