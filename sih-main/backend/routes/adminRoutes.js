import express from 'express';
import { 
  adminLogin, 
  getAdminProfile, 
  getAllUsers, 
  getValidations, 
  updateValidationStatus,
  generateReport,
  getReports
} from '../controllers/adminController.js';
import { protectAdmin, requirePermission, requireRole } from '../middleware/adminMiddleware.js';

const router = express.Router();

// Public routes
router.post('/login', adminLogin);

// Protected routes - require admin authentication
router.use(protectAdmin);

// Admin profile
router.get('/profile', getAdminProfile);

// User Management (requires userManagement permission)
router.get('/users', requirePermission('userManagement'), getAllUsers);

// Validation Management (requires validationManagement permission)
router.get('/validations', requirePermission('validationManagement'), getValidations);
router.put('/validations/:validationId', requirePermission('validationManagement'), updateValidationStatus);

// Reporting (requires reportingAccess permission)
router.post('/reports', requirePermission('reportingAccess'), generateReport);
router.get('/reports', requirePermission('reportingAccess'), getReports);

export default router;



