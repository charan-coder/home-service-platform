import { db } from '../config/firebase.js';
import { nowTimestamp } from '../utils/helpers.js';

export async function listServices(req, res) {
  const { q, category } = req.query;
  let ref = db.collection('services');
  if (category) ref = ref.where('category', '==', category);

  const snap = await ref.get();
  let services = snap.docs.map((doc) => ({ id: doc.id, ...doc.data() }));

  if (q) {
    const text = q.toLowerCase();
    services = services.filter((service) =>
      `${service.title} ${service.description}`.toLowerCase().includes(text)
    );
  }

  res.json(services);
}

export async function createService(req, res) {
  const payload = {
    title: req.body.title,
    category: req.body.category,
    price: Number(req.body.price),
    description: req.body.description,
    imageUrl: req.body.imageUrl || '',
    providerId: req.user.uid,
    createdAt: nowTimestamp(),
    updatedAt: nowTimestamp(),
    avgRating: 0,
    ratingsCount: 0
  };

  if (!payload.title || !payload.category || Number.isNaN(payload.price)) {
    return res.status(400).json({ message: 'title, category, and numeric price are required' });
  }

  const doc = await db.collection('services').add(payload);
  return res.status(201).json({ id: doc.id, ...payload });
}

export async function updateService(req, res) {
  const docRef = db.collection('services').doc(req.params.id);
  const snap = await docRef.get();
  if (!snap.exists) return res.status(404).json({ message: 'Service not found' });

  const service = snap.data();
  const isOwner = service.providerId === req.user.uid;
  if (req.user.role !== 'admin' && !isOwner) {
    return res.status(403).json({ message: 'Not allowed to edit this service' });
  }

  const allowed = ['title', 'category', 'price', 'description', 'imageUrl'];
  const changes = Object.fromEntries(
    Object.entries(req.body).filter(([key]) => allowed.includes(key))
  );
  changes.updatedAt = nowTimestamp();

  await docRef.set(changes, { merge: true });
  const updated = await docRef.get();
  return res.json({ id: updated.id, ...updated.data() });
}

export async function deleteService(req, res) {
  const docRef = db.collection('services').doc(req.params.id);
  const snap = await docRef.get();
  if (!snap.exists) return res.status(404).json({ message: 'Service not found' });

  const service = snap.data();
  const isOwner = service.providerId === req.user.uid;
  if (req.user.role !== 'admin' && !isOwner) {
    return res.status(403).json({ message: 'Not allowed to delete this service' });
  }

  await docRef.delete();
  return res.json({ message: 'Service deleted' });
}

export async function addReview(req, res) {
  const { rating, comment = '' } = req.body;
  if (!rating || rating < 1 || rating > 5) {
    return res.status(400).json({ message: 'rating must be between 1-5' });
  }

  const serviceRef = db.collection('services').doc(req.params.id);
  const serviceSnap = await serviceRef.get();
  if (!serviceSnap.exists) return res.status(404).json({ message: 'Service not found' });

  const review = {
    serviceId: req.params.id,
    userId: req.user.uid,
    userName: req.user.name || req.user.email,
    rating: Number(rating),
    comment,
    createdAt: nowTimestamp()
  };

  await db.collection('reviews').add(review);

  const reviewsSnap = await db.collection('reviews').where('serviceId', '==', req.params.id).get();
  const reviews = reviewsSnap.docs.map((d) => d.data());
  const total = reviews.reduce((sum, item) => sum + item.rating, 0);
  const avg = Number((total / reviews.length).toFixed(1));

  await serviceRef.set({ avgRating: avg, ratingsCount: reviews.length }, { merge: true });

  return res.status(201).json({ message: 'Review submitted', avgRating: avg, ratingsCount: reviews.length });
}
