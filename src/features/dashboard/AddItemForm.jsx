import { useForm } from '../../hooks/useForm';
import { useDashboard } from './DashboardContext';
import { DASHBOARD_ACTIONS } from './dashboardReducer';
import { itemService } from '../../services/itemService';

const validateItemForm = (values) => {
  const errors = {};

  if (!values.title || !values.title.trim()) {
    errors.title = 'Tapşırıq başlığı boş ola bilməz!';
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

    dispatch({ type: DASHBOARD_ACTIONS.ADD_ITEM, payload: tempItem });
    resetForm();

    try {
      const savedItem = await itemService.createItem({ title: formData.title });
      dispatch({ type: DASHBOARD_ACTIONS.DELETE_ITEM, payload: tempId });
      dispatch({ type: DASHBOARD_ACTIONS.ADD_ITEM, payload: savedItem });
    } catch {
      dispatch({ type: DASHBOARD_ACTIONS.DELETE_ITEM, payload: tempId });
      alert('Əlavə edilərkən xəta baş verdi!');
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="add-item-form">
      <div className="input-wrapper">
        <input
          type="text"
          name="title"
          placeholder="Yeni tapşırıq yazın və enter-ə basın..."
          value={values.title}
          onChange={handleChange}
          onBlur={handleBlur}
          className={touched.title && errors.title ? 'error-input' : ''}
        />
        {touched.title && errors.title && (
          <span className="error-text position-absolute">{errors.title}</span>
        )}
      </div>
      <button type="submit" className="add-btn">
        + Əlavə et
      </button>
    </form>
  );
}
