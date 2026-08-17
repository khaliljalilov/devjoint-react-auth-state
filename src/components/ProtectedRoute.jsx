import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../features/auth/AuthContext';

export default function ProtectedRoute() {
  const { isAuthenticated } = useAuth();

  // Istifadəçi daxil olmayıbsa, login səhifəsinə yönləndirilir
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}