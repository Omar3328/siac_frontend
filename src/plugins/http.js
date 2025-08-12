import axios from 'axios';

const http = axios.create({
  baseURL: 'http://localhost:8000/api', // ajusta la URL
  headers: { 'Content-Type': 'application/json' }
});

// Interceptor para añadir token
http.interceptors.request.use(config => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default http;
