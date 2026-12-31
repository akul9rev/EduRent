import { rateLimit } from 'express-rate-limit';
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
const routeLimit = rateLimit({
  windowMs: 60_000,
  limit: 120,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { success: false, error: 'Too many requests. Retry in a minute.' },
});

router.post('/', routeLimit, authenticate, createRentalRequest);
router.get('/my', routeLimit, authenticate, getMyRequests);
router.get('/manage', routeLimit, authenticate, authorizeRole('LAB_MANAGER', 'COLLEGE_ADMIN', 'SUPER_ADMIN'), getManagedRequests);
router.get('/:id', routeLimit, authenticate, getRequestById);
router.get('/:id/pickup', routeLimit, authenticate, getPickupDetails);

router.patch('/:id/cancel', routeLimit, authenticate, cancelRequest);
router.patch('/:id/approve', routeLimit, authenticate, authorizeRole('LAB_MANAGER', 'COLLEGE_ADMIN', 'SUPER_ADMIN'), approveRequest);
router.patch('/:id/reject', routeLimit, authenticate, authorizeRole('LAB_MANAGER', 'COLLEGE_ADMIN', 'SUPER_ADMIN'), rejectRequest);
router.patch('/:id/return', routeLimit, authenticate, authorizeRole('LAB_MANAGER', 'COLLEGE_ADMIN', 'SUPER_ADMIN'), processReturn);

export default router;
