import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from './AuthContext';

export default function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Sadə validasiya
    if (!username.trim() || !password.trim()) {
      setError('Zəhmət olmasa bütün sahələri doldurun.');
      return;
    }

    // Saxta JWT token və istifadəçi obyekti
    const mockUser = { id: 1, username };
    const mockToken = 'mock-jwt-token-12345';

    login(mockUser, mockToken);
    navigate('/dashboard', { replace: true });
  };

  return (
    <div className="container">
      <h2>Daxil ol</h2>
      {error && <p style={{ color: 'red', marginBottom: '1rem' }}>{error}</p>}
      
      <form onSubmit={handleSubmit}>
        <div className="card">
          <input
            type="text"
            placeholder="İstifadəçi adı"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            style={{ width: '100%', padding: '0.5rem', marginBottom: '0.5rem' }}
          />
          <input
            type="password"
            placeholder="Şifrə"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{ width: '100%', padding: '0.5rem' }}
          />
        </div>
        <button type="submit">Daxil ol</button>
      </form>
    </div>
  );
}