import express from 'express';
import { getMySettings, updateMySettings } from '../controllers/settingsController.js';
import { verifyToken } from '../middleware/authMiddleware.js';

const router = express.Router();
router.use(verifyToken);
router.get('/me', getMySettings);
router.patch('/me', updateMySettings);

export default router;
