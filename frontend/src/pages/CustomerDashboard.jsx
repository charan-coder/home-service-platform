import { useEffect, useState } from 'react';
import { apiRequest } from '../api/client';
import BookingList from '../components/BookingList.jsx';
import ErrorMessage from '../components/ErrorMessage.jsx';
import Loader from '../components/Loader.jsx';
import { useAuth } from '../contexts/AuthContext.jsx';
import useRealtimeBookings from '../hooks/useRealtimeBookings.js';

export default function CustomerDashboard() {
  const { user, profile } = useAuth();
  const realtime = useRealtimeBookings({ uid: user?.uid, role: profile?.role });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    apiRequest('/bookings')
      .then(setBookings)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section>
      <h2>Customer Dashboard</h2>
      <p>Track your bookings in real-time.</p>
      <ErrorMessage message={error} />
      {loading ? <Loader /> : <BookingList bookings={realtime.length ? realtime : bookings} />}
    </section>
  );
}
