import express from 'express';
import {
  createRentalRequest,
  getMyRequests,
  getManagedRequests,
  getRequestById,
  approveRequest,
  rejectRequest,
  getPickupDetails,
  processReturn,
  cancelRequest
} from '../controllers/requestController.js';
import { authenticate, authorizeRole } from '../middleware/auth.js';

const router = express.Router();

router.post('/', authenticate, createRentalRequest);
router.get('/my', authenticate, getMyRequests);
router.get('/manage', authenticate, authorizeRole('LAB_MANAGER', 'COLLEGE_ADMIN', 'SUPER_ADMIN'), getManagedRequests);
router.get('/:id', authenticate, getRequestById);
router.get('/:id/pickup', authenticate, getPickupDetails);

router.patch('/:id/cancel', authenticate, cancelRequest);
router.patch('/:id/approve', authenticate, authorizeRole('LAB_MANAGER', 'COLLEGE_ADMIN', 'SUPER_ADMIN'), approveRequest);
router.patch('/:id/reject', authenticate, authorizeRole('LAB_MANAGER', 'COLLEGE_ADMIN', 'SUPER_ADMIN'), rejectRequest);
router.patch('/:id/return', authenticate, authorizeRole('LAB_MANAGER', 'COLLEGE_ADMIN', 'SUPER_ADMIN'), processReturn);

export default router;
