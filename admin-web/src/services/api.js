import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authAPI = {
  login: (email, password) => api.post('/auth/login', { email, password }),
};

export const circularsAPI = {
  getAll: () => api.get('/circulars'),
  create: (data) => api.post('/circulars', data),
  updateStatus: (id, status) => api.patch(`/circulars/${id}/status`, { status }),
  acknowledge: (id) => api.post(`/circulars/${id}/acknowledge`),
};

export const bonafideAPI = {
  getAll: () => api.get('/bonafide'),
  create: (data) => api.post('/bonafide', data),
  updateStatus: (id, data) => api.patch(`/bonafide/${id}/status`, data),
};

export const usersAPI = {
  getAll: () => api.get('/users'),
  create: (data) => api.post('/users/register', data),
  delete: (id) => api.delete(`/users/${id}`),
};

export const statsAPI = {
  getDashboard: () => api.get('/admin/stats'),
};

export default api;