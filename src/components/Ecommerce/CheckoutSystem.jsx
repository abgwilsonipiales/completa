import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaShoppingCart, FaCreditCard, FaPaypal, FaUniversity, FaShieldAlt,
  FaUser, FaEnvelope, FaPhone, FaMapMarkerAlt, FaLock, FaCheck,
  FaArrowLeft, FaReceipt, FaDownload, FaCopy
} from 'react-icons/fa';
import { toast } from 'react-hot-toast';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { useNavigate } from 'react-router-dom';

const CheckoutSystem = () => {
  const { user } = useAuth();
  const { cart, total, clearCart } = useCart();
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);
  const [orderDetails, setOrderDetails] = useState(null);
  const [formData, setFormData] = useState({
    // Billing Info
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    // Address
    address: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'Ecuador',
    // Payment
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardName: '',
    // Bank Transfer
    bankAccount: '',
    // PayPal
    paypalEmail: ''
  });

  useEffect(() => {
    if (cart.length === 0 && !orderComplete) {
      navigate('/tienda');
    }
  }, [cart, navigate, orderComplete]);

  useEffect(() => {
    if (user) {
      setFormData(prev => ({
        ...prev,
        firstName: user.firstName || '',
        lastName: user.lastName || '',
        email: user.email || '',
        phone: user.phone || ''
      }));
    }
  }, [user]);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const validateStep = (step) => {
    switch (step) {
      case 1:
        return formData.firstName && formData.lastName && formData.email && formData.phone;
      case 2:
        if (paymentMethod === 'card') {
          return formData.cardNumber && formData.expiryDate && formData.cvv && formData.cardName;
        }
        if (paymentMethod === 'bank') {
          return formData.bankAccount;
        }
        if (paymentMethod === 'paypal') {
          return formData.paypalEmail;
        }
        return true;
      default:
        return true;
    }
  };

  const processPayment = async () => {
    setIsProcessing(true);
    try {
      // Simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      const orderId = `ORD-${Date.now()}`;
      const orderData = {
        id: orderId,
        date: new Date().toISOString(),
        items: cart,
        total: total,
        paymentMethod: paymentMethod,
        status: 'completed',
        billingInfo: {
          name: `${formData.firstName} ${formData.lastName}`,
          email: formData.email,
          phone: formData.phone
        }
      };

      setOrderDetails(orderData);
      setOrderComplete(true);
      clearCart();
      toast.success('¡Pago procesado exitosamente!');
    } catch (error) {
      toast.error('Error al procesar el pago');
      console.error('Payment error:', error);
    } finally {
      setIsProcessing(false);
    }
  };

  const BillingForm = () => (
    <div className="space-y-6">
      <h3 className="text-xl font-semibold text-gray-800 mb-4">Información de Facturación</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <FaUser className="inline mr-2" />
            Nombres
          </label>
          <input
            type="text"
            value={formData.firstName}
            onChange={(e) => handleInputChange('firstName', e.target.value)}
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
            placeholder="Tus nombres"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Apellidos
          </label>
          <input
            type="text"
            value={formData.lastName}
            onChange={(e) => handleInputChange('lastName', e.target.value)}
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
            placeholder="Tus apellidos"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <FaEnvelope className="inline mr-2" />
            Email
          </label>
          <input
            type="email"
            value={formData.email}
            onChange={(e) => handleInputChange('email', e.target.value)}
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
            placeholder="tu@email.com"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <FaPhone className="inline mr-2" />
            Teléfono
          </label>
          <input
            type="tel"
            value={formData.phone}
            onChange={(e) => handleInputChange('phone', e.target.value)}
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
            placeholder="0999999999"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          <FaMapMarkerAlt className="inline mr-2" />
          Dirección
        </label>
        <input
          type="text"
          value={formData.address}
          onChange={(e) => handleInputChange('address', e.target.value)}
          className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
          placeholder="Dirección completa"
        />
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Ciudad</label>
          <input
            type="text"
            value={formData.city}
            onChange={(e) => handleInputChange('city', e.target.value)}
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
            placeholder="Ciudad"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Provincia</label>
          <input
            type="text"
            value={formData.state}
            onChange={(e) => handleInputChange('state', e.target.value)}
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
            placeholder="Provincia"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Código Postal</label>
          <input
            type="text"
            value={formData.zipCode}
            onChange={(e) => handleInputChange('zipCode', e.target.value)}
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
            placeholder="Código"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">País</label>
          <select
            value={formData.country}
            onChange={(e) => handleInputChange('country', e.target.value)}
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
          >
            <option value="Ecuador">Ecuador</option>
            <option value="Colombia">Colombia</option>
            <option value="Peru">Perú</option>
            <option value="Other">Otro</option>
          </select>
        </div>
      </div>
    </div>
  );

  const PaymentForm = () => (
    <div className="space-y-6">
      <h3 className="text-xl font-semibold text-gray-800 mb-4">Método de Pago</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <button
          onClick={() => setPaymentMethod('card')}
          className={`p-4 border rounded-lg flex flex-col items-center space-y-2 transition-colors ${
            paymentMethod === 'card' ? 'border-blue-500 bg-blue-50' : 'border-gray-200'
          }`}
        >
          <FaCreditCard className="text-2xl text-gray-600" />
          <span className="font-medium">Tarjeta</span>
        </button>
        
        <button
          onClick={() => setPaymentMethod('paypal')}
          className={`p-4 border rounded-lg flex flex-col items-center space-y-2 transition-colors ${
            paymentMethod === 'paypal' ? 'border-blue-500 bg-blue-50' : 'border-gray-200'
          }`}
        >
          <FaPaypal className="text-2xl text-blue-600" />
          <span className="font-medium">PayPal</span>
        </button>
        
        <button
          onClick={() => setPaymentMethod('bank')}
          className={`p-4 border rounded-lg flex flex-col items-center space-y-2 transition-colors ${
            paymentMethod === 'bank' ? 'border-blue-500 bg-blue-50' : 'border-gray-200'
          }`}
        >
          <FaUniversity className="text-2xl text-green-600" />
          <span className="font-medium">Transferencia</span>
        </button>
      </div>

      {paymentMethod === 'card' && (
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <FaCreditCard className="inline mr-2" />
              Número de Tarjeta
            </label>
            <input
              type="text"
              value={formData.cardNumber}
              onChange={(e) => handleInputChange('cardNumber', e.target.value.replace(/\D/g, '').slice(0, 16))}
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
              placeholder="1234 5678 9012 3456"
            />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Fecha Exp.</label>
              <input
                type="text"
                value={formData.expiryDate}
                onChange={(e) => handleInputChange('expiryDate', e.target.value)}
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
                placeholder="MM/AA"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <FaLock className="inline mr-2" />
                CVV
              </label>
              <input
                type="text"
                value={formData.cvv}
                onChange={(e) => handleInputChange('cvv', e.target.value.replace(/\D/g, '').slice(0, 4))}
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
                placeholder="123"
              />
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Nombre en la Tarjeta</label>
            <input
              type="text"
              value={formData.cardName}
              onChange={(e) => handleInputChange('cardName', e.target.value)}
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
              placeholder="Nombre completo"
            />
          </div>
        </div>
      )}

      {paymentMethod === 'paypal' && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <FaPaypal className="inline mr-2" />
            Email de PayPal
          </label>
          <input
            type="email"
            value={formData.paypalEmail}
            onChange={(e) => handleInputChange('paypalEmail', e.target.value)}
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
            placeholder="tu-paypal@email.com"
          />
        </div>
      )}

      {paymentMethod === 'bank' && (
        <div className="space-y-4">
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <h4 className="font-medium text-yellow-800 mb-2">Datos para Transferencia Bancaria</h4>
            <div className="text-sm text-yellow-700 space-y-1">
              <p><strong>Banco:</strong> Banco Pichincha</p>
              <p><strong>Cuenta:</strong> 2100123456</p>
              <p><strong>Beneficiario:</strong> Wilson Ipiales</p>
              <p><strong>Email:</strong> pagos@wilsonipiales.com</p>
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Número de Comprobante
            </label>
            <input
              type="text"
              value={formData.bankAccount}
              onChange={(e) => handleInputChange('bankAccount', e.target.value)}
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
              placeholder="Ingresa el número de tu comprobante"
            />
          </div>
        </div>
      )}
    </div>
  );

  const OrderSummary = () => (
    <div className="bg-gray-50 rounded-lg p-6">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">Resumen del Pedido</h3>
      
      <div className="space-y-3 mb-6">
        {cart.map((item) => (
          <div key={item.id} className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <img
                src={item.image || '/placeholder-product.jpg'}
                alt={item.title}
                className="w-12 h-12 object-cover rounded"
              />
              <div>
                <h4 className="font-medium text-sm">{item.title}</h4>
                <p className="text-xs text-gray-600">{item.category}</p>
              </div>
            </div>
            <span className="font-semibold text-green-600">${item.price}</span>
          </div>
        ))}
      </div>
      
      <div className="border-t pt-4 space-y-2">
        <div className="flex justify-between">
          <span>Subtotal:</span>
          <span>${total}</span>
        </div>
        <div className="flex justify-between">
          <span>IVA (12%):</span>
          <span>${(total * 0.12).toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-lg font-bold">
          <span>Total:</span>
          <span className="text-green-600">${(total * 1.12).toFixed(2)}</span>
        </div>
      </div>
      
      <div className="mt-6 flex items-center text-sm text-gray-600">
        <FaShieldAlt className="mr-2 text-green-500" />
        Transacción 100% segura
      </div>
    </div>
  );

  const OrderComplete = () => (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      className="text-center py-12"
    >
      <div className="bg-green-100 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
        <FaCheck className="text-3xl text-green-600" />
      </div>
      
      <h2 className="text-3xl font-bold text-gray-800 mb-4">¡Pago Exitoso!</h2>
      <p className="text-gray-600 mb-8">Tu pedido ha sido procesado correctamente</p>
      
      <div className="bg-white rounded-lg shadow-md p-6 max-w-md mx-auto mb-8">
        <h3 className="font-semibold text-gray-800 mb-4">Detalles del Pedido</h3>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span>Orden:</span>
            <span className="font-mono">{orderDetails?.id}</span>
          </div>
          <div className="flex justify-between">
            <span>Total:</span>
            <span className="font-semibold text-green-600">${(orderDetails?.total * 1.12).toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span>Método:</span>
            <span>{paymentMethod === 'card' ? 'Tarjeta' : paymentMethod === 'paypal' ? 'PayPal' : 'Transferencia'}</span>
          </div>
        </div>
      </div>
      
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <button
          onClick={() => navigate('/dashboard/compras')}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg flex items-center gap-2"
        >
          <FaReceipt />
          Ver Mis Compras
        </button>
        
        <button
          onClick={() => navigate('/tienda')}
          className="bg-gray-600 hover:bg-gray-700 text-white px-6 py-3 rounded-lg"
        >
          Seguir Comprando
        </button>
      </div>
    </motion.div>
  );

  if (orderComplete) {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-2xl mx-auto px-4">
          <OrderComplete />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex items-center mb-8">
          <button
            onClick={() => navigate('/tienda')}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-800"
          >
            <FaArrowLeft />
            Volver a la Tienda
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-md p-6">
              {/* Progress Steps */}
              <div className="flex items-center justify-center mb-8">
                <div className="flex items-center space-x-4">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    currentStep >= 1 ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-600'
                  }`}>
                    1
                  </div>
                  <div className={`h-1 w-16 ${currentStep >= 2 ? 'bg-blue-600' : 'bg-gray-200'}`}></div>
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    currentStep >= 2 ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-600'
                  }`}>
                    2
                  </div>
                  <div className={`h-1 w-16 ${currentStep >= 3 ? 'bg-blue-600' : 'bg-gray-200'}`}></div>
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    currentStep >= 3 ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-600'
                  }`}>
                    3
                  </div>
                </div>
              </div>

              <AnimatePresence mode="wait">
                {currentStep === 1 && (
                  <motion.div
                    key="step1"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                  >
                    <BillingForm />
                  </motion.div>
                )}
                
                {currentStep === 2 && (
                  <motion.div
                    key="step2"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                  >
                    <PaymentForm />
                  </motion.div>
                )}
                
                {currentStep === 3 && (
                  <motion.div
                    key="step3"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                  >
                    <div className="text-center">
                      <h3 className="text-xl font-semibold text-gray-800 mb-4">Confirmar Pedido</h3>
                      <p className="text-gray-600 mb-6">Revisa tu información y confirma la compra</p>
                      
                      {isProcessing ? (
                        <div className="py-12">
                          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-4"></div>
                          <p className="text-gray-600">Procesando pago...</p>
                        </div>
                      ) : (
                        <button
                          onClick={processPayment}
                          className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-lg text-lg font-semibold"
                        >
                          Confirmar Pago ${(total * 1.12).toFixed(2)}
                        </button>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Navigation Buttons */}
              {currentStep < 3 && !isProcessing && (
                <div className="flex justify-between mt-8">
                  <button
                    onClick={() => setCurrentStep(Math.max(1, currentStep - 1))}
                    disabled={currentStep === 1}
                    className="px-6 py-3 border border-gray-300 rounded-lg text-gray-600 hover:text-gray-800 disabled:opacity-50"
                  >
                    Anterior
                  </button>
                  
                  <button
                    onClick={() => setCurrentStep(currentStep + 1)}
                    disabled={!validateStep(currentStep)}
                    className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
                  >
                    Siguiente
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-1">
            <OrderSummary />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutSystem;
