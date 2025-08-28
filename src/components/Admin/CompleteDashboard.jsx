import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaUsers, FaDollarSign, FaShoppingCart, FaEye, FaArrowUp, FaArrowDown,
  FaCalendarAlt, FaFileAlt, FaGraduationCap, FaBook, FaVideo, FaUserTie,
  FaChartBar, FaChartLine, FaDownload, FaFilter, FaSearch, FaRedo,
  FaBell, FaCog, FaSpinner
} from 'react-icons/fa';
// Mock chart components - no external dependencies needed
const Line = ({ data, options, ...props }) => (
  <div className="w-full h-64 bg-gradient-to-br from-blue-50 to-indigo-100 rounded-lg flex items-center justify-center">
    <div className="text-center">
      <FaChartLine className="text-4xl text-blue-500 mb-2 mx-auto" />
      <p className="text-gray-600">Gráfico de Líneas</p>
    </div>
  </div>
);

const Bar = ({ data, options, ...props }) => (
  <div className="w-full h-64 bg-gradient-to-br from-green-50 to-emerald-100 rounded-lg flex items-center justify-center">
    <div className="text-center">
      <FaChartBar className="text-4xl text-green-500 mb-2 mx-auto" />
      <p className="text-gray-600">Gráfico de Barras</p>
    </div>
  </div>
);

const Pie = ({ data, options, ...props }) => (
  <div className="w-full h-64 bg-gradient-to-br from-purple-50 to-violet-100 rounded-lg flex items-center justify-center">
    <div className="text-center">
      <FaChartBar className="text-4xl text-purple-500 mb-2 mx-auto" />
      <p className="text-gray-600">Gráfico de Pastel</p>
    </div>
  </div>
);

const Doughnut = ({ data, options, ...props }) => (
  <div className="w-full h-64 bg-gradient-to-br from-orange-50 to-amber-100 rounded-lg flex items-center justify-center">
    <div className="text-center">
      <FaChartBar className="text-4xl text-orange-500 mb-2 mx-auto" />
      <p className="text-gray-600">Gráfico de Dona</p>
    </div>
  </div>
);
import { useAuth } from '../../context/AuthContext';
import HelmetWrapper from '../Common/HelmetWrapper';
import LoadingSpinner from '../Common/LoadingSpinner';
import { toast } from 'react-hot-toast';

