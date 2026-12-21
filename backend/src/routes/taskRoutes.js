
import express from 'express';

import {
  getAllTasks,
  getTaskById,
  createTask,
} from '../controllers/taskController.js';

import { verifyToken } from '../middleware/authMiddleware.js';

const router = express.Router();

// All task routes require authentication
router.use(verifyToken);

router.get('/', getAllTasks);
router.get('/:id', getTaskById);
router.post('/', createTask);

export default router;
