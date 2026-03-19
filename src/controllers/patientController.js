const Patient = require('../models/Patient');

const getAllPatients = async (req, res) => {
  try {
    const patients = await Patient.find({ isActive: true })
      .select('-__v');
    res.status(200).json(patients);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
};

const getPatientById = async (req, res) => {
  try {
    const patient = await Patient.findById(req.params.id).select('-__v');
    if (!patient) {
      return res.status(404).json({ error: 'Patient not found' });
    }
    res.status(200).json(patient);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
};

const createPatient = async (req, res) => {
  try {
    const { firstName, lastName, dateOfBirth, email, phone, diagnosis, assignedDoctor } = req.body;

    if (!firstName || !lastName || !dateOfBirth || !email) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const patient = await Patient.create({
      firstName, lastName, dateOfBirth, email, phone, diagnosis, assignedDoctor
    });

    res.status(201).json(patient);
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ error: 'Email already exists' });
    }
    res.status(500).json({ error: 'Server error' });
  }
};

const updatePatient = async (req, res) => {
  try {
    const patient = await Patient.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).select('-__v');

    if (!patient) {
      return res.status(404).json({ error: 'Patient not found' });
    }

    res.status(200).json(patient);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
};

const deletePatient = async (req, res) => {
  try {
    const patient = await Patient.findByIdAndUpdate(
      req.params.id,
      { isActive: false },
      { new: true }
    );

    if (!patient) {
      return res.status(404).json({ error: 'Patient not found' });
    }

    res.status(200).json({ message: 'Patient deactivated successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
};

module.exports = { getAllPatients, getPatientById, createPatient, updatePatient, deletePatient };