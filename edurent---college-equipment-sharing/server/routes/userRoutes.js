import { rateLimit } from 'express-rate-limit';
import express from 'express';
import { getUsers, toggleUserStatus, updateUserRole } from '../controllers/userController.js';
import { authenticate, authorizeRole } from '../middleware/auth.js';

const router = express.Router();
const routeLimit = rateLimit({
  windowMs: 60_000,
  limit: 120,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { success: false, error: 'Too many requests. Retry in a minute.' },
});

router.get('/', routeLimit, authenticate, authorizeRole('COLLEGE_ADMIN', 'SUPER_ADMIN'), getUsers);
router.patch('/:id/status', routeLimit, authenticate, authorizeRole('COLLEGE_ADMIN', 'SUPER_ADMIN'), toggleUserStatus);
router.patch('/:id/role', routeLimit, authenticate, authorizeRole('SUPER_ADMIN'), updateUserRole);

export default router;
