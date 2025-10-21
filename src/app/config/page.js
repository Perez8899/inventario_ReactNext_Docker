// "use client";
// import { useState, useEffect } from 'react';
// import { productService } from '../../../lib/productService';
// import { useRouter } from 'next/navigation';
// // Importar React Icons
// import {
//   FaSave,
//   FaPlus,
//   FaTrash,
//   FaArrowLeft,
//   FaCog,
//   FaSlidersH,
//   FaBox,
//   FaTag,
//   FaArrowDown,
//   FaArrowUp,
//   FaList,
//   FaDatabase
// } from 'react-icons/fa';

// export default function ConfigPage() {
//   const [config, setConfig] = useState({
//     minStockAlert: 10,
//     maxStockAlert: 100
//   });
  
//   const [productConfigs, setProductConfigs] = useState([]);
//   const [products, setProducts] = useState([]);
//   const [newProductConfig, setNewProductConfig] = useState({
//     productName: '',
//     minStockAlert: 10,
//     maxStockAlert: 100
//   });

//   const router = useRouter();

//   // Cargar configuración global y productos
//   useEffect(() => {
//     const savedConfig = localStorage.getItem('stockConfig');
//     const savedProductConfigs = localStorage.getItem('productStockConfigs');
    
//     if (savedConfig) {
//       setConfig(JSON.parse(savedConfig));
//     }
//     if (savedProductConfigs) {
//       setProductConfigs(JSON.parse(savedProductConfigs));
//     }
    
//     loadProducts();
//   }, []);

//   // Cargar productos para el selector
//   const loadProducts = async () => {
//     try {
//       const data = await productService.getAllProducts();
//       setProducts(data);
//     } catch (error) {
//       console.error('Error cargando productos:', error);
//     }
//   };

//   // Guardar configuración global
//   const handleSaveGlobal = () => {
//     localStorage.setItem('stockConfig', JSON.stringify(config));
//     alert('Configuración global guardada exitosamente');
//   };

//   // Guardar configuración por producto
//   const handleSaveProductConfigs = () => {
//     localStorage.setItem('productStockConfigs', JSON.stringify(productConfigs));
//     alert('Configuraciones por producto guardadas exitosamente');
//   };

//   // Función para guardar automáticamente en localStorage
//   const saveToLocalStorage = (updatedConfigs) => {
//     localStorage.setItem('productStockConfigs', JSON.stringify(updatedConfigs));
//   };

//   // Agregar nueva configuración por producto
//   const handleAddProductConfig = () => {
//     if (!newProductConfig.productName) {
//       alert('Por favor selecciona un producto');
//       return;
//     }

//     // Verificar si ya existe configuración para este producto
//     const exists = productConfigs.find(
//       config => config.productName === newProductConfig.productName
//     );
    
//     if (exists) {
//       alert('Ya existe configuración para este producto');
//       return;
//     }

//     const updatedConfigs = [...productConfigs, { ...newProductConfig }];
//     setProductConfigs(updatedConfigs);
//     saveToLocalStorage(updatedConfigs);
    
//     setNewProductConfig({
//       productName: '',
//       minStockAlert: 10,
//       maxStockAlert: 100
//     });
    
//     alert('Configuración agregada y guardada exitosamente');
//   };

//   // Eliminar configuración de producto
//   const handleDeleteProductConfig = (productName) => {
//     if (!confirm(`¿Estás seguro de eliminar la configuración para "${productName}"?`)) {
//       return;
//     }

//     const updatedConfigs = productConfigs.filter(config => config.productName !== productName);
//     setProductConfigs(updatedConfigs);
//     saveToLocalStorage(updatedConfigs);
    
//     alert(`Configuración para "${productName}" eliminada exitosamente`);
//   };

//   // Actualizar configuración de producto existente
//   const handleUpdateProductConfig = (productName, field, value) => {
//     const updatedConfigs = productConfigs.map(config =>
//       config.productName === productName
//         ? { ...config, [field]: parseInt(value) || 0 }
//         : config
//     );
    
//     setProductConfigs(updatedConfigs);
//     saveToLocalStorage(updatedConfigs);
//   };

