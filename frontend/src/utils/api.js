import axios from 'axios';

const API_BASE = process.env.REACT_APP_API_URL || '/api';

const api = axios.create({
  baseURL: API_BASE,
  headers: { 'Content-Type': 'application/json' },
  timeout: 10000
});

// ── Task API calls ──────────────────────────────────

export const taskAPI = {
  // GET all tasks (with optional filters)
  getAll: (params = {}) => api.get('/tasks', { params }),

  // GET single task
  getById: (id) => api.get(`/tasks/${id}`),

  // POST create task
  create: (data) => api.post('/tasks', data),

  // PUT full update
  update: (id, data) => api.put(`/tasks/${id}`, data),

  // PATCH partial update (e.g., status change)
  patch: (id, data) => api.patch(`/tasks/${id}`, data),

  // DELETE single task
  delete: (id) => api.delete(`/tasks/${id}`),

  // DELETE all completed
  deleteCompleted: () => api.delete('/tasks')
};

export default api;
