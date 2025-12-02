// src/services/api.js - VERSIÓN ACTUALIZADA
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
  getById: (id) => api.get(`/especie/${id}`),
  create: (data) => api.post('/especie/crear', data),
  update: (id, data) => api.put(`/especie/actualizar/${id}`, data),
  delete: (id) => api.delete(`/especie/borrar/${id}`),
  getByLote: (id_lte) => api.get(`/especie/lote/${id_lte}`),
  getAvailable: () => api.get('/especie/disponibles')
};

export const tiposAPI = {
  getAll: () => api.get('/tipo/todos'),
  create: (data) => api.post('/tipo/crear', data)
};

export const uploadAPI = {
  uploadImage: (formData) => api.post('/upload', formData, {
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  })
};