//   const handleChange = (field, value) => {
//     setConfig(prev => ({
//       ...prev,
//       [field]: parseInt(value) || 0
//     }));
//   };

//   const handleBack = () => {
//     router.push('/');
//   };

//   return (
//     <div className="container mx-auto p-4">
//       {/* Título con icono */}
//       <div className="flex items-center gap-3 mb-6">
//         <FaCog className="text-3xl text-purple-600" />
//         <h1 className="text-3xl font-bold">Configuración de Alertas de Stock</h1>
//       </div>
      
//       {/* Configuración Global */}
//       <div className="max-w-2xl bg-white p-6 rounded-lg shadow-md mb-8">
//         <div className="flex items-center gap-2 mb-4">
//           <FaSlidersH className="text-xl text-blue-600" />
//           <h2 className="text-xl font-semibold text-blue-600">
//             Configuración Global
//           </h2>
//         </div>
//         <p className="text-gray-600 mb-4 flex items-center gap-2">
//           <FaDatabase className="text-gray-400" />
//           Esta configuración se aplica a todos los productos que no tengan una configuración específica
//         </p>
        
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//           <div>
//             <label className="block text-gray-700 mb-2 flex items-center gap-2">
//               <FaArrowDown className="text-green-500" />
//               Stock Mínimo <span className="text-green-600 font-semibold">(Color Verde)</span>:
//             </label>
//             <input
//               type="number"
//               value={config.minStockAlert}
//               onChange={(e) => handleChange('minStockAlert', e.target.value)}
//               className="w-full p-2 border border-gray-300 rounded"
//               min="0"
//             />
//             <p className="text-sm text-gray-500 mt-1">
//               Stock menor a este valor = Verde (necesita reposición)
//             </p>
//           </div>

//           <div>
//             <label className="block text-gray-700 mb-2 flex items-center gap-2">
//               <FaArrowUp className="text-red-500" />
//               Stock Máximo <span className="text-red-600 font-semibold">(Color Rojo)</span>:
//             </label>
//             <input
//               type="number"
//               value={config.maxStockAlert}
//               onChange={(e) => handleChange('maxStockAlert', e.target.value)}
//               className="w-full p-2 border border-gray-300 rounded"
//               min="0"
//             />
//             <p className="text-sm text-gray-500 mt-1">
//               Stock mayor a este valor = Rojo (exceso de inventario)
//             </p>
//           </div>
//         </div>

//         <div className="mt-6">
//           <button
//             onClick={handleSaveGlobal}
//             className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 flex items-center gap-2"
//           >
//             <FaSave />
//             Guardar Configuración Global
//           </button>
//         </div>
//       </div>

//       {/* Configuración por Producto */}
//       <div className="max-w-4xl bg-white p-6 rounded-lg shadow-md">
//         <div className="flex items-center gap-2 mb-4">
//           <FaBox className="text-xl text-purple-600" />
//           <h2 className="text-xl font-semibold text-purple-600">
//             Configuración por Producto
//           </h2>
//         </div>
//         <p className="text-gray-600 mb-4 flex items-center gap-2">
//           <FaTag className="text-gray-400" />
//           Define límites específicos para cada producto según su demanda
//         </p>

//         {/* Formulario para agregar nueva configuración */}
//         <div className="bg-gray-50 p-4 rounded-lg mb-6">
//           <h3 className="font-semibold mb-3 flex items-center gap-2">
//             <FaPlus className="text-green-500" />
//             Agregar Configuración por Producto
//           </h3>
//           <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
//             <div className="relative">
//               <FaBox className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
//               <select
//                 value={newProductConfig.productName}
//                 onChange={(e) => setNewProductConfig(prev => ({
//                   ...prev,
//                   productName: e.target.value
//                 }))}
//                 className="w-full p-2 pl-10 border border-gray-300 rounded"
//               >
//                 <option value="">Seleccionar Producto</option>
//                 {products.map(product => (
//                   <option key={product.id} value={product.name}>
//                     {product.name}
//                   </option>
//                 ))}
//               </select>
//             </div>
            
