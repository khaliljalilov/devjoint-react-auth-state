import { useNavigate } from 'react-router-dom';

export default function Dashboard() {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Yaddaşın tam təmizlənməsi
    localStorage.removeItem('token');
    
    // Login səhifəsinə yönləndirmə
    navigate('/login', { replace: true });
  };

  return (
    <div className="container">
      <h2>Dashboard</h2>
      <div className="card">
        <p>Qorunan sahəyə uğurla daxil oldunuz.</p>
      </div>
      <button type="button" onClick={handleLogout} className="logout-btn">
        Çıxış et
      </button>
    </div>
  );
}