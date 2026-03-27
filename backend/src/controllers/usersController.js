import { db } from '../config/firebase.js';
import { nowTimestamp } from '../utils/helpers.js';

export async function getMyProfile(req, res) {
  const doc = await db.collection('users').doc(req.user.uid).get();
  if (!doc.exists) return res.status(404).json({ message: 'Profile not found' });
  return res.json(doc.data());
}

export async function updateMyProfile(req, res) {
  const allowed = ['name', 'phone', 'address', 'skills'];
  const payload = Object.fromEntries(
    Object.entries(req.body).filter(([key]) => allowed.includes(key))
  );

  payload.updatedAt = nowTimestamp();
  await db.collection('users').doc(req.user.uid).set(payload, { merge: true });
  const updated = await db.collection('users').doc(req.user.uid).get();
  return res.json(updated.data());
}

export async function listUsers(req, res) {
  const { role } = req.query;
  let ref = db.collection('users');
  if (role) ref = ref.where('role', '==', role);

  const snap = await ref.get();
  const data = snap.docs.map((d) => d.data());
  return res.json(data);
}
