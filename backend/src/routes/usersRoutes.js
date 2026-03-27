import { Router } from 'express';
import { getMyProfile, listUsers, updateMyProfile } from '../controllers/usersController.js';
import { authorizeRoles, verifyFirebaseToken } from '../middleware/auth.js';

const router = Router();

router.use(verifyFirebaseToken);
router.get('/me', getMyProfile);
router.patch('/me', updateMyProfile);
router.get('/', authorizeRoles('admin'), listUsers);

export default router;
