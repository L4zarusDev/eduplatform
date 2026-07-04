import axios from 'axios';

const AUTH_STORAGE_KEY = 'edu-platform-token';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000/api',
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem(AUTH_STORAGE_KEY);

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export const authApi = {
  login: (payload: { email: string; password: string }) =>
    api.post('/auth/login', payload),
  register: (payload: { name: string; email: string; password: string }) =>
    api.post('/auth/register', payload),
};

export const coursesApi = {
  getAll: () => api.get('/courses'),
  getPremium: () => api.get('/courses/premium'),
  getFree: () => api.get('/courses/free'),
  getBySlug: (slug: string) => api.get(`/courses/slug/${slug}`),
  getAdmin: () => api.get('/courses/admin/all'),
  create: (payload: Record<string, unknown>) => api.post('/courses', payload),
  update: (id: string, payload: Record<string, unknown>) => api.patch(`/courses/${id}`, payload),
  uploadThumbnail: (id: string, file: File) => {
    const formData = new FormData();
    formData.append('file', file);
    return api.post(`/courses/${id}/thumbnail`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
};

export const lessonsApi = {
  create: (courseId: string, payload: Record<string, unknown>) => api.post(`/lessons/course/${courseId}`, payload),
  update: (id: string, payload: Record<string, unknown>) => api.patch(`/lessons/${id}`, payload),
  uploadMedia: (id: string, file: File) => {
    const formData = new FormData();
    formData.append('file', file);
    return api.post(`/lessons/${id}/media`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
};

export const categoriesApi = {
  getAll: () => api.get('/categories'),
  getAdmin: () => api.get('/categories/admin/all'),
  create: (payload: { name: string; description?: string; order?: number }) => api.post('/categories', payload),
  update: (id: string, payload: { name?: string; description?: string; order?: number }) => api.patch(`/categories/${id}`, payload),
  remove: (id: string) => api.delete(`/categories/${id}`),
  restore: (id: string) => api.patch(`/categories/${id}/restore`),
};

export const membershipApi = {
  me: () => api.get('/membership/me'),
};

export const paymentsApi = {
  me: () => api.get('/payments/me'),
  create: (payload: { amount: number; months: number; reference: string }) => api.post('/payments', payload),
  all: () => api.get('/payments'),
  approve: (id: string) => api.patch(`/payments/${id}/approve`),
  reject: (id: string) => api.patch(`/payments/${id}/reject`),
};

export const adminApi = {
  dashboard: () => api.get('/admin/dashboard'),
};

export function setAuthToken(token: string | null) {
  if (token) {
    localStorage.setItem(AUTH_STORAGE_KEY, token);
    return;
  }

  localStorage.removeItem(AUTH_STORAGE_KEY);
}

export function getStoredAuthToken() {
  return localStorage.getItem(AUTH_STORAGE_KEY);
}

export default api;
