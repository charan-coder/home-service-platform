import { Router } from 'express';
import {
  addReview,
  createService,
  deleteService,
  listServices,
  updateService
} from '../controllers/servicesController.js';
import { authorizeRoles, verifyFirebaseToken } from '../middleware/auth.js';

const router = Router();

router.get('/', listServices);
router.post('/', verifyFirebaseToken, authorizeRoles('admin', 'provider'), createService);
router.patch('/:id', verifyFirebaseToken, authorizeRoles('admin', 'provider'), updateService);
router.delete('/:id', verifyFirebaseToken, authorizeRoles('admin', 'provider'), deleteService);
router.post('/:id/reviews', verifyFirebaseToken, authorizeRoles('customer', 'admin'), addReview);

export default router;
