const express = require('express')
const router = express.Router()
const billController = require('../controller/billController')

router.post('/', billController.createBill)
router.get('/', billController.getBills)
router.delete('/:id', billController.deleteBill)

module.exports = router
