import { useState } from 'react';

// Form idarəetməsi və validasiya üçün custom hook
export function useForm(initialValues = {}, validate) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  // Input dəyişikliklərinin tutulması
  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));

    // Real-time xəta yoxlaması
    if (validate) {
      const validationErrors = validate({ ...values, [name]: value });
      setErrors(validationErrors);
    }
  };

  // Field focus itirdikdə (blur) touch vəziyyətinin yenilənməsi
  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
  };

  // Form submit zamanı bütün sahələrin yoxlanması
  const handleSubmit = (onSubmitCallback) => (e) => {
    e.preventDefault();
    const validationErrors = validate ? validate(values) : {};
    setErrors(validationErrors);

    // Bütün sahələri touched olaraq işaretləyirik
    const allTouched = Object.keys(values).reduce((acc, key) => {
      acc[key] = true;
      return acc;
    }, {});
    setTouched(allTouched);

    // Xəta yoxdursa callback işə düşür
    if (Object.keys(validationErrors).length === 0) {
      onSubmitCallback(values);
    }
  };

  // Formun sıfırlanması
  const resetForm = () => {
    setValues(initialValues);
    setErrors({});
    setTouched({});
  };

  return {
    values,
    errors,
    touched,
    handleChange,
    handleBlur,
    handleSubmit,
    resetForm,
  };
}