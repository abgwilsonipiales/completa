import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaPlus, FaEdit, FaTrash, FaEye, FaSearch, FaFilter, FaSave, FaTimes,
  FaBook, FaVideo, FaGraduationCap, FaFileAlt, FaUserTie, FaToggleOn, FaToggleOff,
  FaDollarSign, FaClock, FaUsers, FaStar, FaImage, FaLink, FaTags
} from 'react-icons/fa';
import { toast } from 'react-hot-toast';
import { useAuth } from '../../context/AuthContext';
import HelmetWrapper from '../Common/HelmetWrapper';

const ProductServiceManager = () => {
  const { user } = useAuth();
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const productTypes = [
    { id: 'course', name: 'Curso', icon: FaGraduationCap, color: 'blue' },
    { id: 'ebook', name: 'E-book', icon: FaBook, color: 'green' },
    { id: 'masterclass', name: 'Masterclass', icon: FaVideo, color: 'purple' },
    { id: 'consultation', name: 'Consulta', icon: FaUserTie, color: 'orange' },
    { id: 'template', name: 'Plantilla', icon: FaFileAlt, color: 'gray' }
  ];

  useEffect(() => {
    loadProducts();
    loadCategories();
  }, []);

  useEffect(() => {
    let filtered = products;
    
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(product => product.category === selectedCategory);
    }
    
    if (searchTerm) {
      filtered = filtered.filter(product =>
        product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    setFilteredProducts(filtered);
  }, [products, selectedCategory, searchTerm]);

  const loadProducts = async () => {
    setIsLoading(true);
    try {
      // Mock data - replace with real API
      const mockProducts = [
        {
          id: 1,
          title: 'Curso Completo de Derecho Penal',
          description: 'Aprende los fundamentos del derecho penal ecuatoriano con casos prácticos.',
          type: 'course',
          category: 'courses',
          price: 149,
          originalPrice: 199,
          duration: '8 semanas',
          lessons: 24,
          students: 1250,
          rating: 4.8,
          reviews: 245,
          instructor: 'Abg. Wilson Ipiales',
          status: 'active',
          featured: true,
          image: '/products/curso-penal.jpg',
          tags: ['derecho', 'penal', 'defensa', 'proceso'],
          createdAt: '2024-01-15',
          updatedAt: '2024-03-01'
        },
        {
          id: 2,
          title: 'E-book: Guía Práctica de Contratos',
          description: 'Manual completo sobre elaboración y análisis de contratos en Ecuador.',
          type: 'ebook',
          category: 'ebooks',
          price: 29,
          originalPrice: 39,
          pages: 250,
          format: 'PDF',
          downloads: 589,
          rating: 4.6,
          reviews: 89,
          author: 'Abg. Wilson Ipiales',
          status: 'active',
          featured: false,
          image: '/products/ebook-contratos.jpg',
          tags: ['contratos', 'civil', 'documentos'],
          createdAt: '2024-01-20',
          updatedAt: '2024-02-15'
        },
        {
          id: 3,
          title: 'Consulta Legal Express',
          description: 'Consulta legal personalizada de 30 minutos con respuesta garantizada.',
          type: 'consultation',
          category: 'consultations',
          price: 75,
          duration: 30,
          responseTime: '24 horas',
          bookings: 324,
          rating: 4.7,
          reviews: 156,
          lawyer: 'Abg. Wilson Ipiales',
          status: 'active',
          featured: true,
          image: '/products/consulta-express.jpg',
          tags: ['consulta', 'rápida', 'online'],
          createdAt: '2024-02-01',
          updatedAt: '2024-03-05'
        }
      ];

      setProducts(mockProducts);
    } catch (error) {
      toast.error('Error al cargar productos');
      console.error('Error loading products:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const loadCategories = () => {
    setCategories([
      { id: 'all', name: 'Todos los Productos', count: 0 },
      { id: 'courses', name: 'Cursos', count: 0 },
      { id: 'ebooks', name: 'E-books', count: 0 },
      { id: 'masterclass', name: 'Masterclass', count: 0 },
      { id: 'consultations', name: 'Consultas', count: 0 },
      { id: 'templates', name: 'Plantillas', count: 0 }
    ]);
  };

  const ProductModal = ({ product, onClose, onSave }) => {
    const [formData, setFormData] = useState({
      title: '',
      description: '',
      type: 'course',
      category: 'courses',
      price: '',
      originalPrice: '',
      duration: '',
      lessons: '',
      pages: '',
      instructor: '',
      author: '',
      lawyer: '',
      status: 'active',
      featured: false,
      image: '',
      tags: [],
      ...product
    });

    const [newTag, setNewTag] = useState('');

    const handleSubmit = (e) => {
      e.preventDefault();
      
      const productData = {
        ...formData,
        id: product?.id || Date.now(),
        price: parseFloat(formData.price),
        originalPrice: formData.originalPrice ? parseFloat(formData.originalPrice) : null,
        lessons: formData.lessons ? parseInt(formData.lessons) : null,
        pages: formData.pages ? parseInt(formData.pages) : null,
        createdAt: product?.createdAt || new Date().toISOString().split('T')[0],
        updatedAt: new Date().toISOString().split('T')[0]
      };

      onSave(productData);
    };

    const addTag = () => {
      if (newTag.trim() && !formData.tags.includes(newTag.trim())) {
        setFormData({
          ...formData,
          tags: [...formData.tags, newTag.trim()]
        });
        setNewTag('');
      }
    };

    const removeTag = (tagToRemove) => {
      setFormData({
        ...formData,
        tags: formData.tags.filter(tag => tag !== tagToRemove)
      });
    };

    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
          onClick={e => e.stopPropagation()}
        >
          <div className="flex items-center justify-between p-6 border-b">
            <h2 className="text-xl font-semibold">
              {product ? 'Editar Producto/Servicio' : 'Nuevo Producto/Servicio'}
            </h2>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
              <FaTimes />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="p-6 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Título *
                </label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({...formData, title: e.target.value})}
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Tipo *
                </label>
                <select
                  value={formData.type}
                  onChange={(e) => setFormData({
                    ...formData, 
                    type: e.target.value,
                    category: e.target.value + 's'
                  })}
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
                  required
                >
                  {productTypes.map(type => (
                    <option key={type.id} value={type.id}>{type.name}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Descripción *
              </label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                rows={3}
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <FaDollarSign className="inline mr-1" />
                  Precio *
                </label>
                <input
                  type="number"
                  value={formData.price}
                  onChange={(e) => setFormData({...formData, price: e.target.value})}
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
                  required
                  min="0"
                  step="0.01"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Precio Original
                </label>
                <input
                  type="number"
                  value={formData.originalPrice}
                  onChange={(e) => setFormData({...formData, originalPrice: e.target.value})}
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
                  min="0"
                  step="0.01"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Estado
                </label>
                <select
                  value={formData.status}
                  onChange={(e) => setFormData({...formData, status: e.target.value})}
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
                >
                  <option value="active">Activo</option>
                  <option value="inactive">Inactivo</option>
                  <option value="draft">Borrador</option>
                </select>
              </div>
            </div>

            {/* Dynamic fields based on product type */}
            {formData.type === 'course' && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Duración
                  </label>
                  <input
                    type="text"
                    value={formData.duration}
                    onChange={(e) => setFormData({...formData, duration: e.target.value})}
                    className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
                    placeholder="ej: 8 semanas"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Número de Lecciones
                  </label>
                  <input
                    type="number"
                    value={formData.lessons}
                    onChange={(e) => setFormData({...formData, lessons: e.target.value})}
                    className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
                    min="1"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Instructor
                  </label>
                  <input
                    type="text"
                    value={formData.instructor}
                    onChange={(e) => setFormData({...formData, instructor: e.target.value})}
                    className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
            )}

            {formData.type === 'ebook' && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Número de Páginas
                  </label>
                  <input
                    type="number"
                    value={formData.pages}
                    onChange={(e) => setFormData({...formData, pages: e.target.value})}
                    className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
                    min="1"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Formato
                  </label>
                  <select
                    value={formData.format}
                    onChange={(e) => setFormData({...formData, format: e.target.value})}
                    className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="PDF">PDF</option>
                    <option value="EPUB">EPUB</option>
                    <option value="MOBI">MOBI</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Autor
                  </label>
                  <input
                    type="text"
                    value={formData.author}
                    onChange={(e) => setFormData({...formData, author: e.target.value})}
                    className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <FaImage className="inline mr-1" />
                URL de Imagen
              </label>
              <input
                type="url"
                value={formData.image}
                onChange={(e) => setFormData({...formData, image: e.target.value})}
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
                placeholder="https://example.com/image.jpg"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <FaTags className="inline mr-1" />
                Etiquetas
              </label>
              <div className="flex flex-wrap gap-2 mb-3">
                {formData.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm flex items-center gap-2"
                  >
                    {tag}
                    <button
                      type="button"
                      onClick={() => removeTag(tag)}
                      className="text-blue-600 hover:text-blue-800"
                    >
                      <FaTimes className="text-xs" />
                    </button>
                  </span>
                ))}
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newTag}
                  onChange={(e) => setNewTag(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addTag())}
                  className="flex-1 p-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                  placeholder="Agregar etiqueta..."
                />
                <button
                  type="button"
                  onClick={addTag}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  <FaPlus />
                </button>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <label className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={formData.featured}
                  onChange={(e) => setFormData({...formData, featured: e.target.checked})}
                  className="form-checkbox h-5 w-5 text-blue-600"
                />
                <span className="text-sm text-gray-700">Producto Destacado</span>
              </label>
            </div>

            <div className="flex justify-end space-x-3 pt-4 border-t">
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2"
              >
                <FaSave />
                {product ? 'Actualizar' : 'Crear'} Producto
              </button>
            </div>
          </form>
        </motion.div>
      </motion.div>
    );
  };

  const saveProduct = (productData) => {
    if (editingProduct) {
      setProducts(prev => prev.map(p => p.id === productData.id ? productData : p));
      toast.success('Producto actualizado exitosamente');
    } else {
      setProducts(prev => [...prev, productData]);
      toast.success('Producto creado exitosamente');
    }
    
    setShowModal(false);
    setEditingProduct(null);
  };

  const deleteProduct = (id) => {
    if (window.confirm('¿Estás seguro de eliminar este producto?')) {
      setProducts(prev => prev.filter(p => p.id !== id));
      toast.success('Producto eliminado');
    }
  };

  const toggleProductStatus = (id) => {
    setProducts(prev => prev.map(p => 
      p.id === id 
        ? { ...p, status: p.status === 'active' ? 'inactive' : 'active' }
        : p
    ));
    toast.success('Estado actualizado');
  };

  return (
    <>
      <HelmetWrapper
        title="Gestión de Productos y Servicios - Panel Administrativo"
        description="Administra todos los productos y servicios de la plataforma legal"
      />

      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-800">Gestión de Productos</h1>
              <p className="text-gray-600">Administra cursos, ebooks, consultas y servicios</p>
            </div>

            <button
              onClick={() => {
                setEditingProduct(null);
                setShowModal(true);
              }}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg flex items-center gap-2"
            >
              <FaPlus />
              Nuevo Producto
            </button>
          </div>

          {/* Filters and Search */}
          <div className="bg-white rounded-lg shadow-md p-6 mb-8">
            <div className="flex flex-col md:flex-row gap-4 items-center">
              <div className="flex-1 relative">
                <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Buscar productos..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                {categories.map(category => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mt-6">
              {productTypes.map(type => {
                const Icon = type.icon;
                const count = products.filter(p => p.type === type.id).length;
                return (
                  <div key={type.id} className="text-center p-4 bg-gray-50 rounded-lg">
                    <Icon className={`text-2xl text-${type.color}-600 mx-auto mb-2`} />
                    <p className="font-semibold text-gray-800">{count}</p>
                    <p className="text-sm text-gray-600">{type.name}s</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Products Table */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="text-left p-4 font-medium text-gray-700">Producto</th>
                    <th className="text-left p-4 font-medium text-gray-700">Tipo</th>
                    <th className="text-left p-4 font-medium text-gray-700">Precio</th>
                    <th className="text-left p-4 font-medium text-gray-700">Estado</th>
                    <th className="text-left p-4 font-medium text-gray-700">Destacado</th>
                    <th className="text-left p-4 font-medium text-gray-700">Actualizado</th>
                    <th className="text-left p-4 font-medium text-gray-700">Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {isLoading ? (
                    <tr>
                      <td colSpan="7" className="text-center py-12">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
                        Cargando productos...
                      </td>
                    </tr>
                  ) : filteredProducts.length === 0 ? (
                    <tr>
                      <td colSpan="7" className="text-center py-12 text-gray-500">
                        No se encontraron productos
                      </td>
                    </tr>
                  ) : (
                    filteredProducts.map(product => {
                      const TypeIcon = productTypes.find(t => t.id === product.type)?.icon || FaFileAlt;
                      
                      return (
                        <tr key={product.id} className="border-b hover:bg-gray-50">
                          <td className="p-4">
                            <div className="flex items-center space-x-3">
                              <img
                                src={product.image || '/placeholder-product.jpg'}
                                alt={product.title}
                                className="w-12 h-12 rounded-lg object-cover"
                              />
                              <div>
                                <h4 className="font-medium text-gray-800">{product.title}</h4>
                                <p className="text-sm text-gray-600 line-clamp-1">
                                  {product.description}
                                </p>
                              </div>
                            </div>
                          </td>
                          
                          <td className="p-4">
                            <div className="flex items-center space-x-2">
                              <TypeIcon className="text-gray-600" />
                              <span className="text-sm text-gray-700">
                                {productTypes.find(t => t.id === product.type)?.name}
                              </span>
                            </div>
                          </td>
                          
                          <td className="p-4">
                            <div className="flex items-center space-x-2">
                              <span className="font-semibold text-green-600">${product.price}</span>
                              {product.originalPrice && (
                                <span className="text-sm text-gray-400 line-through">
                                  ${product.originalPrice}
                                </span>
                              )}
                            </div>
                          </td>
                          
                          <td className="p-4">
                            <button
                              onClick={() => toggleProductStatus(product.id)}
                              className={`flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium ${
                                product.status === 'active'
                                  ? 'bg-green-100 text-green-800'
                                  : 'bg-red-100 text-red-800'
                              }`}
                            >
                              {product.status === 'active' ? <FaToggleOn /> : <FaToggleOff />}
                              {product.status === 'active' ? 'Activo' : 'Inactivo'}
                            </button>
                          </td>
                          
                          <td className="p-4">
                            {product.featured ? (
                              <FaStar className="text-yellow-500" />
                            ) : (
                              <span className="text-gray-400">-</span>
                            )}
                          </td>
                          
                          <td className="p-4 text-sm text-gray-600">
                            {product.updatedAt}
                          </td>
                          
                          <td className="p-4">
                            <div className="flex items-center space-x-2">
                              <button
                                onClick={() => {
                                  setEditingProduct(product);
                                  setShowModal(true);
                                }}
                                className="p-2 text-blue-600 hover:bg-blue-100 rounded-lg"
                                title="Editar"
                              >
                                <FaEdit />
                              </button>
                              
                              <button
                                onClick={() => deleteProduct(product.id)}
                                className="p-2 text-red-600 hover:bg-red-100 rounded-lg"
                                title="Eliminar"
                              >
                                <FaTrash />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <AnimatePresence>
          {showModal && (
            <ProductModal
              product={editingProduct}
              onClose={() => {
                setShowModal(false);
                setEditingProduct(null);
              }}
              onSave={saveProduct}
            />
          )}
        </AnimatePresence>
      </div>
    </>
  );
};

export default ProductServiceManager;
