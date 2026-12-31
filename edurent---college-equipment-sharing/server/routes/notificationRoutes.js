import { rateLimit } from 'express-rate-limit';
import express from 'express';
import {
  getNotifications,
  markNotificationRead,
  markAllNotificationsRead
} from '../controllers/notificationController.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();
const routeLimit = rateLimit({
  windowMs: 60_000,
  limit: 120,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { success: false, error: 'Too many requests. Retry in a minute.' },
});

router.get('/', routeLimit, authenticate, getNotifications);
router.patch('/:id/read', routeLimit, authenticate, markNotificationRead);
router.patch('/read-all', routeLimit, authenticate, markAllNotificationsRead);

export default router;
