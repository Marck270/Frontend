// src/services/upload.js
import api from '../config/axios';

export const uploadAPI = {
  // Subir imagen
  uploadImage: async (file) => {
    const formData = new FormData();
    formData.append('imagen', file);
    
    const response = await api.post('/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    });
    
    return response.data;
  },

  // Eliminar imagen
  deleteImage: async (public_id) => {
    const response = await api.delete(`/upload/${public_id}`);
    return response.data;
  },

  // Subir imagen para especie
  uploadEspecieImage: async (especieId, file) => {
    const formData = new FormData();
    formData.append('imagen', file);
    
    const response = await api.put(`/especie/actualizar/${especieId}`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    });
    
    return response.data;
  }
};