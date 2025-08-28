import React, { useState, useEffect } from 'react';
import { 
  CalendarIcon,
  ClockIcon,
  UserIcon,
  PhoneIcon,
  EnvelopeIcon,
  CheckCircleIcon,
  XMarkIcon
} from '@heroicons/react/24/outline';

interface Appointment {
  id: string;
  date: string;
  time: string;
  service: string;
  clientName: string;
  email: string;
  phone: string;
  description: string;
  status: 'pending' | 'confirmed' | 'cancelled';
}

interface TimeSlot {
  time: string;
  available: boolean;
  appointment?: Appointment;
}

const services = [
  'Consulta Penal',
  'Consulta Civil',
  'Consulta Comercial',
  'Consulta de Tránsito',
  'Consulta Laboral',
  'Consulta Aduanera',
  'Consulta Constitucional',
  'Otra Consulta'
];

const timeSlots = [
  '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
  '14:00', '14:30', '15:00', '15:30', '16:00', '16:30', '17:00'
];

const CalendarPage: React.FC = () => {
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [selectedService, setSelectedService] = useState<string>('');
  const [currentStep, setCurrentStep] = useState(1);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [showSuccess, setShowSuccess] = useState(false);

  // Generar fechas para las próximas 4 semanas
  const generateDates = () => {
    const dates = [];
    const today = new Date();
    
    for (let i = 0; i < 28; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      
      // Solo incluir días laborables (lunes a viernes)
      if (date.getDay() !== 0 && date.getDay() !== 6) {
        dates.push({
          date: date.toISOString().split('T')[0],
          day: date.getDate(),
          dayName: date.toLocaleDateString('es-ES', { weekday: 'short' }),
          month: date.toLocaleDateString('es-ES', { month: 'short' })
        });
      }
    }
    
    return dates;
  };

  const dates = generateDates();

  // Verificar disponibilidad de horarios para una fecha
  const getAvailableTimeSlots = (date: string): TimeSlot[] => {
    const dayAppointments = appointments.filter(apt => apt.date === date);
    
    return timeSlots.map(time => {
      const appointment = dayAppointments.find(apt => apt.time === time);
      return {
        time,
        available: !appointment,
        appointment
      };
    });
  };

  const handleDateSelect = (date: string) => {
    setSelectedDate(date);
    setSelectedTime('');
    setCurrentStep(2);
  };

  const handleTimeSelect = (time: string) => {
    setSelectedTime(time);
    setCurrentStep(3);
  };

  const handleServiceSelect = (service: string) => {
    setSelectedService(service);
    setCurrentStep(4);
  };

  const handleSubmit = (formData: any) => {
    const newAppointment: Appointment = {
      id: Date.now().toString(),
      date: selectedDate,
      time: selectedTime,
      service: selectedService,
      clientName: formData.name,
      email: formData.email,
      phone: formData.phone,
      description: formData.description,
      status: 'pending'
    };

    setAppointments(prev => [...prev, newAppointment]);
    setShowSuccess(true);
    
    // Resetear formulario
    setTimeout(() => {
      setShowSuccess(false);
      setCurrentStep(1);
      setSelectedDate('');
      setSelectedTime('');
      setSelectedService('');
    }, 3000);
  };

  const getStepProgress = () => {
    return (currentStep / 4) * 100;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Agende su Consulta Legal
          </h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto">
            Seleccione la fecha y hora que mejor se adapte a su agenda para 
            programar una consulta jurídica personalizada.
          </p>
        </div>
      </section>

      {/* Progreso */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <div className="flex justify-between mb-2">
              <div className="text-sm font-medium text-gray-500">Fecha</div>
              <div className="text-sm font-medium text-gray-500">Hora</div>
              <div className="text-sm font-medium text-gray-500">Servicio</div>
              <div className="text-sm font-medium text-gray-500">Información Personal</div>
            </div>
            <div className="overflow-hidden h-2 mb-4 text-xs flex rounded bg-gray-200">
              <div 
                className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-blue-600 transition-all duration-300"
                style={{ width: `${getStepProgress()}%` }}
              ></div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            {/* Paso 1: Selección de fecha */}
            {currentStep === 1 && (
              <div className="p-6 md:p-8">
                <h3 className="text-xl font-bold mb-6 flex items-center">
                  <CalendarIcon className="text-blue-600 mr-2 w-6 h-6" />
                  Seleccione una fecha
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                  {dates.map((dateInfo) => (
                    <button
                      key={dateInfo.date}
                      onClick={() => handleDateSelect(dateInfo.date)}
                      className="p-3 rounded-lg border text-center transition-colors border-gray-200 hover:border-blue-300 hover:bg-blue-50"
                    >
                      <p className="text-sm font-medium">{dateInfo.dayName}</p>
                      <p className="text-lg font-bold">{dateInfo.day}</p>
                      <p className="text-xs">{dateInfo.month}</p>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Paso 2: Selección de hora */}
            {currentStep === 2 && (
              <div className="p-6 md:p-8">
                <h3 className="text-xl font-bold mb-6 flex items-center">
                  <ClockIcon className="text-blue-600 mr-2 w-6 h-6" />
                  Seleccione una hora
                </h3>
                <div className="mb-4">
                  <p className="text-gray-600 mb-2">
                    Fecha seleccionada: {new Date(selectedDate).toLocaleDateString('es-ES', { 
                      weekday: 'long', 
                      year: 'numeric', 
                      month: 'long', 
                      day: 'numeric' 
                    })}
                  </p>
                  <button
                    onClick={() => setCurrentStep(1)}
                    className="text-blue-600 hover:text-blue-800 text-sm"
                  >
                    ← Cambiar fecha
                  </button>
                </div>
                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3">
                  {getAvailableTimeSlots(selectedDate).map((slot) => (
                    <button
                      key={slot.time}
                      onClick={() => slot.available && handleTimeSelect(slot.time)}
                      disabled={!slot.available}
                      className={`p-3 rounded-lg border text-center transition-colors ${
                        slot.available
                          ? 'border-gray-200 hover:border-blue-300 hover:bg-blue-50'
                          : 'border-gray-100 bg-gray-50 text-gray-400 cursor-not-allowed'
                      }`}
                    >
                      {slot.time}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Paso 3: Selección de servicio */}
            {currentStep === 3 && (
              <div className="p-6 md:p-8">
                <h3 className="text-xl font-bold mb-6 flex items-center">
                  <UserIcon className="text-blue-600 mr-2 w-6 h-6" />
                  Seleccione el servicio
                </h3>
                <div className="mb-4">
                  <p className="text-gray-600 mb-2">
                    Fecha: {new Date(selectedDate).toLocaleDateString('es-ES', { 
                      weekday: 'long', 
                      year: 'numeric', 
                      month: 'long', 
                      day: 'numeric' 
                    })}
                  </p>
                  <p className="text-gray-600 mb-2">
                    Hora: {selectedTime}
                  </p>
                  <button
                    onClick={() => setCurrentStep(2)}
                    className="text-blue-600 hover:text-blue-800 text-sm"
                  >
                    ← Cambiar hora
                  </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {services.map((service) => (
                    <button
                      key={service}
                      onClick={() => handleServiceSelect(service)}
                      className="p-4 rounded-lg border border-gray-200 text-left hover:border-blue-300 hover:bg-blue-50 transition-colors"
                    >
                      {service}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Paso 4: Información personal */}
            {currentStep === 4 && (
              <div className="p-6 md:p-8">
                <h3 className="text-xl font-bold mb-6 flex items-center">
                  <UserIcon className="text-blue-600 mr-2 w-6 h-6" />
                  Complete su información
                </h3>
                <div className="mb-4">
                  <p className="text-gray-600 mb-2">
                    Fecha: {new Date(selectedDate).toLocaleDateString('es-ES', { 
                      weekday: 'long', 
                      year: 'numeric', 
                      month: 'long', 
                      day: 'numeric' 
                    })}
                  </p>
                  <p className="text-gray-600 mb-2">
                    Hora: {selectedTime}
                  </p>
                  <p className="text-gray-600 mb-2">
                    Servicio: {selectedService}
                  </p>
                  <button
                    onClick={() => setCurrentStep(3)}
                    className="text-blue-600 hover:text-blue-800 text-sm"
                  >
                    ← Cambiar servicio
                  </button>
                </div>
                <AppointmentForm onSubmit={handleSubmit} />
              </div>
            )}

            {/* Botones de navegación */}
            {currentStep > 1 && currentStep < 4 && (
              <div className="flex justify-end p-6 border-t border-gray-200">
                <button
                  onClick={() => setCurrentStep(prev => prev - 1)}
                  className="bg-gray-200 text-gray-800 px-6 py-2 rounded-lg hover:bg-gray-300 transition-colors mr-3"
                >
                  Anterior
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Información adicional */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-800 mb-6">
                Información Importante
              </h2>
              <div className="space-y-4">
                <div className="flex items-start">
                  <CheckCircleIcon className="w-5 h-5 text-green-500 mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-gray-800">Primera Consulta Gratuita</h3>
                    <p className="text-gray-600 text-sm">Su primera consulta es completamente gratuita</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <CheckCircleIcon className="w-5 h-5 text-green-500 mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-gray-800">Confidencialidad Garantizada</h3>
                    <p className="text-gray-600 text-sm">Toda la información compartida está protegida por el secreto profesional</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <CheckCircleIcon className="w-5 h-5 text-green-500 mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-gray-800">Respuesta Rápida</h3>
                    <p className="text-gray-600 text-sm">Recibirá confirmación de su cita en menos de 24 horas</p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-gray-800 mb-6">
                Contacto Directo
              </h2>
              <div className="space-y-4">
                <div className="flex items-center">
                  <PhoneIcon className="w-5 h-5 text-blue-600 mr-3" />
                  <div>
                    <p className="font-semibold text-gray-800">Teléfono</p>
                    <p className="text-gray-600">+593 988 835 269</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <EnvelopeIcon className="w-5 h-5 text-blue-600 mr-3" />
                  <div>
                    <p className="font-semibold text-gray-800">Email</p>
                    <p className="text-gray-600">alexip2@hotmail.com</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Modal de éxito */}
      {showSuccess && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full text-center">
            <CheckCircleIcon className="w-16 h-16 text-green-500 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-gray-800 mb-4">
              ¡Cita Agendada Exitosamente!
            </h3>
            <p className="text-gray-600 mb-6">
              Su consulta ha sido programada. Recibirá una confirmación por email en las próximas 24 horas.
            </p>
            <button
              onClick={() => setShowSuccess(false)}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Entendido
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

// Componente del formulario de cita
const AppointmentForm: React.FC<{ onSubmit: (data: any) => void }> = ({ onSubmit }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    description: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
          Nombre Completo *
        </label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleInputChange}
          required
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="Su nombre completo"
        />
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
            Email *
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            required
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="su@email.com"
          />
        </div>

        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
            Teléfono
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleInputChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="+593 98 XXX XXXX"
          />
        </div>
      </div>

      <div>
        <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
          Descripción del Caso
        </label>
        <textarea
          id="description"
          name="description"
          value={formData.description}
          onChange={handleInputChange}
          rows={4}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="Describa brevemente su caso o consulta legal..."
        />
      </div>

      <button
        type="submit"
        className="w-full bg-blue-600 text-white py-4 px-6 rounded-lg font-semibold text-lg hover:bg-blue-700 transition-colors"
      >
        Confirmar Cita
      </button>
    </form>
  );
};

export default CalendarPage;