import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';
import { DashboardProvider, useDashboard } from './DashboardContext';
import { DASHBOARD_ACTIONS } from './dashboardReducer';
import { itemService } from '../../services/itemService';
import AddItemForm from './AddItemForm';

function DashboardContent() {
  const { user, logout } = useAuth();
  const { state, dispatch } = useDashboard();
  const navigate = useNavigate();

  // Mock API-dən datanın çəkilməsi
  useEffect(() => {
    dispatch({ type: DASHBOARD_ACTIONS.FETCH_START });
    
    itemService.getItems()
      .then((data) => {
        dispatch({ type: DASHBOARD_ACTIONS.FETCH_SUCCESS, payload: data });
      })
      .catch((err) => {
        dispatch({ type: DASHBOARD_ACTIONS.SET_ERROR, payload: 'Məlumat çəkilərkən xəta baş verdi.' });
      });
  }, [dispatch]);

  // Optimistic Delete Əməliyyatı
  const handleDeleteItem = async (id) => {
    // 1. Köhnə state-i saxlayırıq (Rollback üçün)
    const previousItems = [...state.items];

    // 2. Optimistic Update: Dərhal UI-dan silirik
    dispatch({ type: DASHBOARD_ACTIONS.DELETE_ITEM, payload: id });

    try {
      // 3. API sorğusunu fonda göndəririk
      await itemService.deleteItem(id);
    } catch (error) {
      // 4. Xəta baş verərsə Rollback edirik (Köhnə state-i bərpa edirik)
      dispatch({ type: DASHBOARD_ACTIONS.FETCH_SUCCESS, payload: previousItems });
      alert('Silinmə alınmadı, məlumat bərpa olundu!');
    }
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
        <h3>Məlumat Siyahısı (Mock API + Optimistic UI)</h3>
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