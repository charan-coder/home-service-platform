import { db } from '../config/firebase.js';

export async function listNotifications(req, res) {
  const snap = await db
    .collection('notifications')
    .where('userId', '==', req.user.uid)
    .orderBy('createdAt', 'desc')
    .limit(20)
    .get();

  const data = snap.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
  res.json(data);
}

export async function markNotificationRead(req, res) {
  const ref = db.collection('notifications').doc(req.params.id);
  const snap = await ref.get();

  if (!snap.exists) return res.status(404).json({ message: 'Notification not found' });
  if (snap.data().userId !== req.user.uid) {
    return res.status(403).json({ message: 'Not allowed to update this notification' });
  }

  await ref.set({ isRead: true }, { merge: true });
  return res.json({ message: 'Notification marked as read' });
}
