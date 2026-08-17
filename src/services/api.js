import axios from 'axios';

export const api = axios.create({
  baseURL: 'http://localhost:3001',
});

api.interceptors.request.use((config) => {
  const token = typeof window !== 'undefined' ? window.localStorage.getItem('token') : null;

  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

let responseInterceptorRegistered = false;

export const setupAxiosInterceptors = (logoutCallback) => {
  if (responseInterceptorRegistered) {
    return;
  }

  responseInterceptorRegistered = true;

  api.interceptors.response.use(
    (response) => response,
    (error) => {
      if (error.response && error.response.status === 401) {
        if (typeof logoutCallback === 'function') {
          logoutCallback();
        }

        if (typeof window !== 'undefined' && window.location.pathname !== '/login') {
          window.location.assign('/login');
        }
      }

      return Promise.reject(error);
    }
  );
};
