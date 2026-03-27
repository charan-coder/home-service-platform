import { useState } from 'react';
import { apiRequest } from '../api/client';
import BookingList from '../components/BookingList.jsx';
import ErrorMessage from '../components/ErrorMessage.jsx';
import { useAuth } from '../contexts/AuthContext.jsx';
import useRealtimeBookings from '../hooks/useRealtimeBookings.js';

export default function ProviderDashboard() {
  const { user, profile } = useAuth();
  const bookings = useRealtimeBookings({ uid: user?.uid, role: profile?.role });
  const [error, setError] = useState('');

  const onStatusChange = async (id, status) => {
    try {
      setError('');
      await apiRequest(`/bookings/${id}/status`, {
        method: 'PATCH',
        body: JSON.stringify({ status })
      });
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <section>
      <h2>Provider Dashboard</h2>
      <p>Accept, complete, or reject assigned bookings.</p>
      <ErrorMessage message={error} />
      <BookingList bookings={bookings} onStatusChange={onStatusChange} isProvider />
    </section>
  );
}
