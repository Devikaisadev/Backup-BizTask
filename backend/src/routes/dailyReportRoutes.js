import express from 'express';
import {
  getMyDailyReports,
  listDailyReports,
  submitDailyReport,
} from '../controllers/dailyReportController.js';
import { verifyToken } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(verifyToken);

router.get('/me', getMyDailyReports);
router.post('/', submitDailyReport);
router.get('/', listDailyReports);

export default router;
