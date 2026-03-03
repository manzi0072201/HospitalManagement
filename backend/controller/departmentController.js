const Department = require('../model/department')

// GET ALL
exports.getAllDepartments = async (req, res) => {
    try {
        const departments = await Department.find();
        res.json(departments);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

// CREATE
exports.createDepartment = async (req, res) => {
    try {
        const department = new Department({
            DepartmentName: req.body.DepartmentName
        });
        const newDepartment = await department.save();
        res.status(201).json(newDepartment);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
}
