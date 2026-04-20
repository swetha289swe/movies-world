import axios from 'axios';

const api = axios.create({
  baseURL: 'https://api-express-prisma.vercel.app',
});

// This "Interceptor" runs before every request
api.interceptors.request.use((config) => {
  const token = sessionStorage.getItem('token'); // Grab token from storage
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

export default api;