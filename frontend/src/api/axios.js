import axios from 'axios';

const api = axios.create({
  // Use /api in dev (Vite proxy → :5000) and production (Express serves API + SPA)
  baseURL: import.meta.env.VITE_API_URL || '/api',
});

api.interceptors.request.use(config => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  r => r,
  err => {
    const isAuthRequest = err.config?.url?.includes('/auth/login') ||
      err.config?.url?.includes('/auth/signup');
    if (err.response?.status === 401 && !isAuthRequest) {
      localStorage.removeItem('token');
      if (!window.location.pathname.startsWith('/login')) {
        window.location.href = '/login';
      }
    }
    return Promise.reject(err);
  }
);

export default api;