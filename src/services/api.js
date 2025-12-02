// src/services/api.js - VERSIÓN ACTUALIZADA
import api from '../config/axios';

export const lotesAPI = {
  getAll: () => api.get('/api/lote/todos'),
  getById: (id) => api.get(`/api/lote/${id}`),
  create: (data) => api.post('/api/lote/crear', data),
  update: (id, data) => api.put(`/api/lote/actualizar/${id}`, data),
  delete: (id) => api.delete(`/api/lote/borrar/${id}`),
  getByDate: (fecha) => api.get(`/api/lote/por-dia/${fecha}`),
  getByRange: (inicio, fin) => api.get(`/api/lote/rango/${inicio}/${fin}`)
};

export const comprasAPI = {
  getAll: () => api.get('/api/compra/todos'),
  create: (data) => api.post('/api/compra/crear', data),
  getByDate: (fecha) => api.get(`/api/compra/por-dia/${fecha}`),
  getByRange: (inicio, fin) => api.get(`/api/compra/rango/${inicio}/${fin}`)
};

export const compradoresAPI = {
  getAll: () => api.get('/api/comprador/todos'),
  create: (data) => api.post('/api/comprador/crear', data)
};

export const especiesAPI = {
  getAll: () => api.get('/api/especie/todos'),
  getById: (id) => api.get(`/api/especie/${id}`),
  create: (data) => api.post('/api/especie/crear', data),
  update: (id, data) => api.put(`/api/especie/actualizar/${id}`, data),
  delete: (id) => api.delete(`/api/especie/borrar/${id}`),
  getByLote: (id_lte) => api.get(`/api/especie/lote/${id_lte}`),
  getAvailable: () => api.get('/api/especie/disponibles')
};

export const tiposAPI = {
  getAll: () => api.get('/api/tipo/todos'),
  create: (data) => api.post('/api/tipo/crear', data)
};

export const uploadAPI = {
  uploadImage: (formData) => api.post('/api/upload', formData, {
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  })
};