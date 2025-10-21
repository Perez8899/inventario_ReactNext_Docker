"use client";
import { useState, useEffect } from 'react';
import { productService } from '../lib/productService';
import { useRouter } from 'next/navigation';
// Importar React Icons
import { 
  FaCog, 
  FaSearch, 
  FaPlus, 
  FaTimes, 
  FaEdit, 
  FaTrash, 
  FaSave,
  FaBox,
  FaArrowUp,
  FaArrowDown,
  FaSpinner
} from 'react-icons/fa';

// Componente Modal Reutilizable
const Modal = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-lg shadow-lg max-w-md w-full mx-4 relative">
        <button
          onClick={onClose}
          className="absolute top-2 right-2 text-gray-500 hover:text-gray-700"
        >
          <FaTimes />
        </button>
        <h2 className="text-xl font-semibold mb-4">{title}</h2>
        {children}
      </div>
    </div>
  );
};

export default function ProductList() {
  const [products, setProducts] = useState([]); 
  const [loading, setLoading] = useState(false); 
  const [searchTerm, setSearchTerm] = useState(''); 
  const [showForm, setShowForm] = useState(false); 
  const [editingProduct, setEditingProduct] = useState(null); 
  const [config, setConfig] = useState({
    minStockAlert: 10,  
    maxStockAlert: 100  
  });
  const router = useRouter();

  const [formData, setFormData] = useState({
    name: '',   
    price: '',  
    stock: ''   
  });

  useEffect(() => {
    const savedConfig = localStorage.getItem('stockConfig');
    if (savedConfig) {
      setConfig(JSON.parse(savedConfig));
    }
  }, []);

  const getStockColor = (product) => {
    const globalConfig = JSON.parse(localStorage.getItem('stockConfig') || '{"minStockAlert":10,"maxStockAlert":100}');
    const productConfigs = JSON.parse(localStorage.getItem('productStockConfigs') || '[]');
    
    const productConfig = productConfigs.find(config => 
      config.productName === product.name
    );
    
    const minStock = productConfig ? productConfig.minStockAlert : globalConfig.minStockAlert;
    const maxStock = productConfig ? productConfig.maxStockAlert : globalConfig.maxStockAlert;
    
    if (product.stock < minStock) {
      return 'text-green-600 font-semibold bg-green-50';
    } else if (product.stock > maxStock) {
      return 'text-red-600 font-semibold bg-red-50';
    }
    return 'text-gray-800';
  };

  const loadProducts = async () => {
    setLoading(true);
    try {
      const data = await productService.getAllProducts();
      setProducts(data);
    } catch (error) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async () => {
    const term = searchTerm.trim();
    if (!term) {
      loadProducts();
      return;
    }

    setLoading(true);
    try {
      let data;
      if (!isNaN(term)) {
        data = await productService.getProductById(term);
        data = data ? [data] : [];
      } else {
        data = await productService.searchProducts(term);
      }
      setProducts(data);
    } catch (error) {
      alert('No se encontró el producto');
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const product = {
      name: formData.name,
      price: parseInt(formData.price),
      stock: parseInt(formData.stock)
    };

    try {
      if (editingProduct) {
        await productService.updateProduct(editingProduct.id, product);
        alert('Producto actualizado exitosamente');
      } else {
        await productService.createProduct(product);
        alert('Producto creado exitosamente');
      }
      resetForm();
      loadProducts();
    } catch (error) {
      alert(error.message);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('¿Estás seguro de eliminar este producto?')) return;
    try {
      await productService.deleteProduct(id);
      alert('Producto eliminado exitosamente');
      loadProducts();
    } catch (error) {
      alert(error.message);
    }
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      price: product.price.toString(),
      stock: product.stock.toString()
    });
    setShowForm(true);
  };

  const resetForm = () => {
    setFormData({ name: '', price: '', stock: '' });
    setEditingProduct(null);
    setShowForm(false);
  };

  const goToConfig = () => {
    router.push('/config');
  };

  useEffect(() => {
    loadProducts();
  }, []);

  return (
    <div className="container mx-auto p-4">
      {/* Encabezado con título y botón de configuración */}
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-3">
          <FaBox className="text-3xl text-blue-600" />
          <h1 className="text-3xl font-bold">Gestión de Inventario</h1>
        </div>
        <button
          onClick={goToConfig}
          className="bg-purple-500 text-white px-4 py-2 rounded hover:bg-purple-600 flex items-center gap-2"
        >
          <FaCog />
          Configuración
        </button>
      </div>

      {/* Barra de búsqueda y botones de acción */}
      <div className="mb-6 flex flex-col sm:flex-row gap-4">
        <div className="flex-1 relative">
          <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Buscar por ID o nombre..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
            className="w-full p-2 pl-10 border border-gray-300 rounded"
          />
        </div>
        <button
          onClick={handleSearch}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 flex items-center gap-2"
        >
          <FaSearch />
          Buscar
        </button>
        <button
          onClick={() => setShowForm(true)}
          className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 flex items-center gap-2"
        >
          <FaPlus />
          Nuevo Producto
        </button>
      </div>

      {/* Modal para crear/editar productos */}
      <Modal
        isOpen={showForm}
        onClose={resetForm}
        title={editingProduct ? 'Editar Producto' : 'Nuevo Producto'}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="Nombre del producto"
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
            className="w-full p-2 border border-gray-300 rounded"
            required
          />
          <input
            type="number"
            placeholder="Precio"
            value={formData.price}
            onChange={(e) => setFormData({...formData, price: e.target.value})}
            className="w-full p-2 border border-gray-300 rounded"
            min="1"
            required
          />
          <input
            type="number"
            placeholder="Stock"
            value={formData.stock}
            onChange={(e) => setFormData({...formData, stock: e.target.value})}
            className="w-full p-2 border border-gray-300 rounded"
            min="0"
            required
          />
          <div className="flex gap-2">
            <button
              type="submit"
              className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 flex items-center gap-2"
            >
              <FaSave />
              {editingProduct ? 'Actualizar' : 'Crear'}
            </button>
            <button
              type="button"
              onClick={resetForm}
              className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600 flex items-center gap-2"
            >
              <FaTimes />
              Cancelar
            </button>
          </div>
        </form>
      </Modal>

      {/* Indicadores visuales de los colores de stock */}
      <div className="mb-4 flex gap-4 text-sm">
        <div className="flex items-center gap-1">
          <FaArrowDown className="text-green-500 text-lg" />
          <span>Stock bajo ({'<'}{config.minStockAlert})</span>
        </div>
        <div className="flex items-center gap-1">
          <FaArrowUp className="text-red-500 text-lg" />
          <span>Stock alto ({'>'}{config.maxStockAlert})</span>
        </div>
      </div>

      {/* Tabla de productos */}
      {loading ? (
        <p className="flex items-center gap-2">
          <FaSpinner className="animate-spin" />
          Cargando productos...
        </p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white border border-gray-300">
            <thead>
              <tr className="bg-gray-100">
                <th className="py-2 px-4 border-b">ID</th>
                <th className="py-2 px-4 border-b">Nombre</th>
                <th className="py-2 px-4 border-b">Precio</th>
                <th className="py-2 px-4 border-b">Stock</th>
                <th className="py-2 px-4 border-b">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product.id} className="hover:bg-gray-50">
                  <td className="py-2 px-4 border-b">{product.id}</td>
                  <td className="py-2 px-4 border-b">{product.name}</td>
                  <td className="py-2 px-4 border-b">₡{product.price.toLocaleString()}</td>
                  <td className={`py-2 px-4 border-b ${getStockColor(product)}`}>
                    {product.stock}
                  </td>
                  
                  <td className="py-2 px-4 border-b">
                    <div className="flex items-center gap-2"> 
                      <button
                        onClick={() => handleEdit(product)}
                        className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600 flex items-center gap-1 text-sm"
                      >
                        <FaEdit />
                        Editar
                      </button>
                      <button
                        onClick={() => handleDelete(product.id)}
                        className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 flex items-center gap-1 text-sm"
                      >
                        <FaTrash />
                        Eliminar
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {products.length === 0 && (
            <p className="text-center py-4 text-gray-500">No hay productos disponibles</p>
          )}
        </div>
      )}
    </div>
  );
}
