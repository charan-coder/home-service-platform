import { auth, db } from '../config/firebase.js';

export async function verifyFirebaseToken(req, res, next) {
  try {
    const header = req.headers.authorization || '';
    const token = header.startsWith('Bearer ') ? header.split('Bearer ')[1] : null;

    if (!token) return res.status(401).json({ message: 'Missing auth token' });

    const decoded = await auth.verifyIdToken(token);
    const userDoc = await db.collection('users').doc(decoded.uid).get();
    const profile = userDoc.exists ? userDoc.data() : {};

    req.user = {
      uid: decoded.uid,
      email: decoded.email,
      role: profile.role || 'customer',
      ...profile
    };
    next();
  } catch (error) {
    return res.status(401).json({ message: 'Invalid/expired token', error: error.message });
  }
}

export function authorizeRoles(...allowedRoles) {
  return (req, res, next) => {
    if (!req.user?.role || !allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ message: 'Forbidden: insufficient role' });
    }
    next();
  };
}
