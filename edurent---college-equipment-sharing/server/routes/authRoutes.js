import { rateLimit } from 'express-rate-limit';
import express from 'express';
import { registerStudent, registerCollegeAdmin, loginUser, getMe, logoutUser } from '../controllers/authController.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();
const routeLimit = rateLimit({
  windowMs: 60_000,
  limit: 120,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { success: false, error: 'Too many requests. Retry in a minute.' },
});

router.post('/register', routeLimit, registerStudent);
router.post('/register-student', routeLimit, registerStudent);
router.post('/register-admin', routeLimit, registerCollegeAdmin);
router.post('/login', routeLimit, loginUser);
router.get('/me', routeLimit, authenticate, getMe);
router.post('/logout', routeLimit, logoutUser);

export default router;
