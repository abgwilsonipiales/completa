import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  FaUsers, 
  FaEye, 
  FaShoppingCart, 
  FaDollarSign,
  FaChartLine,
  FaCalendarAlt,
  FaArrowUp,
  FaArrowDown,
  FaDownload,
  FaFilter
} from 'react-icons/fa';
import { Line, Bar, Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

const AnalyticsDashboard = () => {
  const [timeRange, setTimeRange] = useState('7d');
  const [selectedMetric, setSelectedMetric] = useState('users');

  // Mock analytics data
  const analyticsData = {
    overview: {
      totalUsers: { value: 2850, change: 12.5, trend: 'up' },
      pageViews: { value: 45600, change: -3.2, trend: 'down' },
      conversions: { value: 156, change: 24.8, trend: 'up' },
      revenue: { value: 87650, change: 8.9, trend: 'up' }
    },
    chartData: {
      userGrowth: {
        labels: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun'],
        datasets: [{
          label: 'Usuarios Registrados',
          data: [1200, 1450, 1800, 2100, 2500, 2850],
          borderColor: 'rgb(59, 130, 246)',
          backgroundColor: 'rgba(59, 130, 246, 0.1)',
          tension: 0.4
        }]
      },
      serviceUsage: {
        labels: ['Consultas', 'Cursos', 'E-books', 'Citas', 'Documentos'],
        datasets: [{
          label: 'Servicios Utilizados',
          data: [320, 180, 240, 150, 90],
          backgroundColor: [
            '#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6'
          ]
        }]
      },
      revenueByService: {
        labels: ['Derecho Penal', 'Derecho Civil', 'Derecho Laboral', 'Derecho Comercial', 'Otros'],
        datasets: [{
          label: 'Ingresos por Área',
          data: [25000, 18000, 15000, 12000, 8000],
          backgroundColor: 'rgba(59, 130, 246, 0.8)',
          borderColor: 'rgb(59, 130, 246)',
          borderWidth: 1
        }]
      }
    },
    topPages: [
      { page: '/', views: 8520, bounce: '45%' },
      { page: '/servicios', views: 6240, bounce: '32%' },
      { page: '/blog', views: 4890, bounce: '55%' },
      { page: '/contacto', views: 3650, bounce: '28%' },
      { page: '/cursos', views: 2980, bounce: '38%' }
    ],
    userDemographics: {
      age: {
        '18-25': 15,
        '26-35': 35,
        '36-45': 28,
        '46-55': 15,
        '55+': 7
      },
      location: {
        'Bogotá': 45,
        'Medellín': 20,
        'Cali': 15,
        'Barranquilla': 10,
        'Otras': 10
      }
    }
  };

  const timeRangeOptions = [
    { value: '7d', label: 'Últimos 7 días' },
    { value: '30d', label: 'Últimos 30 días' },
    { value: '90d', label: 'Últimos 3 meses' },
    { value: '1y', label: 'Último año' }
  ];

  const StatCard = ({ title, value, change, trend, icon: Icon, prefix = '', suffix = '' }) => (
    <motion.div
      className="bg-white p-6 rounded-lg shadow-md"
      whileHover={{ y: -2 }}
      transition={{ duration: 0.2 }}
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-2xl font-bold text-gray-900">
            {prefix}{typeof value === 'number' ? value.toLocaleString() : value}{suffix}
          </p>
          <div className={`flex items-center mt-1 ${trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
            {trend === 'up' ? <FaArrowUp className="w-3 h-3 mr-1" /> : <FaArrowDown className="w-3 h-3 mr-1" />}
            <span className="text-sm font-medium">{Math.abs(change)}%</span>
          </div>
        </div>
        <div className={`p-3 rounded-full ${trend === 'up' ? 'bg-green-100' : 'bg-red-100'}`}>
          <Icon className={`w-6 h-6 ${trend === 'up' ? 'text-green-600' : 'text-red-600'}`} />
        </div>
      </div>
    </motion.div>
  );

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="mb-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Panel de Analíticas
            </h1>
            <p className="text-gray-600">
              Monitorea el rendimiento de tu plataforma legal
            </p>
          </div>
          
          <div className="flex items-center space-x-4 mt-4 sm:mt-0">
            <select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {timeRangeOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            
            <button className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              <FaDownload className="mr-2" />
              Exportar
            </button>
          </div>
        </div>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard
          title="Total Usuarios"
          value={analyticsData.overview.totalUsers.value}
          change={analyticsData.overview.totalUsers.change}
          trend={analyticsData.overview.totalUsers.trend}
          icon={FaUsers}
        />
        
        <StatCard
          title="Visualizaciones"
          value={analyticsData.overview.pageViews.value}
          change={analyticsData.overview.pageViews.change}
          trend={analyticsData.overview.pageViews.trend}
          icon={FaEye}
        />
        
        <StatCard
          title="Conversiones"
          value={analyticsData.overview.conversions.value}
          change={analyticsData.overview.conversions.change}
          trend={analyticsData.overview.conversions.trend}
          icon={FaShoppingCart}
        />
        
        <StatCard
          title="Ingresos"
          value={analyticsData.overview.revenue.value}
          change={analyticsData.overview.revenue.change}
          trend={analyticsData.overview.revenue.trend}
          icon={FaDollarSign}
          prefix="$"
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* User Growth Chart */}
        <motion.div
          className="bg-white p-6 rounded-lg shadow-md"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Crecimiento de Usuarios</h3>
            <FaChartLine className="text-blue-500" />
          </div>
          <div className="h-64">
            <Line
              data={analyticsData.chartData.userGrowth}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                  legend: {
                    display: false,
                  },
                },
                scales: {
                  y: {
                    beginAtZero: true,
                  },
                },
              }}
            />
          </div>
        </motion.div>

        {/* Service Usage Pie Chart */}
        <motion.div
          className="bg-white p-6 rounded-lg shadow-md"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Uso de Servicios</h3>
          </div>
          <div className="h-64 flex items-center justify-center">
            <Doughnut
              data={analyticsData.chartData.serviceUsage}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                  legend: {
                    position: 'bottom',
                  },
                },
              }}
            />
          </div>
        </motion.div>

        {/* Revenue by Service */}
        <motion.div
          className="bg-white p-6 rounded-lg shadow-md lg:col-span-2"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Ingresos por Área Legal</h3>
          </div>
          <div className="h-64">
            <Bar
              data={analyticsData.chartData.revenueByService}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                  legend: {
                    display: false,
                  },
                },
                scales: {
                  y: {
                    beginAtZero: true,
                    ticks: {
                      callback: function(value) {
                        return '$' + value.toLocaleString();
                      }
                    }
                  },
                },
              }}
            />
          </div>
        </motion.div>
      </div>

      {/* Additional Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Top Pages */}
        <motion.div
          className="bg-white p-6 rounded-lg shadow-md"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Páginas Más Visitadas</h3>
          <div className="space-y-3">
            {analyticsData.topPages.map((page, index) => (
              <div key={page.page} className="flex items-center justify-between">
                <div className="flex items-center">
                  <span className="text-sm font-medium text-gray-500 w-6">
                    {index + 1}.
                  </span>
                  <span className="text-sm text-gray-900 ml-2">{page.page}</span>
                </div>
                <div className="text-right">
                  <div className="text-sm font-medium text-gray-900">
                    {page.views.toLocaleString()}
                  </div>
                  <div className="text-xs text-gray-500">
                    {page.bounce} bounce
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* User Demographics */}
        <motion.div
          className="bg-white p-6 rounded-lg shadow-md"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Demografía por Edad</h3>
          <div className="space-y-3">
            {Object.entries(analyticsData.userDemographics.age).map(([age, percentage]) => (
              <div key={age} className="flex items-center justify-between">
                <span className="text-sm text-gray-900">{age} años</span>
                <div className="flex items-center">
                  <div className="w-16 bg-gray-200 rounded-full h-2 mr-3">
                    <div
                      className="bg-blue-600 h-2 rounded-full"
                      style={{ width: `${percentage}%` }}
                    ></div>
                  </div>
                  <span className="text-sm font-medium text-gray-900 w-8">
                    {percentage}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Geographic Distribution */}
        <motion.div
          className="bg-white p-6 rounded-lg shadow-md"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Distribución Geográfica</h3>
          <div className="space-y-3">
            {Object.entries(analyticsData.userDemographics.location).map(([city, percentage]) => (
              <div key={city} className="flex items-center justify-between">
                <span className="text-sm text-gray-900">{city}</span>
                <div className="flex items-center">
                  <div className="w-16 bg-gray-200 rounded-full h-2 mr-3">
                    <div
                      className="bg-green-600 h-2 rounded-full"
                      style={{ width: `${percentage}%` }}
                    ></div>
                  </div>
                  <span className="text-sm font-medium text-gray-900 w-8">
                    {percentage}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Quick Actions */}
      <motion.div
        className="mt-8 bg-white p-6 rounded-lg shadow-md"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.6 }}
      >
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Acciones Rápidas</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <button className="flex items-center p-3 bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 transition-colors">
            <FaUsers className="mr-2" />
            Gestionar Usuarios
          </button>
          <button className="flex items-center p-3 bg-green-50 text-green-700 rounded-lg hover:bg-green-100 transition-colors">
            <FaChartLine className="mr-2" />
            Ver Reportes
          </button>
          <button className="flex items-center p-3 bg-purple-50 text-purple-700 rounded-lg hover:bg-purple-100 transition-colors">
            <FaCalendarAlt className="mr-2" />
            Programar Análisis
          </button>
          <button className="flex items-center p-3 bg-orange-50 text-orange-700 rounded-lg hover:bg-orange-100 transition-colors">
            <FaDownload className="mr-2" />
            Exportar Datos
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default AnalyticsDashboard;
