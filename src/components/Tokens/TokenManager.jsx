import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { dataService } from '../../services/apiService';
import { toast } from 'react-hot-toast';
import { 
  FaCoins, 
  FaStar, 
  FaGift, 
  FaShoppingCart,
  FaTrophy,
  FaGamepad,
  FaHistory,
  FaPlus
} from 'react-icons/fa';

const TokenManager = () => {
  const { user, updateUser } = useAuth();
  const [tokens, setTokens] = useState(user?.tokens || 0);
  const [loading, setLoading] = useState(false);
  const [transactions, setTransactions] = useState([]);
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [showPurchase, setShowPurchase] = useState(false);

  const tokenPackages = [
    {
      id: 'basic',
      name: 'Paquete Básico',
      tokens: 100,
      price: 10,
      bonus: 0,
      popular: false,
      description: 'Perfecto para consultas ocasionales'
    },
    {
      id: 'standard',
      name: 'Paquete Estándar',
      tokens: 300,
      price: 25,
      bonus: 50,
      popular: true,
      description: 'Ideal para uso regular con 50 tokens de regalo'
    },
    {
      id: 'premium',
      name: 'Paquete Premium',
      tokens: 500,
      price: 40,
      bonus: 100,
      popular: false,
      description: 'Para usuarios frecuentes con 100 tokens de regalo'
    },
    {
      id: 'enterprise',
      name: 'Paquete Empresarial',
      tokens: 1000,
      price: 75,
      bonus: 250,
      popular: false,
      description: 'Para empresas con 250 tokens de regalo'
    }
  ];

  const tokenUses = [
    {
      service: 'Consulta IA Avanzada',
      cost: 50,
      icon: FaGamepad,
      description: 'Consulta legal detallada con IA especializada'
    },
    {
      service: 'Generación de Documentos',
      cost: 30,
      icon: FaTrophy,
      description: 'Creación automática de documentos legales'
    },
    {
      service: 'Consulta Express',
      cost: 20,
      icon: FaStar,
      description: 'Respuesta rápida a consultas simples'
    },
    {
      service: 'Revisión de Contratos',
      cost: 40,
      icon: FaGift,
      description: 'Análisis profesional de documentos'
    }
  ];

  useEffect(() => {
    loadTransactions();
  }, []);

  const loadTransactions = async () => {
    try {
      // Mock data for transactions
      setTransactions([
        {
          id: 1,
          type: 'purchase',
          amount: 100,
          description: 'Compra de tokens - Paquete Básico',
          date: new Date().toISOString(),
          status: 'completed'
        },
        {
          id: 2,
          type: 'usage',
          amount: -50,
          description: 'Consulta IA Avanzada',
          date: new Date(Date.now() - 86400000).toISOString(),
          status: 'completed'
        }
      ]);
    } catch (error) {
      console.error('Error loading transactions:', error);
    }
  };

  const handlePurchaseTokens = async (packageData) => {
    setLoading(true);
    try {
      // Simulate purchase process
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const totalTokens = packageData.tokens + packageData.bonus;
      const newTokenBalance = tokens + totalTokens;
      
      setTokens(newTokenBalance);
      updateUser({ tokens: newTokenBalance });
      
      // Add transaction record
      const newTransaction = {
        id: Date.now(),
        type: 'purchase',
        amount: totalTokens,
        description: `Compra de tokens - ${packageData.name}`,
        date: new Date().toISOString(),
        status: 'completed'
      };
      
      setTransactions(prev => [newTransaction, ...prev]);
      
      toast.success(`¡${totalTokens} tokens agregados a tu cuenta!`);
      setShowPurchase(false);
      
    } catch (error) {
      console.error('Error purchasing tokens:', error);
      toast.error('Error al procesar la compra de tokens');
    } finally {
      setLoading(false);
    }
  };

  const useTokens = async (service, cost) => {
    if (tokens < cost) {
      toast.error('No tienes suficientes tokens para este servicio');
      return;
    }

    try {
      setLoading(true);
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const newBalance = tokens - cost;
      setTokens(newBalance);
      updateUser({ tokens: newBalance });
      
      const newTransaction = {
        id: Date.now(),
        type: 'usage',
        amount: -cost,
        description: service,
        date: new Date().toISOString(),
        status: 'completed'
      };
      
      setTransactions(prev => [newTransaction, ...prev]);
      
      toast.success(`Servicio "${service}" activado`);
      
    } catch (error) {
      console.error('Error using tokens:', error);
      toast.error('Error al usar tokens');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      {/* Header with Token Balance */}
      <div className="bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600 rounded-xl shadow-lg p-8 text-center mb-8">
        <div className="flex items-center justify-center mb-4">
          <FaCoins className="text-white text-4xl mr-3" />
          <h1 className="text-3xl font-bold text-white">Sistema de Tokens</h1>
        </div>
        <div className="text-6xl font-bold text-white mb-2">{tokens}</div>
        <p className="text-yellow-100 text-lg">Tokens Disponibles</p>
        <button
          onClick={() => setShowPurchase(true)}
          className="mt-4 bg-white text-yellow-600 px-6 py-3 rounded-lg font-semibold hover:bg-yellow-50 transition-colors inline-flex items-center gap-2"
        >
          <FaPlus /> Comprar Tokens
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Token Uses */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <FaStar className="text-yellow-500 mr-2" />
            Usar Tokens
          </h2>
          
          <div className="space-y-4">
            {tokenUses.map((use, index) => (
              <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                <div className="flex items-center">
                  <use.icon className="text-blue-600 text-xl mr-3" />
                  <div>
                    <h3 className="font-semibold text-gray-900">{use.service}</h3>
                    <p className="text-sm text-gray-600">{use.description}</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-lg font-bold text-gray-900 mb-1">{use.cost} tokens</div>
                  <button
                    onClick={() => useTokens(use.service, use.cost)}
                    disabled={loading || tokens < use.cost}
                    className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                      tokens >= use.cost
                        ? 'bg-blue-600 text-white hover:bg-blue-700'
                        : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    }`}
                  >
                    {loading ? 'Procesando...' : 'Usar'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Transaction History */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <FaHistory className="text-green-600 mr-2" />
            Historial
          </h2>
          
          <div className="space-y-3">
            {transactions.map(transaction => (
              <div key={transaction.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center">
                  {transaction.type === 'purchase' ? (
                    <FaPlus className="text-green-600 mr-3" />
                  ) : (
                    <FaCoins className="text-blue-600 mr-3" />
                  )}
                  <div>
                    <p className="font-medium text-gray-900">{transaction.description}</p>
                    <p className="text-sm text-gray-600">
                      {new Date(transaction.date).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                <div className={`font-bold ${
                  transaction.amount > 0 ? 'text-green-600' : 'text-red-600'
                }`}>
                  {transaction.amount > 0 ? '+' : ''}{transaction.amount}
                </div>
              </div>
            ))}
            
            {transactions.length === 0 && (
              <div className="text-center py-8 text-gray-500">
                <FaHistory className="text-4xl mx-auto mb-4 opacity-50" />
                <p>No hay transacciones registradas</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Purchase Modal */}
      {showPurchase && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-bold text-gray-900">Comprar Tokens</h3>
                <button
                  onClick={() => setShowPurchase(false)}
                  className="text-gray-400 hover:text-gray-600 text-2xl"
                >
                  ×
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {tokenPackages.map(pkg => (
                  <div key={pkg.id} className={`relative border-2 rounded-xl p-6 cursor-pointer transition-all ${
                    pkg.popular 
                      ? 'border-blue-500 bg-blue-50 transform scale-105' 
                      : 'border-gray-200 hover:border-gray-300'
                  }`}>
                    {pkg.popular && (
                      <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-blue-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                        Más Popular
                      </div>
                    )}
                    
                    <div className="text-center">
                      <h4 className="text-xl font-bold text-gray-900 mb-2">{pkg.name}</h4>
                      <div className="text-3xl font-bold text-blue-600 mb-1">{pkg.tokens}</div>
                      <div className="text-sm text-gray-600 mb-2">tokens base</div>
                      {pkg.bonus > 0 && (
                        <div className="text-lg font-semibold text-green-600 mb-2">
                          +{pkg.bonus} bonus
                        </div>
                      )}
                      <div className="text-2xl font-bold text-gray-900 mb-3">${pkg.price}</div>
                      <p className="text-sm text-gray-600 mb-4">{pkg.description}</p>
                      
                      <button
                        onClick={() => handlePurchaseTokens(pkg)}
                        disabled={loading}
                        className={`w-full py-3 rounded-lg font-semibold transition-colors ${
                          pkg.popular
                            ? 'bg-blue-600 text-white hover:bg-blue-700'
                            : 'bg-gray-600 text-white hover:bg-gray-700'
                        } ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
                      >
                        {loading ? 'Procesando...' : 'Comprar'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TokenManager;
