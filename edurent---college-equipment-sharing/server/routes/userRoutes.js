import express from 'express';
import { getUsers, toggleUserStatus, updateUserRole } from '../controllers/userController.js';
import { authenticate, authorizeRole } from '../middleware/auth.js';

const router = express.Router();

router.get('/', authenticate, authorizeRole('COLLEGE_ADMIN', 'SUPER_ADMIN'), getUsers);
router.patch('/:id/status', authenticate, authorizeRole('COLLEGE_ADMIN', 'SUPER_ADMIN'), toggleUserStatus);
router.patch('/:id/role', authenticate, authorizeRole('SUPER_ADMIN'), updateUserRole);

export default router;
