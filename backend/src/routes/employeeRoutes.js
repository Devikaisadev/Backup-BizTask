import express from 'express';
import {
  listEmployees,
  createEmployee,
  updateEmployee,
  updateEmployeeStatus,
  updateEmployeeRole,
} from '../controllers/employeeController.js';
import {
  verifyToken,
  requireAdminOrSuperAdmin,
} from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(verifyToken, requireAdminOrSuperAdmin);

router.get('/', listEmployees);
router.post('/', createEmployee);
router.patch('/:id', updateEmployee);
router.patch('/:id/status', updateEmployeeStatus);
router.patch('/:id/role', updateEmployeeRole);

export default router;
