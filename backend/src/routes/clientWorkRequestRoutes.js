import express from 'express';
import { verifyToken } from '../middleware/authMiddleware.js';
import { createClientWorkRequest, deleteClientWorkRequest, getClientWorkRequest, listClientWorkRequests, updateClientWorkRequest } from '../controllers/clientWorkRequestController.js';

const router = express.Router();
router.use(verifyToken, (req, res, next) => req.user?.role === 'client' ? next() : res.status(403).json({ success: false, message: 'Client access is required.' }));
router.get('/', listClientWorkRequests);
router.post('/', createClientWorkRequest);
router.get('/:id', getClientWorkRequest);
router.put('/:id', updateClientWorkRequest);
router.delete('/:id', deleteClientWorkRequest);
export default router;
