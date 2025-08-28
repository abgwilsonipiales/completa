import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { FaUser, FaEnvelope, FaPhone, FaGavel, FaFileAlt, FaClock, FaCheckCircle } from 'react-icons/fa';
import { toast } from 'react-hot-toast';
import { apiService } from '../../services/apiService';

const QuickConsultationPage = () => {
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    name: user?.nombre || '',
    email: user?.email || '',
    phone: '',
    legalArea: '',
    urgency: 'medium',
    description: '',
    acceptsTerms: false,
    preferredContact: 'email'
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const legalAreas = [
    { value: 'penal', label: 'Derecho Penal', icon: <FaGavel className="text-red-500" /> },
    { value: 'civil', label: 'Derecho Civil', icon: <FaGavel className="text-blue-500" /> },
    { value: 'laboral', label: 'Derecho Laboral', icon: <FaGavel className="text-green-500" /> },
    { value: 'comercial', label: 'Derecho Comercial', icon: <FaGavel className="text-purple-500" /> },
    { value: 'transito', label: 'Derecho de Tránsito', icon: <FaGavel className="text-orange-500" /> },
    { value: 'aduanas', label: 'Derecho Aduanero', icon: <FaGavel className="text-indigo-500" /> },
    { value: 'familia', label: 'Derecho de Familia', icon: <FaGavel className="text-pink-500" /> },
    { value: 'otros', label: 'Otras Áreas', icon: <FaGavel className="text-gray-500" /> }
  ];

  const urgencyLevels = [
    { value: 'low', label: 'Baja - Consulta General', description: 'Respuesta en 48-72 horas', color: 'green' },
    { value: 'medium', label: 'Media - Asesoría Específica', description: 'Respuesta en 24 horas', color: 'yellow' },
    { value: 'high', label: 'Alta - Caso Urgente', description: 'Respuesta en 12 horas', color: 'orange' },
    { value: 'critical', label: 'Crítica - Emergencia Legal', description: 'Respuesta inmediata', color: 'red' }
  ];

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.acceptsTerms) {
      toast.error('Debe aceptar los términos y condiciones');
      return;
    }

    if (!formData.description.trim()) {
      toast.error('Por favor describa su consulta legal');
      return;
    }

    setIsSubmitting(true);

    try {
      const consultationData = {
        ...formData,
        submittedAt: new Date().toISOString(),
        status: 'pending',
        userId: user?.id || null
      };

      // Simular envío a API
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      toast.success('¡Consulta enviada exitosamente! Nos pondremos en contacto pronto.');
      
      // Reset form
      setFormData({
        name: user?.nombre || '',
        email: user?.email || '',
        phone: '',
        legalArea: '',
        urgency: 'medium',
        description: '',
        acceptsTerms: false,
        preferredContact: 'email'
      });
      
    } catch (error) {
      console.error('Error sending consultation:', error);
      toast.error('Error al enviar la consulta. Por favor intente nuevamente.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="text-center mb-12"
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Consulta Legal Gratuita
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Reciba asesoría legal profesional sin costo. Complete el formulario y nos pondremos en contacto con usted.
          </p>
        </motion.div>

        {/* Benefits */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12"
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <FaCheckCircle className="text-green-500 text-3xl mx-auto mb-3" />
            <h3 className="font-semibold text-gray-900 mb-2">100% Gratuita</h3>
            <p className="text-gray-600 text-sm">Sin compromisos ni costos ocultos</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <FaClock className="text-blue-500 text-3xl mx-auto mb-3" />
            <h3 className="font-semibold text-gray-900 mb-2">Respuesta Rápida</h3>
            <p className="text-gray-600 text-sm">Contacto en menos de 24 horas</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <FaGavel className="text-purple-500 text-3xl mx-auto mb-3" />
            <h3 className="font-semibold text-gray-900 mb-2">Abogados Expertos</h3>
            <p className="text-gray-600 text-sm">Profesionales especializados</p>
          </div>
        </motion.div>

        {/* Main Form */}
        <motion.div
          className="bg-white rounded-xl shadow-xl p-8"
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Personal Information */}
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                <FaUser className="mr-2 text-blue-600" />
                Información Personal
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Ingrese su nombre completo"
                  />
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
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="ejemplo@correo.com"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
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
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="+57 300 123 4567"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Preferencia de Contacto
                  </label>
                  <select
                    name="preferredContact"
                    value={formData.preferredContact}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="email">Correo Electrónico</option>
                    <option value="phone">Teléfono</option>
                    <option value="whatsapp">WhatsApp</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Legal Area */}
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                <FaGavel className="mr-2 text-blue-600" />
                Área Legal
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
                {legalAreas.map((area) => (
                  <label key={area.value} className="cursor-pointer">
                    <input
                      type="radio"
                      name="legalArea"
                      value={area.value}
                      checked={formData.legalArea === area.value}
                      onChange={handleInputChange}
                      className="sr-only"
                    />
                    <div className={`p-3 border-2 rounded-lg transition-all duration-200 ${
                      formData.legalArea === area.value
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}>
                      <div className="flex items-center space-x-2">
                        {area.icon}
                        <span className="text-sm font-medium">{area.label}</span>
                      </div>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            {/* Urgency Level */}
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                <FaClock className="mr-2 text-blue-600" />
                Nivel de Urgencia
              </h3>
              
              <div className="space-y-3">
                {urgencyLevels.map((level) => (
                  <label key={level.value} className="cursor-pointer">
                    <input
                      type="radio"
                      name="urgency"
                      value={level.value}
                      checked={formData.urgency === level.value}
                      onChange={handleInputChange}
                      className="sr-only"
                    />
                    <div className={`p-4 border-2 rounded-lg transition-all duration-200 ${
                      formData.urgency === level.value
                        ? `border-${level.color}-500 bg-${level.color}-50`
                        : 'border-gray-200 hover:border-gray-300'
                    }`}>
                      <div className="flex justify-between items-center">
                        <div>
                          <span className="font-medium text-gray-900">{level.label}</span>
                          <p className="text-sm text-gray-600">{level.description}</p>
                        </div>
                        <div className={`w-4 h-4 rounded-full border-2 ${
                          formData.urgency === level.value
                            ? `border-${level.color}-500 bg-${level.color}-500`
                            : 'border-gray-300'
                        }`}>
                          {formData.urgency === level.value && (
                            <div className="w-2 h-2 bg-white rounded-full mx-auto mt-0.5"></div>
                          )}
                        </div>
                      </div>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            {/* Case Description */}
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                <FaFileAlt className="mr-2 text-blue-600" />
                Descripción del Caso
              </h3>
              
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                required
                rows={6}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-vertical"
                placeholder="Describa detalladamente su situación legal, incluyendo fechas importantes, documentos disponibles y cualquier información relevante..."
              />
              <p className="text-sm text-gray-500 mt-2">
                Mínimo 50 caracteres. Sea lo más específico posible para recibir una mejor asesoría.
              </p>
            </div>

            {/* Terms and Conditions */}
            <div className="bg-gray-50 p-4 rounded-lg">
              <label className="flex items-start space-x-3 cursor-pointer">
                <input
                  type="checkbox"
                  name="acceptsTerms"
                  checked={formData.acceptsTerms}
                  onChange={handleInputChange}
                  className="mt-1 text-blue-600 focus:ring-blue-500"
                />
                <div>
                  <span className="text-sm text-gray-900">
                    Acepto los términos y condiciones y autorizo el tratamiento de mis datos personales
                  </span>
                  <p className="text-xs text-gray-500 mt-1">
                    Al enviar esta consulta, acepta que nos pongamos en contacto con usted para brindarle asesoría legal.
                  </p>
                </div>
              </label>
            </div>

            {/* Submit Button */}
            <div className="text-center">
              <button
                type="submit"
                disabled={isSubmitting || !formData.acceptsTerms}
                className={`w-full md:w-auto px-8 py-4 rounded-lg font-medium text-lg transition-all duration-300 ${
                  isSubmitting || !formData.acceptsTerms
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
                    Enviando Consulta...
                  </span>
                ) : (
                  'Enviar Consulta Gratuita'
                )}
              </button>
            </div>
          </form>
        </motion.div>

        {/* Additional Information */}
        <motion.div
          className="mt-12 bg-blue-50 p-6 rounded-lg"
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-3">
            ¿Qué sucede después de enviar mi consulta?
          </h3>
          <div className="space-y-2">
            <p className="text-gray-700 flex items-start">
              <span className="bg-blue-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold mr-3 mt-0.5">1</span>
              Revisamos cuidadosamente su consulta y la asignamos al abogado especialista más adecuado.
            </p>
            <p className="text-gray-700 flex items-start">
              <span className="bg-blue-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold mr-3 mt-0.5">2</span>
              Nuestro equipo se pone en contacto con usted según su preferencia y urgencia indicada.
            </p>
            <p className="text-gray-700 flex items-start">
              <span className="bg-blue-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold mr-3 mt-0.5">3</span>
              Programamos una consulta inicial gratuita para analizar su caso en detalle.
            </p>
            <p className="text-gray-700 flex items-start">
              <span className="bg-blue-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold mr-3 mt-0.5">4</span>
              Le proporcionamos opciones claras y honestas para resolver su situación legal.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default QuickConsultationPage;
