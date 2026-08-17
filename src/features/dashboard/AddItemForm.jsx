import { useForm } from '../../hooks/useForm';
import { useDashboard } from './DashboardContext';
import { DASHBOARD_ACTIONS } from './dashboardReducer';
import { itemService } from '../../services/itemService';

const validateItemForm = (values) => {
  const errors = {};
  if (!values.title || !values.title.trim()) {
    errors.title = 'Başlıq daxil edilməlidir';
  }
  return errors;
};

export default function AddItemForm() {
  const { dispatch } = useDashboard();
  const { values, errors, touched, handleChange, handleBlur, handleSubmit, resetForm } =
    useForm({ title: '' }, validateItemForm);

  const onSubmit = async (formData) => {
    const tempId = String(Date.now());
    const tempItem = { id: tempId, title: formData.title };

    // 1. Optimistic Update: Dərhal ekrana keçici ID ilə əlavə edirik
    dispatch({ type: DASHBOARD_ACTIONS.ADD_ITEM, payload: tempItem });
    resetForm();

    try {
      // 2. Serverə gondəririk (json-server özü real ID generasiya edir)
      const savedItem = await itemService.createItem({ title: formData.title });

      // 3. Keçici elementi silib, serverdən gələn real ID-li elementi state-ə yazırıq
      dispatch({ type: DASHBOARD_ACTIONS.DELETE_ITEM, payload: tempId });
      dispatch({ type: DASHBOARD_ACTIONS.ADD_ITEM, payload: savedItem });
    } catch (error) {
      // 4. Xəta olarsa Rollback edirik (keçici elementi silirik)
      dispatch({ type: DASHBOARD_ACTIONS.DELETE_ITEM, payload: tempId });
      alert('Əlavə edilərkən xəta baş verdi!');
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} style={{ marginTop: '1rem' }}>
      <div style={{ marginBottom: '0.8rem', textAlign: 'left' }}>
        <input
          type="text"
          name="title"
          placeholder="Yeni tapşırıq daxil edin"
          value={values.title}
          onChange={handleChange}
          onBlur={handleBlur}
          style={{
            width: '100%',
            padding: '0.5rem',
            border: touched.title && errors.title ? '1px solid #dc2626' : '1px solid #ccc',
            borderRadius: '4px',
          }}
        />
        {touched.title && errors.title && (
          <span style={{ color: '#dc2626', fontSize: '0.75rem', display: 'block', marginTop: '0.2rem' }}>
            {errors.title}
          </span>
        )}
      </div>

      <button type="submit">
        Əlavə et (Optimistic)
      </button>
    </form>
  );
}