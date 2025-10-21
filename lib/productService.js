import api from './axios';


// Servicios de productos
export const productService = {
  getAllProducts: async () => {
    try {
      const response = await api.get('');
      return response.data;
    } catch (error) {
      console.error(' Error fetching products:', error);
      throw new Error('Error al obtener productos');
    }
  },

  getProductById: async (id) => {
    try {
      const response = await api.get(`/${id}`);
      return response.data;
    } catch (error) {
      throw new Error('Error al obtener el producto');
    }
  },

  createProduct: async (product) => {
    try {
      const response = await api.post('', product);
      return response.data;
    } catch (error) {
      throw new Error('Error al crear producto');
    }
  },

  updateProduct: async (id, product) => {
    try {
      const response = await api.put(`/${id}`, product);
      return response.data;
    } catch (error) {
      throw new Error('Error al actualizar producto');
    }
  },

  deleteProduct: async (id) => {
    try {
      const response = await api.delete(`/${id}`);
      return response.data;
    } catch (error) {
      throw new Error('Error al eliminar producto');
    }
  },

  searchProducts: async (name) => {
    try {
      const response = await api.get(`/search?name=${name}`);
      return response.data;
    } catch (error) {
      throw new Error('Error al buscar productos');
    }
  },
};
