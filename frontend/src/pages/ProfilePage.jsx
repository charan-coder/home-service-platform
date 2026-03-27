import { useEffect, useState } from 'react';
import { apiRequest } from '../api/client';
import ErrorMessage from '../components/ErrorMessage.jsx';
import { useAuth } from '../contexts/AuthContext.jsx';

export default function ProfilePage() {
  const { profile, refreshProfile } = useAuth();
  const [form, setForm] = useState({ name: '', phone: '', address: '', skills: '' });
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (profile) {
      setForm({
        name: profile.name || '',
        phone: profile.phone || '',
        address: profile.address || '',
        skills: profile.skills || ''
      });
    }
  }, [profile]);

  const save = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');
    try {
      await apiRequest('/users/me', {
        method: 'PATCH',
        body: JSON.stringify(form)
      });
      await refreshProfile();
      setMessage('Profile updated successfully.');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <section className="narrow card">
      <h2>Profile Management</h2>
      <p>Role: {profile?.role}</p>
      <form onSubmit={save}>
        <label>
          Name
          <input value={form.name} onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))} />
        </label>
        <label>
          Phone
          <input value={form.phone} onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))} />
        </label>
        <label>
          Address
          <input
            value={form.address}
            onChange={(e) => setForm((p) => ({ ...p, address: e.target.value }))}
          />
        </label>
        <label>
          Skills (providers)
          <input
            value={form.skills}
            onChange={(e) => setForm((p) => ({ ...p, skills: e.target.value }))}
          />
        </label>
        <button type="submit">Save</button>
      </form>
      {message && <p className="success">{message}</p>}
      <ErrorMessage message={error} />
    </section>
  );
}