//             <div className="relative">
//               <FaArrowDown className="absolute left-3 top-1/2 transform -translate-y-1/2 text-green-400" />
//               <input
//                 type="number"
//                 placeholder="Mínimo"
//                 value={newProductConfig.minStockAlert}
//                 onChange={(e) => setNewProductConfig(prev => ({
//                   ...prev,
//                   minStockAlert: parseInt(e.target.value) || 0
//                 }))}
//                 className="w-full p-2 pl-10 border border-gray-300 rounded"
//                 min="0"
//               />
//             </div>
            
//             <div className="relative">
//               <FaArrowUp className="absolute left-3 top-1/2 transform -translate-y-1/2 text-red-400" />
//               <input
//                 type="number"
//                 placeholder="Máximo"
//                 value={newProductConfig.maxStockAlert}
//                 onChange={(e) => setNewProductConfig(prev => ({
//                   ...prev,
//                   maxStockAlert: parseInt(e.target.value) || 0
//                 }))}
//                 className="w-full p-2 pl-10 border border-gray-300 rounded"
//                 min="0"
//               />
//             </div>
            
//             <button
//               onClick={handleAddProductConfig}
//               className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 flex items-center gap-2 justify-center"
//             >
//               <FaPlus />
//               Agregar
//             </button>
//           </div>
//         </div>

//         {/* Lista de configuraciones por producto */}
//         {productConfigs.length > 0 && (
//           <div className="mb-6">
//             <h3 className="font-semibold mb-3 flex items-center gap-2">
//               <FaList className="text-blue-500" />
//               Configuraciones Existentes
//             </h3>
//             <div className="space-y-3">
//               {productConfigs.map((productConfig, index) => (
//                 <div key={index} className="flex items-center gap-4 p-3 border border-gray-200 rounded bg-white">
//                   <span className="font-medium flex-1 min-w-0 flex items-center gap-2">
//                     <FaBox className="text-gray-400" />
//                     {productConfig.productName}
//                   </span>
                  
//                   <div className="flex items-center gap-2">
//                     <FaArrowDown className="text-green-500 text-sm" />
//                     <span className="text-green-600 text-sm">Mín:</span>
//                     <input
//                       type="number"
//                       value={productConfig.minStockAlert}
//                       onChange={(e) => handleUpdateProductConfig(
//                         productConfig.productName, 
//                         'minStockAlert', 
//                         e.target.value
//                       )}
//                       className="w-20 p-1 border border-gray-300 rounded text-center"
//                       min="0"
//                     />
//                   </div>
                  
//                   <div className="flex items-center gap-2">
//                     <FaArrowUp className="text-red-500 text-sm" />
//                     <span className="text-red-600 text-sm">Máx:</span>
//                     <input
//                       type="number"
//                       value={productConfig.maxStockAlert}
//                       onChange={(e) => handleUpdateProductConfig(
//                         productConfig.productName, 
//                         'maxStockAlert', 
//                         e.target.value
//                       )}
//                       className="w-20 p-1 border border-gray-300 rounded text-center"
//                       min="0"
//                     />
//                   </div>
                  
//                   <button
//                     onClick={() => handleDeleteProductConfig(productConfig.productName)}
//                     className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 text-sm flex items-center gap-1"
//                   >
//                     <FaTrash />
//                     Eliminar
//                   </button>
//                 </div>
//               ))}
//             </div>
            
//             <div className="mt-4">
//               <button
//                 onClick={handleSaveProductConfigs}
//                 className="bg-purple-500 text-white px-4 py-2 rounded hover:bg-purple-600 flex items-center gap-2"
//               >
//                 <FaSave />
//                 Guardar Todo
//               </button>
//             </div>
//           </div>
//         )}

//         <div className="flex gap-2 pt-4 border-t border-gray-200">
//           <button
//             onClick={handleBack}
//             className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600 flex items-center gap-2"
//           >
//             <FaArrowLeft />
//             Volver al Inventario
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }


