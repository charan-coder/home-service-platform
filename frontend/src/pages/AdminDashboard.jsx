import { useEffect, useState } from 'react';
import { apiRequest } from '../api/client';
import ErrorMessage from '../components/ErrorMessage.jsx';

const emptyService = { title: '', category: 'Plumber', price: 0, description: '', imageUrl: '' };

export default function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [services, setServices] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [form, setForm] = useState(emptyService);
  const [error, setError] = useState('');

  const loadAll = async () => {
    try {
      const [usersData, servicesData, bookingsData] = await Promise.all([
        apiRequest('/users'),
        apiRequest('/services'),
        apiRequest('/bookings')
      ]);
      setUsers(usersData);
      setServices(servicesData);
      setBookings(bookingsData);
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    loadAll();
  }, []);

  const createService = async (e) => {
    e.preventDefault();
    try {
      await apiRequest('/services', { method: 'POST', body: JSON.stringify(form) });
      setForm(emptyService);
      await loadAll();
    } catch (err) {
      setError(err.message);
    }
  };

  const deleteService = async (id) => {
    try {
      await apiRequest(`/services/${id}`, { method: 'DELETE' });
      await loadAll();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <section>
      <h2>Admin Dashboard</h2>
      <ErrorMessage message={error} />

      <div className="grid two">
        <article className="card">
          <h3>Add Service</h3>
          <form onSubmit={createService}>
            <input
              placeholder="Title"
              value={form.title}
              onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
              required
            />
            <select
              value={form.category}
              onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))}
            >
              <option value="Plumber">Plumber</option>
              <option value="Electrician">Electrician</option>
              <option value="Cleaning">Cleaning</option>
            </select>
            <input
              type="number"
              placeholder="Price"
              value={form.price}
              onChange={(e) => setForm((p) => ({ ...p, price: Number(e.target.value) }))}
            />
            <input
              placeholder="Image URL"
              value={form.imageUrl}
              onChange={(e) => setForm((p) => ({ ...p, imageUrl: e.target.value }))}
            />
            <textarea
              placeholder="Description"
              value={form.description}
              onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
            />
            <button type="submit">Create</button>
          </form>
        </article>

        <article className="card">
          <h3>Users ({users.length})</h3>
          <ul>
            {users.map((u) => (
              <li key={u.uid}>
                {u.name || u.email} - <strong>{u.role}</strong>
              </li>
            ))}
          </ul>
        </article>
      </div>

      <article className="card">
        <h3>Services ({services.length})</h3>
        <ul>
          {services.map((service) => (
            <li key={service.id} className="row between">
              <span>
                {service.title} (${service.price})
              </span>
              <button type="button" onClick={() => deleteService(service.id)}>
                Delete
              </button>
            </li>
          ))}
        </ul>
      </article>

      <article className="card">
        <h3>Bookings ({bookings.length})</h3>
        <ul>
          {bookings.map((booking) => (
            <li key={booking.id}>
              {booking.serviceTitle} - {booking.customerName} - {booking.status}
            </li>
          ))}
        </ul>
      </article>
    </section>
  );
}
