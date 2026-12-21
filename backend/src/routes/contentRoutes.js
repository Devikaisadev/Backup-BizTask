import express from 'express';
import { createContent, deleteContent, getContentById, listContent, updateContent, updateContentApproval, updateContentStatus } from '../controllers/contentController.js';
import { verifyToken } from '../middleware/authMiddleware.js';

const router = express.Router();
router.use(verifyToken);
router.get('/', listContent);
router.post('/', createContent);
router.get('/:id', getContentById);
router.put('/:id', updateContent);
router.delete('/:id', deleteContent);
router.patch('/:id/status', updateContentStatus);
router.patch('/:id/approval', updateContentApproval);
export default router;
