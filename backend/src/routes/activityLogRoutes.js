import express from 'express';
import { getActivityLogEntry, listActivityLogEntries } from '../controllers/activityLogController.js';
import { verifyToken } from '../middleware/authMiddleware.js';

const router = express.Router();
router.use(verifyToken, (req, res, next) => {
  if (!['super_admin', 'admin'].includes(req.user?.role)) {
    return res.status(403).json({ success: false, message: 'Only administrators can access activity logs.' });
  }
  return next();
});
router.get('/', listActivityLogEntries);
router.get('/:id', getActivityLogEntry);

export default router;
