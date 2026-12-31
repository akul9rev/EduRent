import { rateLimit } from 'express-rate-limit';
import express from 'express';
import multer from 'multer';
import { uploadImages } from '../controllers/uploadController.js';
import { authenticate, authorizeRole } from '../middleware/auth.js';

const router = express.Router();
const routeLimit = rateLimit({
  windowMs: 60_000,
  limit: 120,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { success: false, error: 'Too many requests. Retry in a minute.' },
});

// Multer memory storage configuration
const storage = multer.memoryStorage();

// File filter validation
const fileFilter = (req, file, cb) => {
  const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error('Invalid file format. Image must be JPG, PNG, or WEBP.'), false);
  }
};

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit per image
  fileFilter
});

// Protected upload endpoint: Only Lab Managers, College Admins, Super Admins
router.post('/', routeLimit, authenticate, authorizeRole('LAB_MANAGER', 'COLLEGE_ADMIN', 'SUPER_ADMIN'), upload.array('images', 5), uploadImages);

export default router;
