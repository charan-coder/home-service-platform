import { db } from '../config/firebase.js';
import { buildNotification, nowTimestamp } from '../utils/helpers.js';

export async function listBookings(req, res) {
  const { role, uid } = req.user;
  let ref = db.collection('bookings');

  if (role === 'customer') ref = ref.where('customerId', '==', uid);
  if (role === 'provider') ref = ref.where('providerId', '==', uid);

  const snap = await ref.get();
  const bookings = snap.docs.map((doc) => ({ id: doc.id, ...doc.data() }));

  res.json(bookings);
}

export async function createBooking(req, res) {
  const { serviceId, date, time, address } = req.body;
  if (!serviceId || !date || !time || !address) {
    return res.status(400).json({ message: 'serviceId, date, time, address are required' });
  }

  const serviceDoc = await db.collection('services').doc(serviceId).get();
  if (!serviceDoc.exists) return res.status(404).json({ message: 'Service not found' });

  const service = serviceDoc.data();
  const payload = {
    serviceId,
    serviceTitle: service.title,
    providerId: service.providerId,
    customerId: req.user.uid,
    customerName: req.user.name || req.user.email,
    date,
    time,
    address,
    status: 'pending',
    createdAt: nowTimestamp(),
    updatedAt: nowTimestamp()
  };

  const booking = await db.collection('bookings').add(payload);
  await db.collection('notifications').add(
    buildNotification({
      userId: service.providerId,
      title: 'New Booking',
      message: `You have a new booking for ${service.title}`,
      type: 'booking'
    })
  );

  return res.status(201).json({ id: booking.id, ...payload });
}

export async function updateBookingStatus(req, res) {
  const { status } = req.body;
  const allowed = ['pending', 'accepted', 'completed', 'rejected'];
  if (!allowed.includes(status)) {
    return res.status(400).json({ message: `status must be one of: ${allowed.join(', ')}` });
  }

  const docRef = db.collection('bookings').doc(req.params.id);
  const snap = await docRef.get();
  if (!snap.exists) return res.status(404).json({ message: 'Booking not found' });

  const booking = snap.data();
  const isProvider = req.user.uid === booking.providerId;
  const isAdmin = req.user.role === 'admin';
  if (!isProvider && !isAdmin) {
    return res.status(403).json({ message: 'Only assigned provider/admin can update status' });
  }

  await docRef.set({ status, updatedAt: nowTimestamp() }, { merge: true });

  await db.collection('notifications').add(
    buildNotification({
      userId: booking.customerId,
      title: 'Booking Updated',
      message: `Your booking for ${booking.serviceTitle} is now ${status}`,
      type: 'booking_status'
    })
  );

  const updated = await docRef.get();
  return res.json({ id: updated.id, ...updated.data() });
}
