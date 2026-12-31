import { rateLimit } from 'express-rate-limit';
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
const routeLimit = rateLimit({
  windowMs: 60_000,
  limit: 120,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { success: false, error: 'Too many requests. Retry in a minute.' },
});

router.get('/', routeLimit, getColleges);
router.get('/:id', routeLimit, getCollegeById);
router.get('/:id/equipment', routeLimit, getCollegeEquipment);

router.post('/', routeLimit, authenticate, authorizeRole('SUPER_ADMIN'), createCollege);
router.put('/:id', routeLimit, authenticate, authorizeRole('SUPER_ADMIN', 'COLLEGE_ADMIN'), updateCollege);
router.patch('/:id/status', routeLimit, authenticate, authorizeRole('SUPER_ADMIN'), toggleCollegeStatus);

export default router;
