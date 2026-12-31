import { editableFields } from './editableFields.js';
import { College } from '../models/College.js';
import { Equipment } from '../models/Equipment.js';

// GET /api/colleges
export const getColleges = async (req, res) => {
  try {
    const colleges = await College.find({ isActive: true });
    res.json({ success: true, count: colleges.length, colleges });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// GET /api/colleges/:id
export const getCollegeById = async (req, res) => {
  try {
    const college = await College.findOne({
      $or: [{ _id: req.params.id }, { shortName: req.params.id.toUpperCase() }]
    });
    if (!college) {
      return res.status(404).json({ success: false, message: 'College not found.' });
    }
    res.json({ success: true, college });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// GET /api/colleges/:id/equipment
export const getCollegeEquipment = async (req, res) => {
  try {
    const college = await College.findOne({
      $or: [{ _id: req.params.id }, { shortName: req.params.id.toUpperCase() }]
    });
    const collegeName = college ? college.shortName : req.params.id;

    const equipment = await Equipment.find({ college: collegeName, isActive: true });
    res.json({ success: true, count: equipment.length, equipment });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// POST /api/colleges (Super Admin)
export const createCollege = async (req, res) => {
  try {
    const { name, shortName, city, state, address, contactEmail, partnerColleges } = req.body;
    const newCollege = await College.create({
      name,
      shortName,
      city,
      state,
      address,
      contactEmail,
      partnerColleges: partnerColleges || []
    });
    res.status(201).json({ success: true, college: newCollege });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// PUT /api/colleges/:id
export const updateCollege = async (req, res) => {
  try {
    const changes = editableFields(req.body, ['name', 'shortName', 'logo', 'city', 'state', 'address', 'description', 'contactEmail', 'partnerColleges']);
    if (!changes) return res.status(400).json({ success: false, message: 'Invalid update fields.' });
    const updated = await College.findByIdAndUpdate(req.params.id, { $set: changes }, { new: true, runValidators: true });
    if (!updated) return res.status(404).json({ success: false, message: 'College not found.' });
    res.json({ success: true, college: updated });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// PATCH /api/colleges/:id/status
export const toggleCollegeStatus = async (req, res) => {
  try {
    const college = await College.findById(req.params.id);
    if (!college) return res.status(404).json({ success: false, message: 'College not found.' });
    college.isActive = !college.isActive;
    await college.save();
    res.json({ success: true, college });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