//--------------------------------------------------
"use client";
import { useState, useEffect, useCallback } from 'react';
import { productService } from '../../../lib/productService';
import { useRouter } from 'next/navigation';
import toast, { Toaster } from 'react-hot-toast'; // Instala: npm install react-hot-toast
// Importar React Icons
import {
  FaSave,
  FaPlus,
  FaTrash,
  FaArrowLeft,
  FaCog,
  FaSlidersH,
  FaBox,
  FaTag,
  FaArrowDown,
  FaArrowUp,
  FaList,
  FaDatabase,
  FaExclamationTriangle
} from 'react-icons/fa';

// Componente Modal Reutilizable (igual que en ProductList)
const Modal = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-lg shadow-lg max-w-md w-full mx-4 relative">
        <button onClick={onClose} className="absolute top-2 right-2 text-gray-500 hover:text-gray-700">
          ×
        </button>
        <h2 className="text-xl font-semibold mb-4">{title}</h2>
        {children}
      </div>
    </div>
  );
};

export default function ConfigPage() {
  const [config, setConfig] = useState({
    minStockAlert: 10,
    maxStockAlert: 100
  });
  
  const [productConfigs, setProductConfigs] = useState([]);
  const [products, setProducts] = useState([]);
  const [newProductConfig, setNewProductConfig] = useState({
    productName: '',
    minStockAlert: 10,
    maxStockAlert: 100
  });
  const [loading, setLoading] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [productToDelete, setProductToDelete] = useState(null);
  const [errors, setErrors] = useState({}); // Para validaciones

  const router = useRouter();

  // Cargar configuración global y productos
  useEffect(() => {
    const savedConfig = localStorage.getItem('stockConfig');
    const savedProductConfigs = localStorage.getItem('productStockConfigs');
    
    if (savedConfig) {
      setConfig(JSON.parse(savedConfig));
    }
    if (savedProductConfigs) {
      setProductConfigs(JSON.parse(savedProductConfigs));
    }
    
    loadProducts();
  }, []);

  // Cargar productos con manejo de errores
  const loadProducts = useCallback(async () => {
    setLoading(true);
    try {
      const data = await productService.getAllProducts();
      setProducts(data);
    } catch (error) {
      toast.error('Error cargando productos. Verifica la conexión.');
      console.error('Error cargando productos:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  // Auto-guardado con debounce (guarda automáticamente después de 1s sin cambios)
  useEffect(() => {
    const timeout = setTimeout(() => {
      localStorage.setItem('stockConfig', JSON.stringify(config));
      localStorage.setItem('productStockConfigs', JSON.stringify(productConfigs));
    }, 1000);
    return () => clearTimeout(timeout);
  }, [config, productConfigs]);

  // Validaciones
  const validateConfig = (min, max) => {
    const newErrors = {};
    if (min < 0) newErrors.min = 'Debe ser mayor o igual a 0';
    if (max < 0) newErrors.max = 'Debe ser mayor o igual a 0';
    if (min >= max) newErrors.general = 'El mínimo debe ser menor que el máximo';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Actualizar configuración global con validación
  const handleChange = (field, value) => {
    const newValue = parseInt(value) || 0;
    const updatedConfig = { ...config, [field]: newValue };
    if (validateConfig(updatedConfig.minStockAlert, updatedConfig.maxStockAlert)) {
      setConfig(updatedConfig);
      toast.success('Configuración global actualizada automáticamente');
    }
  };

  // Agregar nueva configuración por producto con validación
  const handleAddProductConfig = () => {
    if (!newProductConfig.productName) {
      toast.error('Selecciona un producto');
      return;
    }
    if (!validateConfig(newProductConfig.minStockAlert, newProductConfig.maxStockAlert)) return;

    const exists = productConfigs.find(config => config.productName === newProductConfig.productName);
    if (exists) {
      toast.error('Ya existe configuración para este producto');
      return;
    }

    setProductConfigs(prev => [...prev, { ...newProductConfig }]);
    setNewProductConfig({ productName: '', minStockAlert: 10, maxStockAlert: 100 });
    toast.success('Configuración agregada');
  };

  // Actualizar configuración de producto existente
  const handleUpdateProductConfig = (productName, field, value) => {
    const newValue = parseInt(value) || 0;
    setProductConfigs(prev => prev.map(config =>
      config.productName === productName ? { ...config, [field]: newValue } : config
    ));
    toast.success('Configuración actualizada');
  };

  // Eliminar con modal de confirmación
  const handleDeleteProductConfig = (productName) => {
    setProductToDelete(productName);
    setShowDeleteModal(true);
  };

  const confirmDelete = () => {
    setProductConfigs(prev => prev.filter(config => config.productName !== productToDelete));
    setShowDeleteModal(false);
    setProductToDelete(null);
    toast.success('Configuración eliminada');
  };

  const handleBack = () => {
    router.push('/');
  };

  return (
    <div className="container mx-auto p-4">
      <Toaster position="top-right" /> {/* Para toasts */}
      
      {/* Título con icono */}
      <div className="flex items-center gap-3 mb-6">
        <FaCog className="text-3xl text-purple-600" />
        <h1 className="text-3xl font-bold">Configuración de Alertas de Stock</h1>
      </div>
      
      {/* Configuración Global */}
      <div className="max-w-2xl bg-white p-6 rounded-lg shadow-md mb-8">
        <div className="flex items-center gap-2 mb-4">
          <FaSlidersH className="text-xl text-blue-600" />
          <h2 className="text-xl font-semibold text-blue-600">Configuración Global</h2>
        </div>
        <p className="text-gray-600 mb-4 flex items-center gap-2">
          <FaDatabase className="text-gray-400" />
          Esta configuración se aplica a todos los productos que no tengan una configuración específica. Se guarda automáticamente.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-gray-700 mb-2 flex items-center gap-2">
              <FaArrowDown className="text-green-500" />
              Stock Mínimo <span className="text-green-600 font-semibold">(Color Verde)</span>:
            </label>
            <input
              type="number"
              value={config.minStockAlert}
              onChange={(e) => handleChange('minStockAlert', e.target.value)}
              className="w-full p-2 border border-gray-300 rounded"
              min="0"
              aria-label="Stock mínimo global"
            />
            {errors.min && <p className="text-red-500 text-sm mt-1"><FaExclamationTriangle /> {errors.min}</p>}
            <p className="text-sm text-gray-500 mt-1">Stock menor a este valor = Verde (necesita reposición)</p>
          </div>

          <div>
            <label className="block text-gray-700 mb-2 flex items-center gap-2">
              <FaArrowUp className="text-red-500" />
              Stock Máximo <span className="text-red-600 font-semibold">(Color Rojo)</span>:
            </label>
            <input
              type="number"
              value={config.maxStockAlert}
              onChange={(e) => handleChange('maxStockAlert', e.target.value)}
              className="w-full p-2 border border-gray-300 rounded"
              min="0"
              aria-label="Stock máximo global"
            />
            {errors.max && <p className="text-red-500 text-sm mt-1"><FaExclamationTriangle /> {errors.max}</p>}
            <p className="text-sm text-gray-500 mt-1">Stock mayor a este valor = Rojo (exceso de inventario)</p>
          </div>
        </div>
        {errors.general && <p className="text-red-500 text-sm mt-4"><FaExclamationTriangle /> {errors.general}</p>}
      </div>

      {/* Configuración por Producto */}
      <div className="max-w-4xl bg-white p-6 rounded-lg shadow-md">
        <div className="flex items-center gap-2 mb-4">
          <FaBox className="text-xl text-purple-600" />
          <h2 className="text-xl font-semibold text-purple-600">Configuración por Producto</h2>
        </div>
        <p className="text-gray-600 mb-4 flex items-center gap-2">
          <FaTag className="text-gray-400" />
          Define límites específicos para cada producto según su demanda. Se guarda automáticamente.
        </p>

        {/* Formulario para agregar nueva configuración */}
        <div className="bg-gray-50 p-4 rounded-lg mb-6">
          <h3 className="font-semibold mb-3 flex items-center gap-2">
            <FaPlus className="text-green-500" />
            Agregar Configuración por Producto
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="relative">
              <FaBox className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <select
                value={newProductConfig.productName}
                onChange={(e) => setNewProductConfig(prev => ({ ...prev, productName: e.target.value }))}
                className="w-full p-2 pl-10 border border-gray-300 rounded"
                aria-label="Seleccionar producto"
              >
                <option value="">Seleccionar Producto</option>
                {products.map(product => (
                  <option key={product.id} value={product.name}>{product.name}</option>
                ))}
              </select>
            </div>
            
            <div className="relative">
              <FaArrowDown className="absolute left-3 top-1/2 transform -translate-y-1/2 text-green-400" />
              <input
                type="number"
                placeholder="Mínimo"
                value={newProductConfig.minStockAlert}
                onChange={(e) => setNewProductConfig(prev => ({ ...prev, minStockAlert: parseInt(e.target.value) || 0 }))}
                className="w-full p-2 pl-10 border border-gray-300 rounded"
                min="0"
                aria-label="Stock mínimo por producto"
              />
            </div>
            
            <div className="relative">
              <FaArrowUp className="absolute left-3 top-1/2 transform -translate-y-1/2 text-red-400" />
              <input
                type="number"
                placeholder="Máximo"
                value={newProductConfig.maxStockAlert}
                onChange={(e) => setNewProductConfig(prev => ({ ...prev, maxStockAlert: parseInt(e.target.value) || 0 }))}
                className="w-full p-2 pl-10 border border-gray-300 rounded"
                min="0"
                aria-label="Stock máximo por producto"
              />
            </div>
            
            <button
              onClick={handleAddProductConfig}
              className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 flex items-center gap-2 justify-center"
            >
              <FaPlus />
              Agregar
            </button>
          </div>
        </div>

        {/* Lista de configuraciones por producto */}
        {productConfigs.length > 0 && (
          <div className="mb-6">
            <h3 className="font-semibold mb-3 flex items-center gap-2">
              <FaList className="text-blue-500" />
              Configuraciones Existentes
            </h3>
            <div className="space-y-3">
              {productConfigs.map((productConfig, index) => (
                <div key={index} className="flex items-center gap-4 p-3 border border-gray-200 rounded bg-white">
                  <span className="font-medium flex-1 min-w-0 flex items-center gap-2">
                    <FaBox className="text-gray-400" />
                    {productConfig.productName}
                  </span>
                  
                  <div className="flex items-center gap-2">
                    <FaArrowDown className="text-green-500 text-sm" />
                    <span className="text-green-600 text-sm">Mín:</span>
                    <input
                      type="number"
                      value={productConfig.minStockAlert}
                      onChange={(e) => handleUpdateProductConfig(productConfig.productName, 'minStockAlert', e.target.value)}
                      className="w-20 p-1 border border-gray-300 rounded text-center"
                      min="0"
                      aria-label={`Mínimo para ${productConfig.productName}`}
                    />
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <FaArrowUp className="text-red-500 text-sm" />
                    <span className="text-red-600 text-sm">Máx:</span>
                    <input
                      type="number"
                      value={productConfig.maxStockAlert}
                      onChange={(e) => handleUpdateProductConfig(productConfig.productName, 'maxStockAlert', e.target.value)}
                      className="w-20 p-1 border border-gray-300 rounded text-center"
                      min="0"
                      aria-label={`Máximo para ${productConfig.productName}`}
                    />
                  </div>
                  
                  <button
                    onClick={() => handleDeleteProductConfig(productConfig.productName)}
                    className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 text-sm flex items-center gap-1"
                  >
                    <FaTrash />
                    Eliminar
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Modal de confirmación para eliminar */}
        <Modal
          isOpen={showDeleteModal}
          onClose={() => setShowDeleteModal(false)}
          title="Confirmar Eliminación"
        >
          <p>¿Estás seguro de eliminar la configuración para "{productToDelete}"?</p>
          <div className="flex gap-2 mt-4">
            <button onClick={confirmDelete} className="bg-red-500 text-white px-4 py-2 rounded">Eliminar</button>
            <button onClick={() => setShowDeleteModal(false)} className="bg-gray-500 text-white px-4 py-2 rounded">Cancelar</button>
          </div>
        </Modal>

        <div className="flex gap-2 pt-4 border-t border-gray-200">
          <button onClick={handleBack} className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600 flex items-center gap-2">
            <FaArrowLeft />
            Volver al Inventario
          </button>
        </div>
      </div>
    </div>
  );
}
