import express from 'express';
import {
  getColleges,
  getCollegeById,
  getCollegeEquipment,
  createCollege,
  updateCollege,
  toggleCollegeStatus
} from '../controllers/collegeController.js';
import { authenticate, authorizeRole } from '../middleware/auth.js';

const router = express.Router();

router.get('/', getColleges);
router.get('/:id', getCollegeById);
router.get('/:id/equipment', getCollegeEquipment);

router.post('/', authenticate, authorizeRole('SUPER_ADMIN'), createCollege);
router.put('/:id', authenticate, authorizeRole('SUPER_ADMIN', 'COLLEGE_ADMIN'), updateCollege);
router.patch('/:id/status', authenticate, authorizeRole('SUPER_ADMIN'), toggleCollegeStatus);

export default router;
