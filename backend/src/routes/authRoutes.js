import { Router } from 'express';
import { registerProfile } from '../controllers/authController.js';
import { verifyFirebaseToken } from '../middleware/auth.js';

const router = Router();

router.post('/register-profile', verifyFirebaseToken, registerProfile);

export default router;
