import axios from 'axios';

export const api = axios.create({
  baseURL: 'http://localhost:3001',
});

// Request: Tokenin sorğulara əlavə edilməsi
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response: Token vaxtı bitdikdə (401) idarəetmə
export const setupAxiosInterceptors = (logoutCallback) => {
  api.interceptors.response.use(
    (response) => response,
    (error) => {
      if (error.response && error.response.status === 401) {
        logoutCallback(); // State və localStorage tam təmizlənir
        window.location.href = '/login'; // Infinite loop-un qarşısını almaq üçün sərt keçid
      }
      return Promise.reject(error);
    }
  );
};