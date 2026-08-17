import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';
import { DashboardProvider, useDashboard } from './DashboardContext';
import { DASHBOARD_ACTIONS } from './dashboardReducer';
import AddItemForm from './AddItemForm';

function DashboardContent() {
  const { user, logout } = useAuth();
  const { state, dispatch } = useDashboard();
  const navigate = useNavigate();

  // İlkin məlumat simulyasiyası
  useEffect(() => {
    dispatch({ type: DASHBOARD_ACTIONS.FETCH_START });
    
    const timer = setTimeout(() => {
      const mockData = [
        { id: 1, title: 'Modul 1: React Router tənzimləmələri (Təcili)' },
        { id: 2, title: 'Modul 2: Global State və Reducer inteqrasiyası (Cari)' },
      ];
      dispatch({ type: DASHBOARD_ACTIONS.FETCH_SUCCESS, payload: mockData });
    }, 500);

    return () => clearTimeout(timer);
  }, [dispatch]);

  const handleDeleteItem = (id) => {
    dispatch({ type: DASHBOARD_ACTIONS.DELETE_ITEM, payload: id });
  };

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  return (
    <div className="container" style={{ maxWidth: '500px' }}>
      <h2>Dashboard</h2>
      
      <div className="card">
        <p>İstifadəçi: <strong>{user?.username}</strong></p>
      </div>

      <div className="card" style={{ textAlign: 'left' }}>
        <h3>Məlumat Siyahısı</h3>
        {state.loading ? (
          <p>Yüklənir...</p>
        ) : (
          <ul style={{ listStyle: 'none', marginTop: '0.5rem' }}>
            {state.items.map((item) => (
              <li 
                key={item.id} 
                style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  alignItems: 'center',
                  padding: '0.4rem 0',
                  borderBottom: '1px solid #eee'
                }}
              >
                <span>{item.title}</span>
                <button 
                  onClick={() => handleDeleteItem(item.id)}
                  style={{ 
                    width: 'auto', 
                    padding: '0.2rem 0.5rem', 
                    margin: 0, 
                    backgroundColor: '#dc2626',
                    fontSize: '0.8rem'
                  }}
                >
                  Sil
                </button>
              </li>
            ))}
          </ul>
        )}

        {/* Validasiyalı Form Komponenti */}
        <AddItemForm />
      </div>

      <button type="button" onClick={handleLogout} className="logout-btn">
        Çıxış et
      </button>
    </div>
  );
}

export default function Dashboard() {
  return (
    <DashboardProvider>
      <DashboardContent />
    </DashboardProvider>
  );
}