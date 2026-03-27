import { collection, onSnapshot, query, where } from 'firebase/firestore';
import { useEffect, useState } from 'react';
import { firestore } from '../utils/firebase';

export default function useRealtimeBookings({ uid, role }) {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    if (!uid || !role) return undefined;

    const bookingsRef = collection(firestore, 'bookings');
    const q =
      role === 'customer'
        ? query(bookingsRef, where('customerId', '==', uid))
        : role === 'provider'
          ? query(bookingsRef, where('providerId', '==', uid))
          : bookingsRef;

    const unsub = onSnapshot(q, (snap) => {
      const rows = snap.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      setBookings(rows);
    });

    return () => unsub();
  }, [uid, role]);

  return bookings;
}
