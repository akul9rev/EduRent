import express from 'express';
import { registerStudent, registerCollegeAdmin, loginUser, getMe, logoutUser } from '../controllers/authController.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

router.post('/register', registerStudent);
router.post('/register-student', registerStudent);
router.post('/register-admin', registerCollegeAdmin);
router.post('/login', loginUser);
router.get('/me', authenticate, getMe);
router.post('/logout', logoutUser);

export default router;
