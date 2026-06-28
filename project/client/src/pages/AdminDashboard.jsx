import { useAuth } from '../context/AuthContext';

export default function AdminDashboard() {
  const { user } = useAuth();

  return (
    <div className="section" style={{ maxWidth: 900, margin: '0 auto' }}>
      <h1 className="font-display" style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>
        Admin Dashboard
      </h1>
      <p className="text-muted" style={{ marginBottom: '1.5rem' }}>
        Welcome, {user?.name || 'Admin'}. This is a placeholder admin panel.
      </p>
      <div className="card">
        <p className="text-muted">
          Add real admin tools here — manage users, view chat history, moderate
          content, etc.
        </p>
      </div>
    </div>
  );
}
