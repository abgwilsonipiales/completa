import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaShoppingCart, FaSearch, FaStar, FaEye, FaTrash, FaCreditCard,
  FaShieldAlt, FaDownload, FaBook, FaGraduationCap, FaFileAlt,
  FaCertificate, FaUsers, FaClock, FaCheckCircle
} from 'react-icons/fa';
import { toast } from 'react-hot-toast';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import HelmetWrapper from '../Common/HelmetWrapper';

const CompleteEcommerceSystem = () => {
  const { user } = useAuth();
  const { cart, addToCart, removeFromCart } = useCart();
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showCart, setShowCart] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadProducts();
  }, []);

  useEffect(() => {
    let filtered = products;
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(product => product.category === selectedCategory);
    }
    if (searchTerm) {
      filtered = filtered.filter(product =>
        product.title.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    setFilteredProducts(filtered);
  }, [products, selectedCategory, searchTerm]);

  const loadProducts = async () => {
    setIsLoading(true);
    try {
      // Intentar cargar desde localStorage primero
      const savedProducts = localStorage.getItem('products');
      if (savedProducts) {
        const products = JSON.parse(savedProducts);
        setProducts(products);
        setCategories(['all', ...new Set(products.map(p => p.category))]);
        setIsLoading(false);
        return;
      }

      const mockProducts = [
        {
          id: 1,
          title: 'Curso Completo de Derecho Penal',
          description: 'Aprende los fundamentos del derecho penal ecuatoriano con casos prácticos y ejercicios interactivos.',
          price: 149,
          originalPrice: 199,
          category: 'courses',
          image: '/products/curso-penal.jpg',
          rating: 4.8,
          reviews: 245,
          instructor: 'Abg. Wilson Ipiales',
          duration: '8 semanas',
          certificate: true,
          students: 1250,
          features: [
            'Acceso de por vida',
            'Certificado de finalización',
            'Soporte del instructor',
            '24 lecciones en video'
          ]
        },
        {
          id: 2,
          title: 'E-book: Guía Práctica de Contratos',
          description: 'Manual completo sobre elaboración y análisis de contratos en Ecuador.',
          price: 29,
          originalPrice: 39,
          category: 'ebooks',
          image: '/products/ebook-contratos.jpg',
          rating: 4.6,
          reviews: 89,
          author: 'Abg. Wilson Ipiales',
          pages: 250,
          features: [
            'Formato PDF descargable',
            'Casos prácticos incluidos',
            'Modelos de contratos',
            'Actualizado 2024'
          ]
        },
        {
          id: 3,
          title: 'Masterclass: Defensa Penal Efectiva',
          description: 'Técnicas avanzadas de defensa penal con el Abg. Wilson Ipiales.',
          price: 299,
          originalPrice: 399,
          category: 'masterclass',
          image: '/products/masterclass-defensa.jpg',
          rating: 4.9,
          reviews: 156,
          instructor: 'Abg. Wilson Ipiales',
          duration: '2 días intensivos',
          certificate: true,
          features: [
            'Sesiones en vivo',
            'Grabaciones incluidas',
            'Material exclusivo',
            'Q&A con el instructor'
          ]
        }
      ];

      setProducts(mockProducts);
      setCategories([
        { id: 'all', name: 'Todos', count: mockProducts.length },
        { id: 'courses', name: 'Cursos', count: 1 },
        { id: 'ebooks', name: 'E-books', count: 1 },
        { id: 'masterclass', name: 'Masterclass', count: 1 }
      ]);

    } catch (error) {
      console.error('Error loading products:', error);
      toast.error('Error al cargar productos');
    } finally {
      setIsLoading(false);
    }
  };

  const ProductCard = ({ product }) => (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ y: -5 }}
      className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300"
    >
      <div className="relative">
        <img
          src={product.image || '/placeholder-product.jpg'}
          alt={product.title}
          className="w-full h-48 object-cover"
        />
        {product.originalPrice && (
          <div className="absolute top-3 left-3 bg-red-500 text-white px-2 py-1 rounded-full text-xs font-bold">
            -{Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
          </div>
        )}
        <button
          onClick={() => setSelectedProduct(product)}
          className="absolute top-3 right-3 bg-white p-2 rounded-full shadow-md hover:bg-gray-50"
        >
          <FaEye className="text-gray-600" />
        </button>
      </div>

      <div className="p-4">
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
          product.category === 'courses' ? 'bg-blue-100 text-blue-800' :
          product.category === 'ebooks' ? 'bg-green-100 text-green-800' :
          'bg-purple-100 text-purple-800'
        }`}>
          {product.category === 'courses' ? 'Curso' :
           product.category === 'ebooks' ? 'E-book' : 'Masterclass'}
        </span>

        <h3 className="font-semibold text-gray-800 mb-2 mt-2 line-clamp-2">{product.title}</h3>
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">{product.description}</p>

        <div className="flex items-center mb-3">
          <div className="flex items-center text-yellow-500 text-sm">
            <FaStar className="mr-1" />
            <span className="font-medium">{product.rating}</span>
          </div>
          <span className="text-gray-500 text-sm ml-2">({product.reviews})</span>
        </div>

        {product.instructor && (
          <p className="text-gray-600 text-sm mb-3">
            <FaUsers className="inline mr-1" />
            {product.instructor}
          </p>
        )}

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="text-2xl font-bold text-green-600">${product.price}</span>
            {product.originalPrice && (
              <span className="text-gray-400 line-through text-sm">${product.originalPrice}</span>
            )}
          </div>
          
          <button
            onClick={() => {
              addToCart(product);
              toast.success('Agregado al carrito');
            }}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
          >
            <FaShoppingCart />
            Agregar
          </button>
        </div>
      </div>
    </motion.div>
  );

  const ProductModal = ({ product, onClose }) => (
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
        <div className="relative">
          <img
            src={product.image || '/placeholder-product.jpg'}
            alt={product.title}
            className="w-full h-64 object-cover"
          />
          <button
            onClick={onClose}
            className="absolute top-4 right-4 bg-white p-2 rounded-full text-gray-600 hover:text-gray-800 text-xl"
          >
            ×
          </button>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-800 mb-4">{product.title}</h1>
              <p className="text-gray-600 mb-6">{product.description}</p>

              <div className="flex items-center mb-4">
                <div className="flex items-center text-yellow-500 mr-4">
                  <FaStar className="mr-1" />
                  <span className="font-medium text-lg">{product.rating}</span>
                </div>
                <span className="text-gray-500">({product.reviews} reseñas)</span>
              </div>

              {product.features && (
                <div className="mb-6">
                  <h3 className="font-semibold text-gray-800 mb-3">Lo que incluye:</h3>
                  <ul className="space-y-2">
                    {product.features.map((feature, index) => (
                      <li key={index} className="flex items-center text-gray-700">
                        <FaCheckCircle className="mr-2 text-green-500" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className="lg:pl-8">
              <div className="bg-gray-50 rounded-xl p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <span className="text-3xl font-bold text-green-600">${product.price}</span>
                  {product.originalPrice && (
                    <span className="text-gray-400 line-through text-lg">${product.originalPrice}</span>
                  )}
                </div>

                <button
                  onClick={() => {
                    addToCart(product);
                    toast.success('Agregado al carrito');
                    onClose();
                  }}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 px-6 rounded-lg flex items-center justify-center gap-2 text-lg font-semibold mb-3"
                >
                  <FaShoppingCart />
                  Agregar al Carrito
                </button>

                <div className="space-y-3 text-sm text-gray-600">
                  <div className="flex items-center">
                    <FaShieldAlt className="mr-2 text-green-500" />
                    Compra 100% segura
                  </div>
                  <div className="flex items-center">
                    <FaDownload className="mr-2 text-blue-500" />
                    Acceso inmediato
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );

  return (
    <>
      <HelmetWrapper
        title="Tienda Digital - Cursos y Recursos Legales"
        description="Compra cursos, ebooks, masterclass y servicios legales profesionales"
      />

      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-white shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-gray-800">Tienda Legal</h1>
                <p className="text-gray-600">Cursos, ebooks y servicios profesionales</p>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className="relative">
                  <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Buscar productos..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 w-80"
                  />
                </div>
                
                <button
                  onClick={() => setShowCart(true)}
                  className="relative bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-lg"
                >
                  <FaShoppingCart />
                  {cart.length > 0 && (
                    <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold">
                      {cart.length}
                    </span>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex gap-8">
            {/* Sidebar */}
            <div className="w-64 flex-shrink-0">
              <div className="bg-white rounded-xl shadow-md p-6">
                <h3 className="font-semibold text-gray-800 mb-4">Categorías</h3>
                <div className="space-y-2">
                  {categories.map((category) => (
                    <button
                      key={category.id}
                      onClick={() => setSelectedCategory(category.id)}
                      className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${
                        selectedCategory === category.id
                          ? 'bg-blue-100 text-blue-700'
                          : 'text-gray-600 hover:bg-gray-100'
                      }`}
                    >
                      <span>{category.name}</span>
                      <span className="float-right text-sm">({category.count})</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Products Grid */}
            <div className="flex-1">
              <div className="mb-6">
                <h2 className="text-lg font-semibold text-gray-800">
                  {filteredProducts.length} productos encontrados
                </h2>
              </div>

              {isLoading ? (
                <div className="text-center py-12">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
                  <p className="text-gray-600">Cargando productos...</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <AnimatePresence>
                    {filteredProducts.map(product => (
                      <ProductCard key={product.id} product={product} />
                    ))}
                  </AnimatePresence>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Product Detail Modal */}
        <AnimatePresence>
          {selectedProduct && (
            <ProductModal
              product={selectedProduct}
              onClose={() => setSelectedProduct(null)}
            />
          )}
        </AnimatePresence>
      </div>
    </>
  );
};

export default CompleteEcommerceSystem;
