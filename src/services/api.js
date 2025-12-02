// src/services/api.js
import api from '../config/axios';

export const lotesAPI = {
  getAll: () => api.get('/lote/todos'),
  getById: (id) => api.get(`/lote/${id}`),
  create: (data) => api.post('/lote/crear', data),
  update: (id, data) => api.put(`/lote/actualizar/${id}`, data),
  delete: (id) => api.delete(`/lote/borrar/${id}`),
  getByDate: (fecha) => api.get(`/lote/por-dia/${fecha}`),
  getByRange: (inicio, fin) => api.get(`/lote/rango/${inicio}/${fin}`)
};

export const comprasAPI = {
  getAll: () => api.get('/compra/todos'),
  create: (data) => api.post('/compra/crear', data),
  getByDate: (fecha) => api.get(`/compra/por-dia/${fecha}`),
  getByRange: (inicio, fin) => api.get(`/compra/rango/${inicio}/${fin}`)
};

export const compradoresAPI = {
  getAll: () => api.get('/comprador/todos'),
  create: (data) => api.post('/comprador/crear', data)
};

export const especiesAPI = {
  getAll: () => api.get('/especie/todos'),
  create: (data) => api.post('/especie/crear', data)
};

export const tiposAPI = {
  getAll: () => api.get('/tipo/todos'),
  create: (data) => api.post('/tipo/crear', data)
};