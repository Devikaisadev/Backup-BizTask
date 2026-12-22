import express from 'express';
import {
  createMyNotification,
  deleteMyNotification,
  getMyNotification,
  getUnreadNotificationCount,
  listMyNotifications,
  markAllMyNotificationsRead,
  markMyNotificationRead,
  markMyNotificationUnread,
} from '../controllers/notificationController.js';
import { verifyToken } from '../middleware/authMiddleware.js';

const router = express.Router();
router.use(verifyToken);
router.get('/', listMyNotifications);
router.post('/', createMyNotification);
router.get('/unread-count', getUnreadNotificationCount);
router.patch('/read-all', markAllMyNotificationsRead);
router.get('/:id', getMyNotification);
router.patch('/:id/read', markMyNotificationRead);
router.patch('/:id/unread', markMyNotificationUnread);
router.delete('/:id', deleteMyNotification);

export default router;
