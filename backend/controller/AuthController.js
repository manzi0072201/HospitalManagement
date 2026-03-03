const Doctor = require('../model/doctor')
const Patient = require('../model/patient')
const Department = require('../model/department')
const Bill = require('../model/bill')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')

// REGISTER FOR DOCTOR
exports.registerDoctor = async (req, res) =>{
    try{
        const {FirstName, LastName, Email, Password, Specialization, Telephone, DepartmentCode} = req.body
        
        // Validation
        if(!FirstName || !LastName || !Email || !Password || !Specialization || !Telephone || !DepartmentCode) {
            return res.status(400).json({message: "All fields are required"})
        }

        const doctorExist = await Doctor.findOne({Email})
        if (doctorExist){
            return res.status(400).json ({message: 'Doctor Already Exist'})
        }

        // Hash Password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(Password, salt);

        const doctor = new Doctor({
            FirstName,
            LastName,
            Email,
            Password: hashedPassword,
            Specialization,
            Telephone,
            DepartmentCode
        })
        await doctor.save()
        res.status(201).json ({message: 'Doctor Registered Successfully', doctorId: doctor._id})

    }catch(error){
        console.error(error)
        res.status(500).json ({message: error.message})
    }
}

//REGISTERING PATIENT (By Doctor)
exports.registerPatient = async (req, res) =>{
    try{
        console.log('Registering new Patient:', req.body)
        const {FirstName, LastName, Address, Telephone, Gender, RegistrationDate} = req.body
        
        // Simple duplicate check on Telephone as name is not unique enough
        const patientExist = await Patient.findOne({Telephone})
        if (patientExist) {
            return res.status(400).json ({message: "Patient already exists with this phone number"})
        }
        
        if(!FirstName || !LastName || !Address || !Telephone || !Gender || !RegistrationDate) {
            return res.status(400).json({message: "Fill all Fields"})
        }
        const patient = new Patient({
            FirstName,
            LastName,
            Address,
            Telephone,
            Gender,
            RegistrationDate
        })
        await patient.save()
        console.log('Patient Registered Successfully:', patient._id)
        res.status(201).json (patient)

    }catch(error){
        res.status(400).json ({message: error.message})
    }
}

//LOGIN FOR DOCTOR
exports.login = async (req, res) => {
    try{
        const {Email, Password} = req.body;
        
        if(!Email || !Password) {
             return res.status(400).json({message: "Please provide email and password"});
        }

        const doctor = await Doctor.findOne({Email})
        if(!doctor) return res.status(404).json({message: "Doctor does not exist"})
           
        const isMatch = await bcrypt.compare(Password, doctor.Password)
        if(!isMatch) return res.status(400).json ({message: "Invalid Credentials"})
    
        const token = jwt.sign({id: doctor._id},
            process.env.JWT_SECRET || "SecretKey",
            {expiresIn: "1h"}
        )
        res.json ({
            token, 
            user: {
                id: doctor._id,
                FirstName: doctor.FirstName,
                LastName: doctor.LastName,
                Email: doctor.Email
            }
        })

    }catch(error){
        res.status(500).json({message: error.message})
    }
}



