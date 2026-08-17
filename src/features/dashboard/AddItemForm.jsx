import { useForm } from '../../hooks/useForm';
import { useDashboard } from './DashboardContext';
import { DASHBOARD_ACTIONS } from './dashboardReducer';

// Validasiya qaydaları
const validateItemForm = (values) => {
  const errors = {};

  if (!values.title || !values.title.trim()) {
    errors.title = 'Başlıq daxil edilməlidir';
  } else if (values.title.trim().length < 3) {
    errors.title = 'Başlıq ən azı 3 simvol olmalıdır';
  }

  if (!values.category) {
    errors.category = 'Kategoriya seçilməlidir';
  }

  return errors;
};

export default function AddItemForm() {
  const { dispatch } = useDashboard();

  const { values, errors, touched, handleChange, handleBlur, handleSubmit, resetForm } =
    useForm({ title: '', category: '' }, validateItemForm);

  const onSubmit = (formData) => {
    const newItem = {
      id: Date.now(),
      title: `${formData.title} (${formData.category})`,
    };

    dispatch({ type: DASHBOARD_ACTIONS.ADD_ITEM, payload: newItem });
    resetForm();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} style={{ marginTop: '1rem' }}>
      <div style={{ marginBottom: '0.8rem', textAlign: 'left' }}>
        <input
          type="text"
          name="title"
          placeholder="Tapşırıq başlığı"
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

      <div style={{ marginBottom: '0.8rem', textAlign: 'left' }}>
        <select
          name="category"
          value={values.category}
          onChange={handleChange}
          onBlur={handleBlur}
          style={{
            width: '100%',
            padding: '0.5rem',
            border: touched.category && errors.category ? '1px solid #dc2626' : '1px solid #ccc',
            borderRadius: '4px',
          }}
        >
          <option value="">Kategoriya seçin</option>
          <option value="Təcili">Təcili</option>
          <option value="Cari">Cari</option>
        </select>
        {touched.category && errors.category && (
          <span style={{ color: '#dc2626', fontSize: '0.75rem', display: 'block', marginTop: '0.2rem' }}>
            {errors.category}
          </span>
        )}
      </div>

      <button type="submit" style={{ marginTop: '0.5rem' }}>
        Əlavə et (Validasiyalı)
      </button>
    </form>
  );
}