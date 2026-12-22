import express from 'express';
import { getLeaderboard, getMyPerformance } from '../controllers/performanceController.js';
import { verifyToken } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(verifyToken);

router.get('/leaderboard', getLeaderboard);
router.get('/me', getMyPerformance);

export default router;
