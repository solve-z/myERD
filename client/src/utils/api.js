import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const auth = {
  login: (email, password) => api.post('/auth/login', { email, password }),
  register: (email, password) => api.post('/auth/register', { email, password }),
};

export const projects = {
  list: () => api.get('/projects'),
  create: (name, data) => api.post('/projects', { name, data }),
  get: (id) => api.get(`/projects/${id}`),
  update: (id, name, data) => api.patch(`/projects/${id}`, { name, data }),
  delete: (id) => api.delete(`/projects/${id}`),
};

export default api;
