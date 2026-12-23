import express from 'express';

import {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
  submitClientTaskReview,
} from '../controllers/taskController.js';

import { verifyToken } from '../middleware/authMiddleware.js';

const router = express.Router();

// All task routes require authentication
router.use(verifyToken);

router.get('/', getAllTasks);
router.get('/:id', getTaskById);
router.post('/', createTask);
router.patch('/:id', updateTask);
router.patch('/:id/client-review', submitClientTaskReview);
router.put('/:id', updateTask);
router.delete('/:id', deleteTask);

export default router;
