import { db, auth } from '../config/firebase.js';
import { nowTimestamp } from '../utils/helpers.js';

export async function registerProfile(req, res) {
  try {
    const { uid, role = 'customer', name = '', phone = '', address = '' } = req.body;
    if (!uid) return res.status(400).json({ message: 'uid is required' });

    const userRecord = await auth.getUser(uid);
    const userPayload = {
      uid,
      email: userRecord.email,
      role,
      name,
      phone,
      address,
      updatedAt: nowTimestamp(),
      createdAt: nowTimestamp()
    };

    await db.collection('users').doc(uid).set(userPayload, { merge: true });

    res.status(201).json({ message: 'Profile registered', user: userPayload });
  } catch (error) {
    res.status(500).json({ message: 'Failed to register profile', error: error.message });
  }
}
