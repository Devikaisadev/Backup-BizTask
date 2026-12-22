import express from 'express';
import { exportReviewReport, listDailyReportReviews, saveDailyReportReview } from '../controllers/reviewReportController.js';
import { verifyToken } from '../middleware/authMiddleware.js';

const router = express.Router();
router.use(verifyToken);
router.get('/daily', listDailyReportReviews);
router.get('/export', exportReviewReport);
router.put('/daily/:reportId', saveDailyReportReview);
export default router;
