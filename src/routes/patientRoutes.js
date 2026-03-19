const express = require('express');
const router = express.Router();
const { authenticate } = require('../middleware/auth');
const { auditLog } = require('../middleware/auditLog');
const {
  getAllPatients,
  getPatientById,
  createPatient,
  updatePatient,
  deletePatient
} = require('../controllers/patientController');

router.get('/',     authenticate, auditLog, getAllPatients);
router.get('/:id',  authenticate, auditLog, getPatientById);
router.post('/',    authenticate, auditLog, createPatient);
router.put('/:id',  authenticate, auditLog, updatePatient);
router.delete('/:id', authenticate, auditLog, deletePatient);

module.exports = router;