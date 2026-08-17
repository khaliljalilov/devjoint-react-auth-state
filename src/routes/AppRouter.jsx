import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from '../components/ProtectedRoute';
import LoginPage from '../features/auth/LoginPage';
import Dashboard from '../features/dashboard/Dashboard';

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Açıq marşrutlar */}
        <Route path="/login" element={<LoginPage />} />

        {/* Qorunan marşrutlar */}
        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<Dashboard />} />
        </Route>

        {/* Varsayılan yönləndirmə və bilinməyən marşrutlar */}
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}