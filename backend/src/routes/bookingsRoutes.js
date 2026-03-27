import { Router } from 'express';
import {
  createBooking,
  listBookings,
  updateBookingStatus
} from '../controllers/bookingsController.js';
import { authorizeRoles, verifyFirebaseToken } from '../middleware/auth.js';

const router = Router();

router.use(verifyFirebaseToken);
router.get('/', listBookings);
router.post('/', authorizeRoles('customer', 'admin'), createBooking);
router.patch('/:id/status', authorizeRoles('provider', 'admin'), updateBookingStatus);

export default router;
