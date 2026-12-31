import { rateLimit } from 'express-rate-limit';
import express from 'express';
import {
  getEquipment,
  getEquipmentById,
  createEquipment,
  updateEquipment,
  deleteEquipment,
  updateEquipmentStatus
} from '../controllers/equipmentController.js';
import { authenticate, authorizeRole } from '../middleware/auth.js';

const router = express.Router();
const routeLimit = rateLimit({
  windowMs: 60_000,
  limit: 120,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { success: false, error: 'Too many requests. Retry in a minute.' },
});

router.get('/', routeLimit, getEquipment);
router.get('/:id', routeLimit, getEquipmentById);

router.post('/', routeLimit, authenticate, authorizeRole('LAB_MANAGER', 'COLLEGE_ADMIN', 'SUPER_ADMIN'), createEquipment);
router.put('/:id', routeLimit, authenticate, authorizeRole('LAB_MANAGER', 'COLLEGE_ADMIN', 'SUPER_ADMIN'), updateEquipment);
router.delete('/:id', routeLimit, authenticate, authorizeRole('COLLEGE_ADMIN', 'SUPER_ADMIN'), deleteEquipment);
router.patch('/:id/status', routeLimit, authenticate, authorizeRole('LAB_MANAGER', 'COLLEGE_ADMIN', 'SUPER_ADMIN'), updateEquipmentStatus);

export default router;
