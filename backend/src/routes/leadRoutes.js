import express from 'express';
import { changeLeadStage, createLead, listLeads, updateLead } from '../controllers/leadController.js';
import { requireAdminOrSuperAdmin, verifyToken } from '../middleware/authMiddleware.js';

const router = express.Router();
router.use(verifyToken, requireAdminOrSuperAdmin);
router.get('/', listLeads);
router.post('/', createLead);
router.patch('/:id', updateLead);
router.patch('/:id/stage', changeLeadStage);
export default router;
