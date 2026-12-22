import express from 'express';
import { getMyTeam, listTeams } from '../controllers/teamController.js';
import { verifyToken } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(verifyToken);

router.get('/', listTeams);
router.get('/my-team', getMyTeam);

export default router;
