import { useEffect, useState } from 'react';
import { apiRequest } from '../api/client';
import BookingForm from '../components/BookingForm.jsx';
import ErrorMessage from '../components/ErrorMessage.jsx';
import Loader from '../components/Loader.jsx';
import ServiceCard from '../components/ServiceCard.jsx';
import { useAuth } from '../contexts/AuthContext.jsx';

export default function ServicesPage() {
  const { profile } = useAuth();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [services, setServices] = useState([]);
  const [q, setQ] = useState('');
  const [category, setCategory] = useState('');
  const [selectedService, setSelectedService] = useState(null);

  const load = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      if (q) params.set('q', q);
      if (category) params.set('category', category);
      const data = await apiRequest(`/services?${params.toString()}`);
      setServices(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onBook = async (payload) => {
    try {
      await apiRequest('/bookings', { method: 'POST', body: JSON.stringify(payload) });
      alert('Booking created successfully');
      setSelectedService(null);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <section>
      <h2>Explore Services</h2>
      <div className="row wrap">
        <input
          placeholder="Search services"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          onBlur={load}
        />
        <select value={category} onChange={(e) => setCategory(e.target.value)} onBlur={load}>
          <option value="">All Categories</option>
          <option value="Plumber">Plumber</option>
          <option value="Electrician">Electrician</option>
          <option value="Cleaning">Cleaning</option>
        </select>
        <button onClick={load} type="button">
          Apply Filters
        </button>
      </div>

      <ErrorMessage message={error} />
      {loading ? (
        <Loader />
      ) : (
        <div className="grid">
          {services.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
              canBook={profile?.role === 'customer'}
              onBook={setSelectedService}
            />
          ))}
        </div>
      )}

      {selectedService && (
        <BookingForm
          service={selectedService}
          onSubmit={onBook}
          onCancel={() => setSelectedService(null)}
        />
      )}
    </section>
  );
}
