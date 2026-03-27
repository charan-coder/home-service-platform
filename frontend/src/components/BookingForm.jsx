import { useState } from 'react';

export default function BookingForm({ service, onSubmit, onCancel }) {
  const [form, setForm] = useState({ date: '', time: '', address: '' });

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ ...form, serviceId: service.id });
  };

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h3>Book: {service.title}</h3>
      <label>
        Date
        <input name="date" type="date" value={form.date} onChange={handleChange} required />
      </label>
      <label>
        Time
        <input name="time" type="time" value={form.time} onChange={handleChange} required />
      </label>
      <label>
        Address
        <input name="address" value={form.address} onChange={handleChange} required />
      </label>
      <div className="row">
        <button type="submit">Confirm Booking</button>
        <button type="button" onClick={onCancel} className="secondary">
          Cancel
        </button>
      </div>
    </form>
  );
}