const CompleteDashboard = () => {
  const { user, isAuthenticated } = useAuth();
  const [timeRange, setTimeRange] = useState('30days');
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [dashboardData, setDashboardData] = useState({
    overview: {
      totalUsers: 0,
      totalRevenue: 0,
      totalOrders: 0,
      totalProducts: 0
    },
    trends: {
      usersGrowth: 0,
      revenueGrowth: 0,
      ordersGrowth: 0,
      productsGrowth: 0
    }
  });

  useEffect(() => {
    loadDashboardData();
  }, [timeRange, loadDashboardData]);

  // Optimized data loading with caching
  const loadDashboardData = useCallback(async (refresh = false) => {
    if (refresh) {
      setIsRefreshing(true);
    } else {
      setIsLoading(true);
    }
    
    try {
      // Check cache first
      const cacheKey = `dashboard_${timeRange}`;
      const cached = localStorage.getItem(cacheKey);
      
      if (cached && !refresh) {
        const { data, timestamp } = JSON.parse(cached);
        const isExpired = Date.now() - timestamp > 5 * 60 * 1000; // 5 minutes
        
        if (!isExpired) {
          setDashboardData(data);
          setIsLoading(false);
          return;
        }
      }

      // Mock dashboard data - replace with real API calls
      const mockData = {
        overview: {
          totalUsers: 2847,
          totalRevenue: 45678.50,
          totalOrders: 892,
          totalProducts: 47
        },
        trends: {
          usersGrowth: 12.5,
          revenueGrowth: 8.3,
          ordersGrowth: -2.1,
          productsGrowth: 15.7
        },
        revenueChart: {
          labels: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'],
          data: [3500, 4200, 3800, 5100, 4600, 5800, 6200, 5900, 6400, 7100, 6800, 7500]
        },
        ordersChart: {
          labels: ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'],
          data: [65, 78, 85, 72, 95, 88, 92]
        },
        productsChart: {
          labels: ['Cursos', 'E-books', 'Masterclass', 'Consultas', 'Plantillas'],
          data: [15, 8, 5, 12, 7]
        },
        recentOrders: [
          {
            id: 'ORD-001',
            customer: 'María García',
            product: 'Curso de Derecho Penal',
            amount: 149,
            status: 'completed',
            date: '2024-03-15'
          },
          {
            id: 'ORD-002',
            customer: 'Carlos Mendoza',
            product: 'E-book Contratos',
            amount: 29,
            status: 'pending',
            date: '2024-03-15'
          },
          {
            id: 'ORD-003',
            customer: 'Ana López',
            product: 'Consulta Legal Express',
            amount: 75,
            status: 'completed',
            date: '2024-03-14'
          }
        ],
        topProducts: [
          { name: 'Curso Derecho Penal', sales: 145, revenue: 21755 },
          { name: 'E-book Contratos', sales: 89, revenue: 2581 },
          { name: 'Consulta Express', sales: 67, revenue: 5025 },
          { name: 'Masterclass Defensa', sales: 34, revenue: 10166 },
          { name: 'Kit Documentos', sales: 23, revenue: 1035 }
        ],
        userStats: {
          newUsers: 234,
          activeUsers: 1456,
          returningUsers: 892,
          churned: 45
        }
      };

      // Cache the data
      localStorage.setItem(cacheKey, JSON.stringify({
        data: mockData,
        timestamp: Date.now()
      }));
      
      setDashboardData(mockData);
      toast.success('Dashboard actualizado correctamente');
    } catch (error) {
      console.error('Error loading dashboard data:', error);
      toast.error('Error al cargar los datos del dashboard');
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  }, [timeRange]);

  const StatCard = ({ title, value, growth, icon: Icon, color, prefix = '', suffix = '' }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-xl shadow-md p-6"
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-500 text-sm font-medium">{title}</p>
          <p className="text-3xl font-bold text-gray-800 mt-2">
            {prefix}{typeof value === 'number' ? value.toLocaleString() : value}{suffix}
          </p>
        </div>
        <div className={`p-3 rounded-lg bg-${color}-100`}>
          <Icon className={`text-2xl text-${color}-600`} />
        </div>
      </div>
      
      {growth !== undefined && (
        <div className="mt-4 flex items-center">
          {growth >= 0 ? (
            <FaArrowUp className="text-green-500 mr-2" />
          ) : (
            <FaArrowDown className="text-red-500 mr-2" />
          )}
          <span className={`text-sm font-medium ${growth >= 0 ? 'text-green-600' : 'text-red-600'}`}>
            {growth >= 0 ? '+' : ''}{growth}%
          </span>
          <span className="text-gray-500 text-sm ml-2">vs período anterior</span>
        </div>
      )}
    </motion.div>
  );

  const revenueChartData = {
    labels: dashboardData.revenueChart?.labels || [],
    datasets: [
      {
        label: 'Ingresos ($)',
        data: dashboardData.revenueChart?.data || [],
        borderColor: 'rgb(59, 130, 246)',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        fill: true,
        tension: 0.4
      }
    ]
  };

  const ordersChartData = {
    labels: dashboardData.ordersChart?.labels || [],
    datasets: [
      {
        label: 'Pedidos',
        data: dashboardData.ordersChart?.data || [],
        backgroundColor: 'rgba(34, 197, 94, 0.8)',
        borderColor: 'rgb(34, 197, 94)',
        borderWidth: 1
      }
    ]
  };

  const productsChartData = {
    labels: dashboardData.productsChart?.labels || [],
    datasets: [
      {
        data: dashboardData.productsChart?.data || [],
        backgroundColor: [
          'rgba(59, 130, 246, 0.8)',
          'rgba(34, 197, 94, 0.8)',
          'rgba(168, 85, 247, 0.8)',
          'rgba(251, 146, 60, 0.8)',
          'rgba(156, 163, 175, 0.8)'
        ],
        borderWidth: 0
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top'
      }
    }
  };

  return (
    <>
      <HelmetWrapper
        title="Dashboard Administrativo - Panel de Control"
        description="Panel de control completo para administrar la plataforma legal"
      />

      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 py-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-800">Dashboard Administrativo</h1>
              <p className="text-gray-600">Panel de control y métricas de la plataforma</p>
            </div>

            <div className="flex items-center space-x-4">
              <select
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value)}
                className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                <option value="7days">Últimos 7 días</option>
                <option value="30days">Últimos 30 días</option>
                <option value="90days">Últimos 3 meses</option>
                <option value="12months">Último año</option>
              </select>

              <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2">
                <FaDownload />
                Exportar
              </button>
            </div>
          </div>

          {isLoading ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
              <p className="text-gray-600">Cargando datos del dashboard...</p>
            </div>
          ) : (
            <>
              {/* Overview Stats */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <StatCard
                  title="Total Usuarios"
                  value={dashboardData.overview.totalUsers}
                  growth={dashboardData.trends.usersGrowth}
                  icon={FaUsers}
                  color="blue"
                />
                <StatCard
                  title="Ingresos Totales"
                  value={dashboardData.overview.totalRevenue}
                  growth={dashboardData.trends.revenueGrowth}
                  icon={FaDollarSign}
                  color="green"
                  prefix="$"
                />
                <StatCard
                  title="Total Pedidos"
                  value={dashboardData.overview.totalOrders}
                  growth={dashboardData.trends.ordersGrowth}
                  icon={FaShoppingCart}
                  color="orange"
                />
                <StatCard
                  title="Productos Activos"
                  value={dashboardData.overview.totalProducts}
                  growth={dashboardData.trends.productsGrowth}
                  icon={FaFileAlt}
                  color="purple"
                />
              </div>

              {/* Charts Section */}
              <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-8">
                {/* Revenue Chart */}
                <div className="xl:col-span-2 bg-white rounded-xl shadow-md p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-semibold text-gray-800">
                      <FaChartLine className="inline mr-2" />
                      Ingresos Mensuales
                    </h3>
                  </div>
                  <div className="h-80">
                    <Line data={revenueChartData} options={chartOptions} />
                  </div>
                </div>

                {/* Products Distribution */}
                <div className="bg-white rounded-xl shadow-md p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-semibold text-gray-800">
                      <FaChartBar className="inline mr-2" />
                      Distribución Productos
                    </h3>
                  </div>
                  <div className="h-80">
                    <Doughnut data={productsChartData} options={chartOptions} />
                  </div>
                </div>
              </div>

              {/* Orders Chart */}
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-8">
                <div className="bg-white rounded-xl shadow-md p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-semibold text-gray-800">
                      <FaChartBar className="inline mr-2" />
                      Pedidos por Día de la Semana
                    </h3>
                  </div>
                  <div className="h-80">
                    <Bar data={ordersChartData} options={chartOptions} />
                  </div>
                </div>

                {/* Top Products */}
                <div className="bg-white rounded-xl shadow-md p-6">
                  <h3 className="text-lg font-semibold text-gray-800 mb-6">
                    <FaArrowUp className="inline mr-2" />
                    Productos Más Vendidos
                  </h3>
                  
                  <div className="space-y-4">
                    {dashboardData.topProducts?.map((product, index) => (
                      <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                            <span className="text-blue-600 font-semibold text-sm">{index + 1}</span>
                          </div>
                          <div>
                            <h4 className="font-medium text-gray-800">{product.name}</h4>
                            <p className="text-sm text-gray-600">{product.sales} ventas</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold text-green-600">${product.revenue.toLocaleString()}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Recent Activity */}
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                {/* Recent Orders */}
                <div className="bg-white rounded-xl shadow-md p-6">
                  <h3 className="text-lg font-semibold text-gray-800 mb-6">
                    <FaShoppingCart className="inline mr-2" />
                    Pedidos Recientes
                  </h3>
                  
                  <div className="space-y-4">
                    {dashboardData.recentOrders?.map((order) => (
                      <div key={order.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div>
                          <h4 className="font-medium text-gray-800">{order.customer}</h4>
                          <p className="text-sm text-gray-600">{order.product}</p>
                          <p className="text-xs text-gray-500">{order.date}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold text-gray-800">${order.amount}</p>
                          <span className={`px-2 py-1 text-xs rounded-full ${
                            order.status === 'completed' 
                              ? 'bg-green-100 text-green-800' 
                              : 'bg-yellow-100 text-yellow-800'
                          }`}>
                            {order.status === 'completed' ? 'Completado' : 'Pendiente'}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* User Statistics */}
                <div className="bg-white rounded-xl shadow-md p-6">
                  <h3 className="text-lg font-semibold text-gray-800 mb-6">
                    <FaUsers className="inline mr-2" />
                    Estadísticas de Usuarios
                  </h3>
                  
                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                        <span className="text-gray-700">Usuarios Nuevos</span>
                      </div>
                      <span className="font-semibold text-gray-800">
                        {dashboardData.userStats?.newUsers}
                      </span>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                        <span className="text-gray-700">Usuarios Activos</span>
                      </div>
                      <span className="font-semibold text-gray-800">
                        {dashboardData.userStats?.activeUsers}
                      </span>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                        <span className="text-gray-700">Usuarios Recurrentes</span>
                      </div>
                      <span className="font-semibold text-gray-800">
                        {dashboardData.userStats?.returningUsers}
                      </span>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                        <span className="text-gray-700">Usuarios Inactivos</span>
                      </div>
                      <span className="font-semibold text-gray-800">
                        {dashboardData.userStats?.churned}
                      </span>
                    </div>

                    <div className="pt-4 border-t">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="text-center p-3 bg-blue-50 rounded-lg">
                          <p className="text-2xl font-bold text-blue-600">
                            {((dashboardData.userStats?.activeUsers / dashboardData.overview.totalUsers) * 100).toFixed(1)}%
                          </p>
                          <p className="text-sm text-gray-600">Tasa de Actividad</p>
                        </div>
                        
                        <div className="text-center p-3 bg-green-50 rounded-lg">
                          <p className="text-2xl font-bold text-green-600">
                            {((dashboardData.userStats?.returningUsers / dashboardData.overview.totalUsers) * 100).toFixed(1)}%
                          </p>
                          <p className="text-sm text-gray-600">Tasa de Retención</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
};

export default CompleteDashboard;
