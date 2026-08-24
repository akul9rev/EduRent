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

router.get('/', getEquipment);
router.get('/:id', getEquipmentById);

router.post('/', authenticate, authorizeRole('LAB_MANAGER', 'COLLEGE_ADMIN', 'SUPER_ADMIN'), createEquipment);
router.put('/:id', authenticate, authorizeRole('LAB_MANAGER', 'COLLEGE_ADMIN', 'SUPER_ADMIN'), updateEquipment);
router.delete('/:id', authenticate, authorizeRole('COLLEGE_ADMIN', 'SUPER_ADMIN'), deleteEquipment);
router.patch('/:id/status', authenticate, authorizeRole('LAB_MANAGER', 'COLLEGE_ADMIN', 'SUPER_ADMIN'), updateEquipmentStatus);

export default router;
