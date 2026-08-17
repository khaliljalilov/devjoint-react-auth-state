import { useNavigate } from 'react-router-dom';

export default function LoginPage() {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    
    // Simulyasiya olunmuş token saxlanılması
    localStorage.setItem('token', 'demo-auth-token');
    
    // Səhifəni yeniləmədən daxili naviqasiya
    navigate('/dashboard', { replace: true });
  };

  return (
    <div className="container">
      <h2>Daxil ol</h2>
      <form onSubmit={handleLogin}>
        <div className="card">
          <p>Sessiyanı başlatmaq üçün daxil olun.</p>
        </div>
        <button type="submit">Daxil ol</button>
      </form>
    </div>
  );
}