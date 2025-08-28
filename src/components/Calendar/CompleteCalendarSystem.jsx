import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaCalendarAlt, FaCalendarPlus, FaClock, FaUser, FaPhone, FaVideo,
  FaMapMarkerAlt, FaEdit, FaTrash, FaCheck, FaTimes, FaSearch,
  FaChevronLeft, FaChevronRight, FaBell
} from 'react-icons/fa';
import { toast } from 'react-hot-toast';
import { useAuth } from '../../context/AuthContext';
import HelmetWrapper from '../Common/HelmetWrapper';

const CompleteCalendarSystem = () => {
  const { user } = useAuth();
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(null);
  const [appointments, setAppointments] = useState([]);
  const [showAppointmentModal, setShowAppointmentModal] = useState(false);
  const [editingAppointment, setEditingAppointment] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  const timeSlots = [
    '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
    '14:00', '14:30', '15:00', '15:30', '16:00', '16:30', '17:00'
  ];

  useEffect(() => {
    loadAppointments();
  }, []);

  const loadAppointments = async () => {
    try {
      // Cargar citas desde localStorage o API
      const savedAppointments = localStorage.getItem('appointments');
      if (savedAppointments) {
        setAppointments(JSON.parse(savedAppointments));
        return;
      }

      const mockAppointments = [
        {
          id: 1,
          title: 'Consulta Legal - María García',
          client: { name: 'María García', email: 'maria@email.com', phone: '+593987654321' },
          date: new Date().toISOString().split('T')[0],
          time: '09:00',
          duration: 60,
          type: 'consultation',
          mode: 'presencial',
          status: 'confirmed',
          description: 'Consulta sobre derecho laboral',
          location: 'Oficina Principal'
        },
        {
          date: '2024-03-18',
          time: '15:30',
          duration: 30,
          type: 'consultation',
          mode: 'virtual',
          status: 'pending',
          description: 'Revisión de contratos',
          meetingLink: 'https://meet.zoom.com/123456'
        }
      ];
      setAppointments(mockAppointments);
    } catch (error) {
      console.error('Error loading appointments:', error);
      toast.error('Error al cargar las citas');
    }
  };

  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days = [];
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(new Date(year, month, day));
    }
    return days;
  };

  const getAppointmentsForDate = (date) => {
    if (!date) return [];
    const dateString = date.toISOString().split('T')[0];
    return appointments.filter(apt => apt.date === dateString);
  };

  const AppointmentModal = ({ appointment, onClose, onSave }) => {
    const [formData, setFormData] = useState({
      clientName: '', clientEmail: '', clientPhone: '',
      date: '', time: '09:00', duration: 60,
      type: 'consultation', mode: 'presencial',
      description: '', location: 'Oficina Principal',
      meetingLink: '', reminders: true,
      ...appointment
    });

    const handleSubmit = (e) => {
      e.preventDefault();
      const newAppointment = {
        id: appointment?.id || Date.now(),
        title: `${formData.type === 'consultation' ? 'Consulta' : 'Seguimiento'} - ${formData.clientName}`,
        client: {
          name: formData.clientName,
          email: formData.clientEmail,
          phone: formData.clientPhone
        },
        date: formData.date,
        time: formData.time,
        duration: parseInt(formData.duration),
        type: formData.type,
        mode: formData.mode,
        status: appointment?.status || 'pending',
        description: formData.description,
        location: formData.mode === 'presencial' ? formData.location : undefined,
        meetingLink: formData.mode === 'virtual' ? formData.meetingLink : undefined
      };

      onSave(newAppointment);
      onClose();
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
          initial={{ scale: 0.9 }}
          animate={{ scale: 1 }}
          exit={{ scale: 0.9 }}
          className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
          onClick={e => e.stopPropagation()}
        >
          <div className="flex items-center justify-between p-6 border-b">
            <h2 className="text-xl font-semibold">
              {appointment ? 'Editar Cita' : 'Nueva Cita'}
            </h2>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
              <FaTimes />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="p-6 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <FaUser className="inline mr-2" />
                  Nombre del Cliente
                </label>
                <input
                  type="text"
                  value={formData.clientName}
                  onChange={(e) => setFormData({...formData, clientName: e.target.value})}
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                <input
                  type="email"
                  value={formData.clientEmail}
                  onChange={(e) => setFormData({...formData, clientEmail: e.target.value})}
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <FaCalendarAlt className="inline mr-2" />
                  Fecha
                </label>
                <input
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData({...formData, date: e.target.value})}
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
                  required
                  min={new Date().toISOString().split('T')[0]}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <FaClock className="inline mr-2" />
                  Hora
                </label>
                <select
                  value={formData.time}
                  onChange={(e) => setFormData({...formData, time: e.target.value})}
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
                  required
                >
                  {timeSlots.map(slot => (
                    <option key={slot} value={slot}>{slot}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Duración</label>
                <select
                  value={formData.duration}
                  onChange={(e) => setFormData({...formData, duration: e.target.value})}
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
                >
                  <option value={30}>30 min</option>
                  <option value={60}>60 min</option>
                  <option value={90}>90 min</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Modalidad</label>
              <div className="flex space-x-4">
                <button
                  type="button"
                  onClick={() => setFormData({...formData, mode: 'presencial'})}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg border ${
                    formData.mode === 'presencial' ? 'border-blue-500 bg-blue-50 text-blue-700' : 'border-gray-300'
                  }`}
                >
                  <FaMapMarkerAlt />
                  Presencial
                </button>
                <button
                  type="button"
                  onClick={() => setFormData({...formData, mode: 'virtual'})}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg border ${
                    formData.mode === 'virtual' ? 'border-blue-500 bg-blue-50 text-blue-700' : 'border-gray-300'
                  }`}
                >
                  <FaVideo />
                  Virtual
                </button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Descripción</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 h-24 resize-none"
                placeholder="Detalles sobre la cita..."
              />
            </div>

            <div className="flex justify-end space-x-3">
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                {appointment ? 'Actualizar' : 'Crear'} Cita
              </button>
            </div>
          </form>
        </motion.div>
      </motion.div>
    );
  };

  const CalendarGrid = () => {
    const days = getDaysInMonth(currentDate);
    const dayNames = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];

    return (
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="grid grid-cols-7 gap-0">
          {dayNames.map(day => (
            <div key={day} className="p-3 bg-gray-50 text-center font-medium text-gray-700 border-b">
              {day}
            </div>
          ))}
        </div>
        
        <div className="grid grid-cols-7 gap-0">
          {days.map((day, index) => {
            const dayAppointments = day ? getAppointmentsForDate(day) : [];
            const isToday = day && day.toDateString() === new Date().toDateString();
            
            return (
              <div
                key={index}
                onClick={() => day && setSelectedDate(day)}
                className={`min-h-[100px] p-2 border-b border-r cursor-pointer hover:bg-blue-50 transition-colors ${
                  !day ? 'bg-gray-50' : ''
                } ${isToday ? 'bg-blue-100' : ''}`}
              >
                {day && (
                  <>
                    <div className={`text-sm font-medium mb-1 ${isToday ? 'text-blue-600' : 'text-gray-700'}`}>
                      {day.getDate()}
                    </div>
                    <div className="space-y-1">
                      {dayAppointments.slice(0, 2).map(apt => (
                        <div
                          key={apt.id}
                          className={`text-xs p-1 rounded truncate ${
                            apt.status === 'confirmed' ? 'bg-green-100 text-green-800' :
                            apt.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                            'bg-red-100 text-red-800'
                          }`}
                        >
                          {apt.time} - {apt.client.name}
                        </div>
                      ))}
                      {dayAppointments.length > 2 && (
                        <div className="text-xs text-gray-500">
                          +{dayAppointments.length - 2} más
                        </div>
                      )}
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const saveAppointment = (appointmentData) => {
    if (editingAppointment) {
      setAppointments(prev => prev.map(apt => 
        apt.id === appointmentData.id ? appointmentData : apt
      ));
      toast.success('Cita actualizada correctamente');
    } else {
      setAppointments(prev => [...prev, appointmentData]);
      toast.success('Cita creada correctamente');
    }
    setEditingAppointment(null);
  };

  const deleteAppointment = (id) => {
    if (window.confirm('¿Eliminar esta cita?')) {
      setAppointments(prev => prev.filter(apt => apt.id !== id));
      toast.success('Cita eliminada');
    }
  };

  const updateAppointmentStatus = (id, status) => {
    setAppointments(prev => prev.map(apt =>
      apt.id === id ? { ...apt, status } : apt
    ));
    toast.success(`Cita ${status === 'confirmed' ? 'confirmada' : 'cancelada'}`);
  };

  const filteredAppointments = appointments.filter(apt => {
    const matchesSearch = searchTerm === '' || 
      apt.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      apt.client.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' || apt.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  return (
    <>
      <HelmetWrapper
        title="Calendario - Sistema de Citas y Agendamiento"
        description="Gestiona tus citas y consultaciones legales de forma profesional"
      />

      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-800">Calendario</h1>
              <p className="text-gray-600">Gestión de citas y consultas</p>
            </div>

            <button
              onClick={() => {
                setEditingAppointment(null);
                setShowAppointmentModal(true);
              }}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg flex items-center gap-2"
            >
              <FaCalendarPlus />
              Nueva Cita
            </button>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
            <div className="xl:col-span-3">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-4">
                  <button
                    onClick={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1))}
                    className="p-2 hover:bg-gray-200 rounded-lg"
                  >
                    <FaChevronLeft />
                  </button>
                  
                  <h2 className="text-xl font-semibold text-gray-800">
                    {currentDate.toLocaleDateString('es-ES', { month: 'long', year: 'numeric' })}
                  </h2>
                  
                  <button
                    onClick={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1))}
                    className="p-2 hover:bg-gray-200 rounded-lg"
                  >
                    <FaChevronRight />
                  </button>
                </div>

                <button
                  onClick={() => setCurrentDate(new Date())}
                  className="px-4 py-2 text-blue-600 hover:bg-blue-50 rounded-lg"
                >
                  Hoy
                </button>
              </div>

              <CalendarGrid />
            </div>

            <div className="xl:col-span-1 space-y-6">
              <div className="bg-white rounded-lg shadow-md p-4">
                <h3 className="font-semibold text-gray-800 mb-4">Buscar</h3>
                
                <div className="space-y-4">
                  <div className="relative">
                    <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Buscar citas..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <select
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value)}
                    className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="all">Todas</option>
                    <option value="pending">Pendientes</option>
                    <option value="confirmed">Confirmadas</option>
                    <option value="cancelled">Canceladas</option>
                  </select>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-md p-4">
                <h3 className="font-semibold text-gray-800 mb-4">Próximas Citas</h3>
                
                <div className="space-y-3 max-h-96 overflow-y-auto">
                  {filteredAppointments.slice(0, 8).map(apt => (
                    <div key={apt.id} className="border rounded-lg p-3">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h4 className="font-medium text-sm text-gray-800">{apt.client.name}</h4>
                          <p className="text-xs text-gray-600">{apt.date} - {apt.time}</p>
                        </div>
                        
                        <span className={`px-2 py-1 text-xs rounded-full ${
                          apt.status === 'confirmed' ? 'bg-green-100 text-green-800' :
                          apt.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-red-100 text-red-800'
                        }`}>
                          {apt.status === 'confirmed' ? 'Confirmada' :
                           apt.status === 'pending' ? 'Pendiente' : 'Cancelada'}
                        </span>
                      </div>

                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => {
                            setEditingAppointment(apt);
                            setShowAppointmentModal(true);
                          }}
                          className="text-blue-600 hover:text-blue-800 text-xs"
                        >
                          <FaEdit className="inline mr-1" />
                          Editar
                        </button>
                        
                        {apt.status === 'pending' && (
                          <button
                            onClick={() => updateAppointmentStatus(apt.id, 'confirmed')}
                            className="text-green-600 hover:text-green-800 text-xs"
                          >
                            <FaCheck className="inline mr-1" />
                            Confirmar
                          </button>
                        )}
                        
                        <button
                          onClick={() => deleteAppointment(apt.id)}
                          className="text-red-600 hover:text-red-800 text-xs"
                        >
                          <FaTrash />
                        </button>
                      </div>
                    </div>
                  ))}
                  
                  {filteredAppointments.length === 0 && (
                    <p className="text-center text-gray-500 text-sm py-4">
                      No hay citas programadas
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        <AnimatePresence>
          {showAppointmentModal && (
            <AppointmentModal
              appointment={editingAppointment}
              onClose={() => {
                setShowAppointmentModal(false);
                setEditingAppointment(null);
              }}
              onSave={saveAppointment}
            />
          )}
        </AnimatePresence>
      </div>
    </>
  );
};

export default CompleteCalendarSystem;
