import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';
import { DashboardProvider, useDashboard } from './DashboardContext';
import { DASHBOARD_ACTIONS } from './dashboardReducer';

function DashboardContent() {
  const { user, logout } = useAuth();
  const { state, dispatch } = useDashboard();
  const navigate = useNavigate();

  // Test üçün ilkin məlumatın yuklənməsi simulyasiyası
  useEffect(() => {
    dispatch({ type: DASHBOARD_ACTIONS.FETCH_START });
    
    // Asinkron data sorğusu simulyasiyası
    const timer = setTimeout(() => {
      const mockData = [
        { id: 1, title: 'Modul 1: React Router tənzimləmələri' },
        { id: 2, title: 'Modul 2: Global State və Reducer inteqrasiyası' },
      ];
      dispatch({ type: DASHBOARD_ACTIONS.FETCH_SUCCESS, payload: mockData });
    }, 500);

    return () => clearTimeout(timer);
  }, [dispatch]);

  // Yeni element əlavə edilməsi
  const handleAddItem = () => {
    const newItem = {
      id: Date.now(),
      title: `Yeni tapşırıq ${state.items.length + 1}`,
    };
    dispatch({ type: DASHBOARD_ACTIONS.ADD_ITEM, payload: newItem });
  };

  // Elementin silinməsi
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
        <h3>Məlumat Siyahısı (Global State)</h3>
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
        <button onClick={handleAddItem} style={{ marginTop: '1rem' }}>
          + Yeni Element Əlavə Et
        </button>
      </div>

      <button type="button" onClick={handleLogout} className="logout-btn">
        Çıxış et
      </button>
    </div>
  );
}

// Sub-tree üçün mərkəzi provider wrapper
export default function DashboardPage() {
  return (
    <DashboardProvider>
      <DashboardContent />
    </DashboardProvider>
  );
}