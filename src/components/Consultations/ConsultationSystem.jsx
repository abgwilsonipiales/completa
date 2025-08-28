import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaVideo, FaMapMarkerAlt, FaClock, FaDollarSign, FaUser, FaPhone, FaEnvelope,
  FaFileAlt, FaCalendarAlt, FaCheck, FaSpinner, FaShieldAlt,
  FaGavel, FaBalanceScale, FaCar, FaBriefcase, FaHome, FaHeart, FaUserTie
} from 'react-icons/fa';
import { toast } from 'react-hot-toast';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import HelmetWrapper from '../Common/HelmetWrapper';

const ConsultationSystem = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [selectedService, setSelectedService] = useState(null);
  const [consultationType, setConsultationType] = useState('virtual');
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', description: '', urgency: 'normal'
  });
  const [isProcessing, setIsProcessing] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [consultationDetails, setConsultationDetails] = useState(null);

  const legalServices = [
    {
      id: 'penal', title: 'Derecho Penal', icon: FaGavel,
      description: 'Defensa penal, procesos judiciales, delitos y faltas',
      basePrice: 150, virtualPrice: 120, duration: 60, color: 'red',
      specializations: ['Delitos contra la vida', 'Delitos patrimoniales', 'Defensa en audiencias'],
      urgentMultiplier: 1.5
    },
    {
      id: 'civil', title: 'Derecho Civil', icon: FaBalanceScale,
      description: 'Contratos, sucesiones, propiedad y obligaciones civiles',
      basePrice: 120, virtualPrice: 100, duration: 45, color: 'blue',
      specializations: ['Contratos y obligaciones', 'Derecho sucesorio', 'Propiedad inmobiliaria'],
      urgentMultiplier: 1.3
    },
    {
      id: 'transito', title: 'Derecho de Tránsito', icon: FaCar,
      description: 'Accidentes, multas, licencias y seguros vehiculares',
      basePrice: 100, virtualPrice: 80, duration: 30, color: 'orange',
      specializations: ['Accidentes de tránsito', 'Multas y contravenciones', 'Seguros vehiculares'],
      urgentMultiplier: 1.4
    },
    {
      id: 'laboral', title: 'Derecho Laboral', icon: FaBriefcase,
      description: 'Contratos laborales, despidos, indemnizaciones',
      basePrice: 130, virtualPrice: 110, duration: 50, color: 'green',
      specializations: ['Contratos de trabajo', 'Despidos y terminación', 'Indemnizaciones'],
      urgentMultiplier: 1.3
    },
    {
      id: 'inmobiliario', title: 'Derecho Inmobiliario', icon: FaHome,
      description: 'Compraventa, arrendamientos, hipotecas y propiedad',
      basePrice: 140, virtualPrice: 115, duration: 55, color: 'purple',
      specializations: ['Compraventa inmobiliaria', 'Contratos de arrendamiento', 'Desalojos'],
      urgentMultiplier: 1.2
    },
    {
      id: 'familiar', title: 'Derecho de Familia', icon: FaHeart,
      description: 'Divorcios, alimentos, tenencia y violencia familiar',
      basePrice: 125, virtualPrice: 105, duration: 60, color: 'pink',
      specializations: ['Divorcios y separaciones', 'Pensión alimenticia', 'Tenencia de menores'],
      urgentMultiplier: 1.4
    }
  ];

  const availableSlots = ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00', '17:00'];

  useEffect(() => {
    if (user) {
      setFormData(prev => ({
        ...prev,
        name: user.firstName + ' ' + user.lastName || '',
        email: user.email || '',
        phone: user.phone || ''
      }));
    }
  }, [user]);

  const calculatePrice = () => {
    if (!selectedService) return 0;
    const basePrice = consultationType === 'virtual' ? selectedService.virtualPrice : selectedService.basePrice;
    const urgencyMultiplier = formData.urgency === 'urgent' ? selectedService.urgentMultiplier : 1;
    return Math.round(basePrice * urgencyMultiplier);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!selectedService || !selectedDate || !selectedTime) {
      toast.error('Por favor completa todos los campos requeridos');
      return;
    }

    setIsProcessing(true);

    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      const consultation = {
        id: `CONS-${Date.now()}`,
        service: selectedService,
        type: consultationType,
        date: selectedDate,
        time: selectedTime,
        duration: selectedService.duration,
        price: calculatePrice(),
        client: formData,
        status: 'scheduled',
        meetingLink: consultationType === 'virtual' ? `https://meet.zoom.com/${Date.now()}` : null,
        address: consultationType === 'presencial' ? 'Av. Principal 123, Oficina 501' : null
      };

      setConsultationDetails(consultation);
      setShowConfirmation(true);
      toast.success('¡Consulta agendada exitosamente!');
    } catch (error) {
      toast.error('Error al agendar la consulta');
    } finally {
      setIsProcessing(false);
    }
  };

  const ServiceCard = ({ service, onSelect }) => {
    const Icon = service.icon;
    const colorClasses = {
      red: 'hover:border-red-500', blue: 'hover:border-blue-500', orange: 'hover:border-orange-500',
      green: 'hover:border-green-500', purple: 'hover:border-purple-500', pink: 'hover:border-pink-500'
    };

    return (
      <motion.div
        whileHover={{ y: -5 }}
        onClick={() => onSelect(service)}
        className={`p-6 rounded-xl border-2 cursor-pointer transition-all duration-300 bg-white hover:shadow-lg ${colorClasses[service.color]}`}
      >
        <div className="flex items-start space-x-4">
          <div className={`p-3 rounded-lg bg-${service.color}-100`}>
            <Icon className={`text-2xl text-${service.color}-600`} />
          </div>
          
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-800 mb-2">{service.title}</h3>
            <p className="text-gray-600 text-sm mb-4">{service.description}</p>
            
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="flex items-center space-x-2">
                <FaDollarSign className="text-green-500" />
                <span>Desde ${service.virtualPrice}</span>
              </div>
              <div className="flex items-center space-x-2">
                <FaClock className="text-blue-500" />
                <span>{service.duration} min</span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    );
  };

  const ConfirmationModal = () => (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
    >
      <motion.div
        initial={{ scale: 0.9 }}
        animate={{ scale: 1 }}
        className="bg-white rounded-xl max-w-2xl w-full p-8"
      >
        <div className="text-center mb-6">
          <div className="bg-green-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
            <FaCheck className="text-2xl text-green-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">¡Consulta Confirmada!</h2>
          <p className="text-gray-600">Tu consulta ha sido agendada exitosamente</p>
        </div>

        {consultationDetails && (
          <div className="bg-gray-50 rounded-lg p-6 mb-6">
            <h3 className="font-semibold text-gray-800 mb-4">Detalles de la Consulta</h3>
            
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-gray-600">Servicio:</span>
                <p className="font-medium">{consultationDetails.service.title}</p>
              </div>
              <div>
                <span className="text-gray-600">Modalidad:</span>
                <p className="font-medium">{consultationDetails.type === 'virtual' ? 'Virtual' : 'Presencial'}</p>
              </div>
              <div>
                <span className="text-gray-600">Fecha y Hora:</span>
                <p className="font-medium">{consultationDetails.date} - {consultationDetails.time}</p>
              </div>
              <div>
                <span className="text-gray-600">Precio:</span>
                <p className="font-medium text-green-600">${consultationDetails.price}</p>
              </div>
            </div>

            {consultationDetails.meetingLink && (
              <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                <span className="text-blue-700 text-sm font-medium">Enlace de Reunión:</span>
                <p className="text-blue-600 text-sm">{consultationDetails.meetingLink}</p>
              </div>
            )}
          </div>
        )}

        <div className="flex gap-3">
          <button
            onClick={() => navigate('/dashboard/consultas')}
            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-3 px-6 rounded-lg"
          >
            Ver Mis Consultas
          </button>
          <button
            onClick={() => setShowConfirmation(false)}
            className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 py-3 px-6 rounded-lg"
          >
            Cerrar
          </button>
        </div>
      </motion.div>
    </motion.div>
  );

  return (
    <>
      <HelmetWrapper
        title="Sistema de Consultas Legales - Profesional y Confiable"
        description="Agenda tu consulta legal online o presencial con especialistas certificados"
      />

      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-800 mb-4">Consultas Legales Especializadas</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Obtén asesoría legal profesional de forma rápida y confiable. Modalidad virtual o presencial.
            </p>
          </div>

          {!selectedService ? (
            <div>
              <h2 className="text-2xl font-semibold text-gray-800 mb-8 text-center">
                Selecciona el Área Legal de tu Consulta
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {legalServices.map(service => (
                  <ServiceCard key={service.id} service={service} onSelect={setSelectedService} />
                ))}
              </div>

              <div className="mt-12 bg-blue-50 rounded-xl p-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                  <div className="flex flex-col items-center">
                    <FaShieldAlt className="text-3xl text-blue-600 mb-3" />
                    <h3 className="font-semibold text-gray-800 mb-2">100% Confidencial</h3>
                    <p className="text-gray-600 text-sm">Consultas completamente confidenciales</p>
                  </div>
                  
                  <div className="flex flex-col items-center">
                    <FaUserTie className="text-3xl text-green-600 mb-3" />
                    <h3 className="font-semibold text-gray-800 mb-2">Especialistas Certificados</h3>
                    <p className="text-gray-600 text-sm">Abogados con amplia experiencia</p>
                  </div>
                  
                  <div className="flex flex-col items-center">
                    <FaClock className="text-3xl text-purple-600 mb-3" />
                    <h3 className="font-semibold text-gray-800 mb-2">Respuesta Inmediata</h3>
                    <p className="text-gray-600 text-sm">Agenda para las próximas 24 horas</p>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="max-w-4xl mx-auto">
              <button
                onClick={() => setSelectedService(null)}
                className="mb-6 flex items-center text-blue-600 hover:text-blue-800"
              >
                ← Volver a servicios
              </button>

              <div className="bg-white rounded-xl shadow-lg p-8">
                <div className="flex items-center space-x-4 mb-8">
                  <selectedService.icon className={`text-3xl text-${selectedService.color}-600`} />
                  <div>
                    <h2 className="text-2xl font-bold text-gray-800">{selectedService.title}</h2>
                    <p className="text-gray-600">{selectedService.description}</p>
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-8">
                  <div>
                    <label className="block text-lg font-medium text-gray-700 mb-4">Modalidad</label>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <button
                        type="button"
                        onClick={() => setConsultationType('virtual')}
                        className={`p-4 rounded-lg border-2 text-left ${
                          consultationType === 'virtual' ? 'border-blue-500 bg-blue-50' : 'border-gray-200'
                        }`}
                      >
                        <div className="flex items-center space-x-3 mb-2">
                          <FaVideo className="text-xl text-blue-600" />
                          <span className="font-semibold">Virtual</span>
                        </div>
                        <p className="text-lg font-bold text-green-600">${selectedService.virtualPrice}</p>
                      </button>

                      <button
                        type="button"
                        onClick={() => setConsultationType('presencial')}
                        className={`p-4 rounded-lg border-2 text-left ${
                          consultationType === 'presencial' ? 'border-blue-500 bg-blue-50' : 'border-gray-200'
                        }`}
                      >
                        <div className="flex items-center space-x-3 mb-2">
                          <FaMapMarkerAlt className="text-xl text-green-600" />
                          <span className="font-semibold">Presencial</span>
                        </div>
                        <p className="text-lg font-bold text-green-600">${selectedService.basePrice}</p>
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        <FaCalendarAlt className="inline mr-2" />Fecha
                      </label>
                      <input
                        type="date"
                        value={selectedDate}
                        onChange={(e) => setSelectedDate(e.target.value)}
                        min={new Date().toISOString().split('T')[0]}
                        className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        <FaClock className="inline mr-2" />Hora
                      </label>
                      <select
                        value={selectedTime}
                        onChange={(e) => setSelectedTime(e.target.value)}
                        className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
                        required
                      >
                        <option value="">Selecciona una hora</option>
                        {availableSlots.map(slot => (
                          <option key={slot} value={slot}>{slot}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        <FaUser className="inline mr-2" />Nombre
                      </label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        <FaEnvelope className="inline mr-2" />Email
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <FaFileAlt className="inline mr-2" />Descripción del Caso
                    </label>
                    <textarea
                      value={formData.description}
                      onChange={(e) => setFormData({...formData, description: e.target.value})}
                      rows={4}
                      className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
                      placeholder="Describe tu situación legal..."
                      required
                    />
                  </div>

                  <div className="bg-gray-50 rounded-lg p-6">
                    <h3 className="text-lg font-semibold text-gray-800 mb-4">Resumen</h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Servicio:</span>
                        <span>{selectedService.title}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Modalidad:</span>
                        <span>{consultationType === 'virtual' ? 'Virtual' : 'Presencial'}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Duración:</span>
                        <span>{selectedService.duration} min</span>
                      </div>
                      <div className="flex justify-between text-lg font-bold">
                        <span>Total:</span>
                        <span className="text-green-600">${calculatePrice()}</span>
                      </div>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isProcessing}
                    className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white py-4 px-8 rounded-lg font-semibold text-lg flex items-center justify-center"
                  >
                    {isProcessing ? <FaSpinner className="animate-spin mr-2" /> : <FaCalendarAlt className="mr-2" />}
                    {isProcessing ? 'Procesando...' : 'Agendar Consulta'}
                  </button>
                </form>
              </div>
            </div>
          )}
        </div>

        <AnimatePresence>
          {showConfirmation && <ConfirmationModal />}
        </AnimatePresence>
      </div>
    </>
  );
};

export default ConsultationSystem;
