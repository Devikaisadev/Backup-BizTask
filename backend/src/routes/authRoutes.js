
import express from 'express';
import {
  login,
  changePassword,
  getCurrentUser,
} from '../controllers/authController.js';

import { verifyToken } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/login', login);
router.get('/me', verifyToken, getCurrentUser);
router.post('/change-password', verifyToken, changePassword);
export default router;
