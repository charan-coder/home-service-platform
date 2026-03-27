import { Router } from 'express';
import {
  listNotifications,
  markNotificationRead
} from '../controllers/notificationsController.js';
import { verifyFirebaseToken } from '../middleware/auth.js';

const router = Router();

router.use(verifyFirebaseToken);
router.get('/', listNotifications);
router.patch('/:id/read', markNotificationRead);

export default router;
