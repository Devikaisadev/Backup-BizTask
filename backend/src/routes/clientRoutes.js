import express from 'express';
import { deleteClientRecord, listClientRecords, saveClientRecord } from '../controllers/clientController.js';
import { requireAdminOrSuperAdmin, verifyToken } from '../middleware/authMiddleware.js';

const router = express.Router();
router.use(verifyToken, requireAdminOrSuperAdmin);
router.get('/', listClientRecords);
router.put('/:id', saveClientRecord);
router.delete('/:id', deleteClientRecord);
export default router;
