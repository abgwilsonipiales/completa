import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { FaCalendarAlt, FaClock, FaUser, FaPhone, FaEnvelope, FaMapMarkerAlt, FaCheck, FaTimes } from 'react-icons/fa';
import { toast } from 'react-hot-toast';

const CalendarPage = () => {
  const { user } = useAuth();
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedTime, setSelectedTime] = useState('');
  const [appointmentType, setAppointmentType] = useState('');
  const [formData, setFormData] = useState({
    name: user?.nombre || '',
    email: user?.email || '',
    phone: '',
    description: '',
    preferredLocation: 'office'
  });
  const [availableSlots, setAvailableSlots] = useState([]);
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [isSubmitting, setIsSubmitting] = useState(false);

  const appointmentTypes = [
    { value: 'consulta-inicial', label: 'Consulta Inicial', duration: '60 min', price: 'Gratuita' },
    { value: 'asesoria-legal', label: 'Asesoría Legal', duration: '45 min', price: '$150.000' },
    { value: 'revision-documentos', label: 'Revisión de Documentos', duration: '30 min', price: '$100.000' },
    { value: 'seguimiento-caso', label: 'Seguimiento de Caso', duration: '30 min', price: '$80.000' },
    { value: 'firma-contratos', label: 'Firma de Contratos', duration: '45 min', price: '$120.000' }
  ];

  const timeSlots = [
    '08:00', '08:30', '09:00', '09:30', '10:00', '10:30',
    '11:00', '11:30', '14:00', '14:30', '15:00', '15:30',
    '16:00', '16:30', '17:00', '17:30'
  ];

  // Generate calendar days
  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days = [];
    
    // Add empty cells for days before month starts
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }
    
    // Add days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(new Date(year, month, day));
    }
    
    return days;
  };

  // Check if date is available (not weekends, not past dates)
  const isDateAvailable = (date) => {
    if (!date) return false;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const dayOfWeek = date.getDay();
    return date >= today && dayOfWeek !== 0 && dayOfWeek !== 6; // Not Sunday or Saturday
  };

  // Generate available time slots based on selected date
  useEffect(() => {
    if (selectedDate && isDateAvailable(selectedDate)) {
      // Simulate fetching available slots from API
      const mockAvailableSlots = timeSlots.filter(() => Math.random() > 0.3);
      setAvailableSlots(mockAvailableSlots);
    } else {
      setAvailableSlots([]);
    }
  }, [selectedDate]);

  const handleDateSelect = (date) => {
    if (isDateAvailable(date)) {
      setSelectedDate(date);
      setSelectedTime('');
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!selectedDate || !selectedTime || !appointmentType) {
      toast.error('Por favor complete todos los campos requeridos');
      return;
    }

    setIsSubmitting(true);

    try {
      const appointmentData = {
        ...formData,
        date: selectedDate.toISOString(),
        time: selectedTime,
        type: appointmentType,
        userId: user?.id || null,
        status: 'pending',
        createdAt: new Date().toISOString()
      };

      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      toast.success('¡Cita agendada exitosamente! Recibirá una confirmación por email.');
      
      // Reset form
      setSelectedTime('');
      setAppointmentType('');
      setFormData({
        name: user?.nombre || '',
        email: user?.email || '',
        phone: '',
        description: '',
        preferredLocation: 'office'
      });
      
    } catch (error) {
      console.error('Error booking appointment:', error);
      toast.error('Error al agendar la cita. Por favor intente nuevamente.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const monthNames = [
    'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
    'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
  ];

  const dayNames = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="text-center mb-12"
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Agendar Cita
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Programe su cita con nuestros abogados especialistas. Seleccione la fecha, hora y tipo de consulta que mejor se adapte a sus necesidades.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Calendar Section */}
          <motion.div
            className="bg-white rounded-xl shadow-lg p-6"
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-gray-900 flex items-center">
                <FaCalendarAlt className="mr-2 text-blue-600" />
                Seleccionar Fecha
              </h3>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1))}
                  className="p-2 hover:bg-gray-100 rounded-full"
                >
                  ←
                </button>
                <span className="text-lg font-medium min-w-[180px] text-center">
                  {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
                </span>
                <button
                  onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1))}
                  className="p-2 hover:bg-gray-100 rounded-full"
                >
                  →
                </button>
              </div>
            </div>

            {/* Calendar Grid */}
            <div className="grid grid-cols-7 gap-1 mb-4">
              {dayNames.map(day => (
                <div key={day} className="p-3 text-center font-medium text-gray-500 text-sm">
                  {day}
                </div>
              ))}
            </div>

            <div className="grid grid-cols-7 gap-1">
              {getDaysInMonth(currentMonth).map((date, index) => {
                const isAvailable = isDateAvailable(date);
                const isSelected = date && selectedDate && 
                  date.toDateString() === selectedDate.toDateString();
                
                return (
                  <button
                    key={index}
                    onClick={() => date && handleDateSelect(date)}
                    disabled={!isAvailable}
                    className={`
                      p-3 text-sm rounded-lg transition-all duration-200
                      ${!date ? '' : 
                        isSelected ? 'bg-blue-600 text-white' :
                        isAvailable ? 'hover:bg-blue-50 text-gray-900' :
                        'text-gray-400 cursor-not-allowed'
                      }
                    `}
                  >
                    {date ? date.getDate() : ''}
                  </button>
                );
              })}
            </div>

            {/* Legend */}
            <div className="mt-6 flex items-center justify-center space-x-6 text-sm">
              <div className="flex items-center">
                <div className="w-3 h-3 bg-blue-600 rounded mr-2"></div>
                <span>Seleccionado</span>
              </div>
              <div className="flex items-center">
                <div className="w-3 h-3 bg-gray-200 rounded mr-2"></div>
                <span>Disponible</span>
              </div>
              <div className="flex items-center">
                <div className="w-3 h-3 bg-gray-400 rounded mr-2"></div>
                <span>No disponible</span>
              </div>
            </div>
          </motion.div>

          {/* Appointment Form */}
          <motion.div
            className="bg-white rounded-xl shadow-lg p-6"
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h3 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
              <FaClock className="mr-2 text-blue-600" />
              Detalles de la Cita
            </h3>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Appointment Type */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Tipo de Cita *
                </label>
                <div className="space-y-2">
                  {appointmentTypes.map((type) => (
                    <label key={type.value} className="cursor-pointer">
                      <input
                        type="radio"
                        name="appointmentType"
                        value={type.value}
                        checked={appointmentType === type.value}
                        onChange={(e) => setAppointmentType(e.target.value)}
                        className="sr-only"
                      />
                      <div className={`p-3 border-2 rounded-lg transition-all duration-200 ${
                        appointmentType === type.value
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}>
                        <div className="flex justify-between items-center">
                          <div>
                            <span className="font-medium text-gray-900">{type.label}</span>
                            <p className="text-sm text-gray-600">{type.duration}</p>
                          </div>
                          <span className="text-sm font-medium text-blue-600">{type.price}</span>
                        </div>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              {/* Time Selection */}
              {selectedDate && availableSlots.length > 0 && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    Hora Disponible *
                  </label>
                  <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                    {availableSlots.map((time) => (
                      <button
                        key={time}
                        type="button"
                        onClick={() => setSelectedTime(time)}
                        className={`p-2 text-sm rounded-lg border transition-all duration-200 ${
                          selectedTime === time
                            ? 'border-blue-500 bg-blue-600 text-white'
                            : 'border-gray-200 hover:border-blue-300 hover:bg-blue-50'
                        }`}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Contact Information */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nombre Completo *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Su nombre completo"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Teléfono *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="+57 300 123 4567"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Correo Electrónico *
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="ejemplo@correo.com"
                />
              </div>

              {/* Location Preference */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Ubicación Preferida
                </label>
                <div className="space-y-2">
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="preferredLocation"
                      value="office"
                      checked={formData.preferredLocation === 'office'}
                      onChange={handleInputChange}
                      className="mr-2 text-blue-600"
                    />
                    <FaMapMarkerAlt className="mr-2 text-gray-500" />
                    Oficina (Calle 123 #45-67, Bogotá)
                  </label>
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="preferredLocation"
                      value="virtual"
                      checked={formData.preferredLocation === 'virtual'}
                      onChange={handleInputChange}
                      className="mr-2 text-blue-600"
                    />
                    <FaPhone className="mr-2 text-gray-500" />
                    Video llamada
                  </label>
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Descripción del caso (Opcional)
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-vertical"
                  placeholder="Breve descripción de su situación legal..."
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting || !selectedDate || !selectedTime || !appointmentType}
                className={`w-full py-3 px-4 rounded-lg font-medium transition-all duration-300 ${
                  isSubmitting || !selectedDate || !selectedTime || !appointmentType
                    ? 'bg-gray-400 cursor-not-allowed'
                    : 'bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white shadow-lg hover:shadow-xl transform hover:scale-105'
                }`}
              >
                {isSubmitting ? (
                  <span className="flex items-center justify-center">
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Agendando...
                  </span>
                ) : (
                  'Agendar Cita'
                )}
              </button>
            </form>
          </motion.div>
        </div>

        {/* Additional Information */}
        <motion.div
          className="mt-12 bg-blue-50 p-6 rounded-lg"
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-3">
            Información Importante
          </h3>
          <div className="space-y-2 text-gray-700">
            <p className="flex items-start">
              <FaCheck className="text-green-500 mr-2 mt-1 flex-shrink-0" />
              Las citas se confirman dentro de las 2 horas siguientes al agendamiento.
            </p>
            <p className="flex items-start">
              <FaCheck className="text-green-500 mr-2 mt-1 flex-shrink-0" />
              Recibirá un recordatorio 24 horas antes de su cita por email y SMS.
            </p>
            <p className="flex items-start">
              <FaCheck className="text-green-500 mr-2 mt-1 flex-shrink-0" />
              Las consultas iniciales son completamente gratuitas y sin compromiso.
            </p>
            <p className="flex items-start">
              <FaTimes className="text-red-500 mr-2 mt-1 flex-shrink-0" />
              Las cancelaciones deben realizarse con al menos 4 horas de anticipación.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default CalendarPage;
