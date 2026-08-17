import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from './AuthContext';
import { useForm } from '../../hooks/useForm';

// Sərt login validasiyası (Regex ilə)
const validateLogin = (values) => {
  const errors = {};

  const usernameRegex = /^[a-zA-Z0-9_]{3,15}$/;
  if (!values.username) {
    errors.username = 'İstifadəçi adı tələb olunur';
  } else if (!usernameRegex.test(values.username)) {
    errors.username = 'Ad 3-15 simvol olmalı, xüsusi simvollar içərməməlidir';
  }

  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
  if (!values.password) {
    errors.password = 'Şifrə tələb olunur';
  } else if (!passwordRegex.test(values.password)) {
    errors.password = 'Şifrə min 8 simvol, 1 böyük, 1 kiçik hərf, rəqəm və xüsusi simvol tələb edir';
  }

  return errors;
};

function computePasswordStrength(pwd) {
  if (!pwd) return { score: 0, label: 'Very weak' };
  let score = 0;
  if (pwd.length >= 8) score++;
  if (/[A-Z]/.test(pwd)) score++;
  if (/[a-z]/.test(pwd)) score++;
  if (/\d/.test(pwd)) score++;
  if (/[@$!%*?&]/.test(pwd)) score++;

  let label = 'Very weak';
  if (score >= 5) label = 'Very strong';
  else if (score >= 4) label = 'Strong';
  else if (score >= 3) label = 'Medium';
  else if (score >= 2) label = 'Weak';

  return { score, label };
}

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [submitError, setSubmitError] = useState('');

  const { values, errors, touched, handleChange, handleBlur, handleSubmit } = useForm(
    { username: '', password: '' },
    validateLogin
  );

  const pwdStrength = useMemo(() => computePasswordStrength(values.password), [values.password]);

  const onSubmit = (formData) => {
    if (pwdStrength.score < 3) {
      setSubmitError('Parol çox zəifdir. Zəhmət olmasa daha güclü parol seçin.');
      return;
    }

    setSubmitError('');
    login({ id: 1, username: formData.username }, 'fake-jwt-token-12345');
    navigate('/dashboard', { replace: true });
  };

  return (
    <div className="login-container">
      <form onSubmit={handleSubmit(onSubmit)} className={`login-form`} noValidate>
        <h2 style={{ textAlign: 'center', marginBottom: '1.5rem' }}>Sistemə Giriş</h2>

        <div className="form-group">
          <label htmlFor="username">İstifadəçi adı</label>
          <input
            id="username"
            type="text"
            name="username"
            placeholder="admin"
            value={values.username}
            onChange={handleChange}
            onBlur={handleBlur}
            className={touched.username && errors.username ? 'error-input' : ''}
            aria-invalid={!!(touched.username && errors.username)}
            aria-describedby={(touched.username || values.username) && errors.username ? 'username-error' : undefined}
          />
          {(touched.username || values.username) && errors.username && (
            <span id="username-error" className="error-text">{errors.username}</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="password">Şifrə</label>
          <input
            id="password"
            type="password"
            name="password"
            placeholder="******"
            value={values.password}
            onChange={(e) => { handleChange(e); setSubmitError(''); }}
            onBlur={handleBlur}
            className={touched.password && errors.password ? 'error-input' : ''}
            aria-invalid={!!(touched.password && errors.password)}
            aria-describedby={((touched.password || values.password) && errors.password) ? 'password-error' : undefined}
          />

          <div className="password-strength" aria-hidden="false">
            <div className={`strength-bar strength-${Math.min(pwdStrength.score,5)}`}></div>
            <div className="strength-label">{pwdStrength.label}</div>
          </div>

          {((touched.password || values.password) && errors.password) && (
            <span id="password-error" className="error-text">{errors.password}</span>
          )}
        </div>

        {submitError && <div className="submit-error" role="alert">{submitError}</div>}

        <button type="submit" className="primary-btn">Daxil ol</button>
      </form>
    </div>
  );
}
