import { useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';

export default function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  return (
    <div className="container">
      <h2>Dashboard</h2>
      <div className="card">
        <p>Xoş gəldiniz, <strong>{user?.username || 'İstifadəçi'}</strong>!</p>
        <p style={{ fontSize: '0.85rem', color: '#666', marginTop: '0.5rem' }}>
          Sessiyanız fəaldır və refresh zamanı sıfırlanmır.
        </p>
      </div>
      <button type="button" onClick={handleLogout} className="logout-btn">
        Çıxış et (Logout)
      </button>
    </div>
  );
}