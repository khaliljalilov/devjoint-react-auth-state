import { api } from './api';

export const itemService = {
  // Bütün elementləri almaq
  getItems: async () => {
    const response = await api.get('/items');
    return response.data;
  },

  // Yeni element əlavə etmək
  createItem: async (item) => {
    const response = await api.post('/items', item);
    return response.data;
  },

  // Elementi silmək
  deleteItem: async (id) => {
    const response = await api.delete(`/items/${id}`);
    return response.data;
  },
};