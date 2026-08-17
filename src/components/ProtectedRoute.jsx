import { Navigate, Outlet } from 'react-router-dom';

export default function ProtectedRoute() {
  const token = localStorage.getItem('token');

  if (!token) {
    // replace={true} tarixçəni əvəz edir, beləliklə geri düyməsi tələyə salmır
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}