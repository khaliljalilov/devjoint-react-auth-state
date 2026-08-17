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

  useEffect(() => {
    dispatch({ type: DASHBOARD_ACTIONS.FETCH_START });
    itemService.getItems()
      .then((data) => dispatch({ type: DASHBOARD_ACTIONS.FETCH_SUCCESS, payload: data }))
      .catch(() => dispatch({ type: DASHBOARD_ACTIONS.SET_ERROR, payload: 'Xəta baş verdi.' }));
  }, [dispatch]);

  const handleDeleteItem = async (id) => {
    const previousItems = [...state.items];
    dispatch({ type: DASHBOARD_ACTIONS.DELETE_ITEM, payload: id });
    try {
      await itemService.deleteItem(id);
    } catch {
      dispatch({ type: DASHBOARD_ACTIONS.FETCH_SUCCESS, payload: previousItems });
    }
  };

  return (
    <div className="container dashboard-container">
      <div className="dashboard-header">
        <div>
          <h2>Xoş gəldiniz, <span>{user?.username}</span> 👋</h2>
          <p className="text-muted">Bugün üçün planlarınız nələrdir?</p>
        </div>
        <button onClick={() => { logout(); navigate('/login'); }} className="logout-icon-btn" title="Çıxış">
          Çıxış Et
        </button>
      </div>

      <div className="card task-card">
        <AddItemForm />

        <div className="task-list-container">
          <div className="list-header">
            <h3>Aktiv Tapşırıqlar</h3>
            <span className="badge">{state.items.length}</span>
          </div>

          {state.loading ? (
            <div className="loading-state">Yüklənir...</div>
          ) : state.items.length === 0 ? (
            <div className="empty-state">
              <p>Hələ heç bir tapşırıq yoxdur. İlk tapşırığınızı əlavə edin!</p>
            </div>
          ) : (
            <ul>
              {state.items.map((item) => (
                <li key={item.id}>
                  <div className="task-content">
                    <div className="checkbox-circle"></div>
                    <span>{item.title}</span>
                  </div>
                  <button onClick={() => handleDeleteItem(item.id)} className="delete-btn">
                    Sil
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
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