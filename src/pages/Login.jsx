export default function Login() {
  const handleLogin = () => {
    localStorage.setItem('token', 'fake-jwt-token');
    window.location.href = '/dashboard';
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Login Səhifəsi</h2>
      <button onClick={handleLogin}>Daxil ol (Token Yarat)</button>
    </div>
  );
}