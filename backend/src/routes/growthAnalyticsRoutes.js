import express from 'express';
import { getGrowthAnalytics } from '../controllers/growthAnalyticsController.js';
import { verifyToken } from '../middleware/authMiddleware.js';

const router = express.Router();
router.use(verifyToken);
router.get('/', getGrowthAnalytics);
export default router;
