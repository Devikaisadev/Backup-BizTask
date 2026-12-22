
import express from 'express';
import {
  login,
  changePassword,
  getCurrentUser,
} from '../controllers/authController.js';

import { verifyToken } from '../middleware/authMiddleware.js';

import { rateLimit } from 'express-rate-limit';

const router = express.Router();

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  message: {
    success: false,
    message: 'Too many login attempts. Try again later.',
  },
});

router.post('/login', loginLimiter, login);
router.get('/me', verifyToken, getCurrentUser);
router.post('/change-password', verifyToken, changePassword);
export default router;
