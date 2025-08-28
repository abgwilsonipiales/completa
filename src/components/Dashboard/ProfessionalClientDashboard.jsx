import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  FaHome, FaUser, FaCalendarAlt, FaFileAlt, FaComments, FaBook,
  FaCoins, FaCreditCard, FaBell, FaChartLine, FaStar, FaDownload,
  FaClock, FaCheckCircle, FaShoppingCart, FaGraduationCap, FaPhone,
  FaVideo, FaMapMarkerAlt, FaCalendarCheck, FaAward
} from 'react-icons/fa';
import { useAuth } from '../../context/AuthContext';
import HelmetWrapper from '../Common/HelmetWrapper';
import { toast } from 'react-hot-toast';

const ProfessionalClientDashboard = () => {
  const { user } = useAuth();
  const [activeSection, setActiveSection] = useState('dashboard');
  
  const [dashboardData, setDashboardData] = useState({
    user: {
      name: 'Juan Pérez',
      email: 'juan@email.com',
      memberSince: '2024-01-15'
    },
    stats: {
      activeConsultations: 2,
      tokensAvailable: 150,
      coursesEnrolled: 3,
      totalSpent: 2500
    },
    recentActivities: [
      { type: 'appointment', message: 'Cita programada para mañana', date: '2024-02-24' },
      { type: 'course', message: 'Completó módulo de Derecho Penal', date: '2024-02-23' },
      { type: 'consultation', message: 'Nueva consulta respondida', date: '2024-02-22' }
    ]
  });

  const [consultations, setConsultations] = useState([
    {
      id: 1,
      type: 'Derecho Penal',
      title: 'Consulta sobre proceso penal',
      status: 'in_progress',
      date: '2024-02-20',
      lawyer: 'Abg. Wilson Ipiales',
      messages: 3
    },
    {
      id: 2,
      type: 'Derecho Civil',
      title: 'Revisión de contrato',
      status: 'completed',
      date: '2024-02-18',
      lawyer: 'Abg. Wilson Ipiales',
      messages: 5
    }
  ]);

  const [appointments, setAppointments] = useState([
    {
      id: 1,
      date: '2024-02-25',
      time: '10:00',
      type: 'Consulta Presencial',
      lawyer: 'Abg. Wilson Ipiales',
      status: 'confirmed',
      location: 'Oficina Principal'
    }
  ]);

  const [courses, setCourses] = useState([
    {
      id: 1,
      title: 'Fundamentos del Derecho Penal',
      progress: 75,
      totalLessons: 12,
      completedLessons: 9,
      certificate: false,
      instructor: 'Abg. Wilson Ipiales'
    }
  ]);

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: <FaHome /> },
    { id: 'consultations', label: 'Consultas', icon: <FaComments /> },
    { id: 'appointments', label: 'Citas', icon: <FaCalendarAlt /> },
    { id: 'courses', label: 'Cursos', icon: <FaBook /> },
    { id: 'payments', label: 'Pagos', icon: <FaCreditCard /> }
  ];

  const DashboardOverview = () => (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-6 text-white">
        <h2 className="text-2xl font-bold mb-2">¡Bienvenido, {dashboardData.user.name}!</h2>
        <p className="text-blue-100">Panel de control de su cuenta legal</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Consultas Activas</p>
              <p className="text-2xl font-bold text-blue-600">{dashboardData.stats.activeConsultations}</p>
            </div>
            <FaComments className="text-3xl text-blue-500" />
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Tokens</p>
              <p className="text-2xl font-bold text-yellow-600">{dashboardData.stats.tokensAvailable}</p>
            </div>
            <FaCoins className="text-3xl text-yellow-500" />
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Cursos</p>
              <p className="text-2xl font-bold text-green-600">{dashboardData.stats.coursesEnrolled}</p>
            </div>
            <FaGraduationCap className="text-3xl text-green-500" />
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Total</p>
              <p className="text-2xl font-bold text-purple-600">${dashboardData.stats.totalSpent}</p>
            </div>
            <FaCreditCard className="text-3xl text-purple-500" />
          </div>
        </div>
      </div>

      {/* Recent Activities */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <h3 className="text-xl font-semibold text-gray-800 mb-4">Actividad Reciente</h3>
        <div className="space-y-4">
          {dashboardData.recentActivities.map((activity, index) => (
            <div key={index} className="flex items-center space-x-4 p-3 bg-gray-50 rounded-lg">
              <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                <FaComments className="text-blue-600" />
              </div>
              <div className="flex-1">
                <p className="text-gray-800 font-medium">{activity.message}</p>
                <p className="text-gray-500 text-sm">{new Date(activity.date).toLocaleDateString()}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <h3 className="text-xl font-semibold text-gray-800 mb-4">Acciones Rápidas</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <button className="flex flex-col items-center p-4 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors">
            <FaComments className="text-2xl text-blue-600 mb-2" />
            <span className="text-sm font-medium">Nueva Consulta</span>
          </button>
          <button className="flex flex-col items-center p-4 bg-green-50 rounded-lg hover:bg-green-100 transition-colors">
            <FaCalendarAlt className="text-2xl text-green-600 mb-2" />
            <span className="text-sm font-medium">Agendar Cita</span>
          </button>
          <button className="flex flex-col items-center p-4 bg-purple-50 rounded-lg hover:bg-purple-100 transition-colors">
            <FaBook className="text-2xl text-purple-600 mb-2" />
            <span className="text-sm font-medium">Ver Cursos</span>
          </button>
          <button className="flex flex-col items-center p-4 bg-yellow-50 rounded-lg hover:bg-yellow-100 transition-colors">
            <FaFileAlt className="text-2xl text-yellow-600 mb-2" />
            <span className="text-sm font-medium">Documentos</span>
          </button>
        </div>
      </div>
    </div>
  );

  const MyConsultations = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">Mis Consultas</h2>
        <button className="btn-primary flex items-center gap-2">
          <FaComments /> Nueva Consulta
        </button>
      </div>

      <div className="grid gap-6">
        {consultations.map((consultation) => (
          <div key={consultation.id} className="bg-white rounded-xl shadow-md p-6">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-xl font-semibold text-gray-800">{consultation.title}</h3>
                <p className="text-gray-600">{consultation.type}</p>
              </div>
              <div className={`px-3 py-1 rounded-full text-sm font-medium ${
                consultation.status === 'in_progress' ? 'bg-yellow-100 text-yellow-800' :
                'bg-green-100 text-green-800'
              }`}>
                {consultation.status === 'in_progress' ? 'En Proceso' : 'Completada'}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <div className="flex items-center text-gray-600">
                <FaUser className="mr-2" />
                <span>{consultation.lawyer}</span>
              </div>
              <div className="flex items-center text-gray-600">
                <FaCalendarAlt className="mr-2" />
                <span>{new Date(consultation.date).toLocaleDateString()}</span>
              </div>
              <div className="flex items-center text-gray-600">
                <FaComments className="mr-2" />
                <span>{consultation.messages} mensajes</span>
              </div>
            </div>

            <div className="flex justify-end space-x-2">
              <button className="btn-sm btn-primary">Ver Detalles</button>
              <button className="btn-sm btn-secondary">Enviar Mensaje</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderContent = () => {
    switch (activeSection) {
      case 'dashboard':
        return <DashboardOverview />;
      case 'consultations':
        return <MyConsultations />;
      case 'appointments':
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-800">Mis Citas</h2>
            <div className="bg-white rounded-xl shadow-md p-6">
              <p className="text-gray-600">Sistema de citas en desarrollo...</p>
            </div>
          </div>
        );
      case 'courses':
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-800">Mis Cursos</h2>
            <div className="bg-white rounded-xl shadow-md p-6">
              <p className="text-gray-600">Sistema de cursos en desarrollo...</p>
            </div>
          </div>
        );
      case 'payments':
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-800">Historial de Pagos</h2>
            <div className="bg-white rounded-xl shadow-md p-6">
              <p className="text-gray-600">Historial de pagos en desarrollo...</p>
            </div>
          </div>
        );
      default:
        return <DashboardOverview />;
    }
  };

  return (
    <>
      <HelmetWrapper
        title="Dashboard Cliente - Plataforma Legal Wilson Ipiales"
        description="Panel de control completo para gestionar sus servicios legales"
      />

      <div className="min-h-screen bg-gray-50 flex">
        {/* Sidebar */}
        <div className="w-64 bg-white shadow-lg">
          <div className="p-6">
            <h1 className="text-xl font-bold text-gray-800">Dashboard Cliente</h1>
            <p className="text-sm text-gray-600">Panel de Control</p>
          </div>

          <nav className="mt-6">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveSection(item.id)}
                className={`w-full flex items-center px-6 py-3 text-left hover:bg-blue-50 transition-colors ${
                  activeSection === item.id ? 'bg-blue-50 border-r-2 border-blue-500 text-blue-600' : 'text-gray-700'
                }`}
              >
                <span className="mr-3 text-lg">{item.icon}</span>
                {item.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-8">
          <motion.div
            key={activeSection}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            {renderContent()}
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default ProfessionalClientDashboard;
