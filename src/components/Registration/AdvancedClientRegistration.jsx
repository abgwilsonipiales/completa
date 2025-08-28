import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  FaUser, FaEnvelope, FaPhone, FaLock, FaIdCard, FaMapMarkerAlt,
  FaBriefcase, FaCheckCircle, FaEye, FaEyeSlash, FaUpload, FaFileAlt
} from 'react-icons/fa';
import { toast } from 'react-hot-toast';
import { useAuth } from '../../context/AuthContext';
import HelmetWrapper from '../Common/HelmetWrapper';

const AdvancedClientRegistration = ({ onSuccess, isModal = false }) => {
  const { register, isLoading } = useAuth();
  const [currentStep, setCurrentStep] = useState(1);
  const [showPassword, setShowPassword] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  
  const [formData, setFormData] = useState({
    firstName: '', lastName: '', email: '', phone: '', identification: '',
    identificationType: 'cedula', address: '', city: '', province: '',
    caseType: '', occupation: '', password: '', confirmPassword: '',
    hasLegalIssue: false, legalIssueDescription: '', preferredCommunication: 'email',
    notifications: { email: true, sms: false, whatsapp: false },
    documents: [], profileImage: null
  });

  const [errors, setErrors] = useState({});

  const steps = [
    { number: 1, title: 'Información Personal', fields: ['firstName', 'lastName', 'email', 'phone', 'identification'] },
    { number: 2, title: 'Información de Contacto', fields: ['address', 'city', 'province'] },
    { number: 3, title: 'Información Legal', fields: ['caseType', 'occupation'] },
    { number: 4, title: 'Seguridad', fields: ['password', 'confirmPassword'] },
    { number: 5, title: 'Finalización', fields: ['agreedToTerms'] }
  ];

  const validateField = (field, value) => {
    switch (field) {
      case 'firstName':
      case 'lastName':
        return !value || value.length < 2 ? 'Mínimo 2 caracteres' : null;
      case 'email':
        return !value || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? 'Email inválido' : null;
      case 'phone':
        return !value || value.length < 10 ? 'Teléfono inválido' : null;
      case 'identification':
        return !value || value.length < 8 ? 'Identificación inválida' : null;
      case 'password':
        return !value || value.length < 8 ? 'Mínimo 8 caracteres' : null;
      case 'confirmPassword':
        return value !== formData.password ? 'Las contraseñas no coinciden' : null;
      case 'address':
        return !value || value.length < 10 ? 'Dirección muy corta' : null;
      case 'city':
        return !value ? 'Ciudad requerida' : null;
      case 'caseType':
        return !value ? 'Tipo de caso requerido' : null;
      default:
        return null;
    }
  };

  const validateCurrentStep = () => {
    const currentFields = steps[currentStep - 1].fields;
    const stepErrors = {};
    let hasErrors = false;

    currentFields.forEach(field => {
      if (field === 'agreedToTerms' && !agreedToTerms) {
        stepErrors[field] = 'Debe aceptar los términos';
        hasErrors = true;
        return;
      }
      const error = validateField(field, formData[field]);
      if (error) {
        stepErrors[field] = error;
        hasErrors = true;
      }
    });

    setErrors(stepErrors);
    return !hasErrors;
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: null }));
    }
  };

  const nextStep = () => {
    if (validateCurrentStep()) {
      setCurrentStep(prev => Math.min(prev + 1, steps.length));
    }
  };

  const prevStep = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateCurrentStep() || !agreedToTerms) {
      toast.error('Complete todos los campos requeridos');
      return;
    }

    try {
      const registrationData = {
        ...formData,
        fullName: `${formData.firstName} ${formData.lastName}`,
        agreedToTerms,
        registrationDate: new Date().toISOString()
      };

      await register(registrationData);
      toast.success('¡Registro completado exitosamente!');
      if (onSuccess) onSuccess(registrationData);
    } catch (error) {
      toast.error(error.message || 'Error en el registro');
    }
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <FaUser className="inline mr-2" />Nombres *
                </label>
                <input
                  type="text"
                  value={formData.firstName}
                  onChange={(e) => handleInputChange('firstName', e.target.value)}
                  className={`form-input ${errors.firstName ? 'border-red-500' : ''}`}
                  placeholder="Nombres"
                />
                {errors.firstName && <p className="text-red-500 text-sm mt-1">{errors.firstName}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Apellidos *</label>
                <input
                  type="text"
                  value={formData.lastName}
                  onChange={(e) => handleInputChange('lastName', e.target.value)}
                  className={`form-input ${errors.lastName ? 'border-red-500' : ''}`}
                  placeholder="Apellidos"
                />
                {errors.lastName && <p className="text-red-500 text-sm mt-1">{errors.lastName}</p>}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <FaEnvelope className="inline mr-2" />Email *
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
                className={`form-input ${errors.email ? 'border-red-500' : ''}`}
                placeholder="email@ejemplo.com"
              />
              {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <FaPhone className="inline mr-2" />Teléfono *
                </label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                  className={`form-input ${errors.phone ? 'border-red-500' : ''}`}
                  placeholder="+593 123456789"
                />
                {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Tipo ID</label>
                <select
                  value={formData.identificationType}
                  onChange={(e) => handleInputChange('identificationType', e.target.value)}
                  className="form-input"
                >
                  <option value="cedula">Cédula</option>
                  <option value="pasaporte">Pasaporte</option>
                  <option value="ruc">RUC</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <FaIdCard className="inline mr-2" />Identificación *
              </label>
              <input
                type="text"
                value={formData.identification}
                onChange={(e) => handleInputChange('identification', e.target.value)}
                className={`form-input ${errors.identification ? 'border-red-500' : ''}`}
                placeholder="1234567890"
              />
              {errors.identification && <p className="text-red-500 text-sm mt-1">{errors.identification}</p>}
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <FaMapMarkerAlt className="inline mr-2" />Dirección *
              </label>
              <textarea
                value={formData.address}
                onChange={(e) => handleInputChange('address', e.target.value)}
                className={`form-input ${errors.address ? 'border-red-500' : ''}`}
                rows={3}
                placeholder="Dirección completa"
              />
              {errors.address && <p className="text-red-500 text-sm mt-1">{errors.address}</p>}
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Ciudad *</label>
                <input
                  type="text"
                  value={formData.city}
                  onChange={(e) => handleInputChange('city', e.target.value)}
                  className={`form-input ${errors.city ? 'border-red-500' : ''}`}
                  placeholder="Ibarra"
                />
                {errors.city && <p className="text-red-500 text-sm mt-1">{errors.city}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Provincia</label>
                <select
                  value={formData.province}
                  onChange={(e) => handleInputChange('province', e.target.value)}
                  className="form-input"
                >
                  <option value="">Seleccione</option>
                  <option value="Imbabura">Imbabura</option>
                  <option value="Pichincha">Pichincha</option>
                  <option value="Guayas">Guayas</option>
                  <option value="Azuay">Azuay</option>
                </select>
              </div>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <FaBriefcase className="inline mr-2" />Tipo de Caso *
              </label>
              <select
                value={formData.caseType}
                onChange={(e) => handleInputChange('caseType', e.target.value)}
                className={`form-input ${errors.caseType ? 'border-red-500' : ''}`}
              >
                <option value="">Seleccione</option>
                <option value="penal">Derecho Penal</option>
                <option value="civil">Derecho Civil</option>
                <option value="laboral">Derecho Laboral</option>
                <option value="transito">Derecho de Tránsito</option>
                <option value="familia">Derecho de Familia</option>
              </select>
              {errors.caseType && <p className="text-red-500 text-sm mt-1">{errors.caseType}</p>}
            </div>

            <div>
              <label className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  checked={formData.hasLegalIssue}
                  onChange={(e) => handleInputChange('hasLegalIssue', e.target.checked)}
                  className="form-checkbox h-5 w-5 text-blue-600"
                />
                <span>Tengo un problema legal activo</span>
              </label>
            </div>

            {formData.hasLegalIssue && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Descripción del Problema
                </label>
                <textarea
                  value={formData.legalIssueDescription}
                  onChange={(e) => handleInputChange('legalIssueDescription', e.target.value)}
                  className="form-input"
                  rows={4}
                  placeholder="Describa su situación..."
                />
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Ocupación</label>
              <input
                type="text"
                value={formData.occupation}
                onChange={(e) => handleInputChange('occupation', e.target.value)}
                className="form-input"
                placeholder="Su profesión"
              />
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <FaLock className="inline mr-2" />Contraseña *
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={formData.password}
                  onChange={(e) => handleInputChange('password', e.target.value)}
                  className={`form-input pr-12 ${errors.password ? 'border-red-500' : ''}`}
                  placeholder="Mínimo 8 caracteres"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
              {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Confirmar Contraseña *</label>
              <input
                type="password"
                value={formData.confirmPassword}
                onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                className={`form-input ${errors.confirmPassword ? 'border-red-500' : ''}`}
                placeholder="Repetir contraseña"
              />
              {errors.confirmPassword && <p className="text-red-500 text-sm mt-1">{errors.confirmPassword}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Comunicación Preferida</label>
              <select
                value={formData.preferredCommunication}
                onChange={(e) => handleInputChange('preferredCommunication', e.target.value)}
                className="form-input"
              >
                <option value="email">Email</option>
                <option value="phone">Teléfono</option>
                <option value="whatsapp">WhatsApp</option>
              </select>
            </div>
          </div>
        );

      case 5:
        return (
          <div className="space-y-6">
            <div className="text-center">
              <FaCheckCircle className="mx-auto text-5xl text-green-500 mb-4" />
              <h3 className="text-xl font-semibold text-gray-800 mb-2">¡Casi Terminamos!</h3>
              <p className="text-gray-600">Revise su información y complete el registro</p>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-semibold text-gray-800 mb-2">Resumen de Registro:</h4>
              <div className="space-y-1 text-sm text-gray-600">
                <p><strong>Nombre:</strong> {formData.firstName} {formData.lastName}</p>
                <p><strong>Email:</strong> {formData.email}</p>
                <p><strong>Teléfono:</strong> {formData.phone}</p>
                <p><strong>Tipo de Caso:</strong> {formData.caseType}</p>
                <p><strong>Ciudad:</strong> {formData.city}</p>
              </div>
            </div>

            <div className="border-t pt-4">
              <label className="flex items-start space-x-3">
                <input
                  type="checkbox"
                  checked={agreedToTerms}
                  onChange={(e) => setAgreedToTerms(e.target.checked)}
                  className={`form-checkbox h-5 w-5 text-blue-600 ${errors.agreedToTerms ? 'border-red-500' : ''}`}
                />
                <div className="text-sm">
                  <span className="text-gray-700">
                    Acepto los{' '}
                    <a href="/terminos-condiciones" target="_blank" className="text-blue-600 underline">
                      términos y condiciones
                    </a>{' '}
                    y la{' '}
                    <a href="/politicas-privacidad" target="_blank" className="text-blue-600 underline">
                      política de privacidad
                    </a>
                  </span>
                </div>
              </label>
              {errors.agreedToTerms && <p className="text-red-500 text-sm mt-1">{errors.agreedToTerms}</p>}
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <>
      <HelmetWrapper
        title="Registro de Cliente - Plataforma Legal Wilson Ipiales"
        description="Regístrese para acceder a consultas legales profesionales y servicios especializados"
      />

      <div className={`min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 ${isModal ? 'fixed inset-0 z-50 bg-black bg-opacity-50' : ''}`}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-2xl w-full bg-white rounded-xl shadow-2xl p-8"
        >
          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              {steps.map((step) => (
                <div
                  key={step.number}
                  className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${
                    step.number <= currentStep
                      ? 'bg-blue-600 border-blue-600 text-white'
                      : 'border-gray-300 text-gray-300'
                  }`}
                >
                  {step.number < currentStep ? <FaCheckCircle /> : step.number}
                </div>
              ))}
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${(currentStep / steps.length) * 100}%` }}
              />
            </div>
          </div>

          {/* Step Title */}
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-gray-800">
              {steps[currentStep - 1].title}
            </h2>
            <p className="text-gray-600 mt-2">
              Paso {currentStep} de {steps.length}
            </p>
          </div>

          {/* Form Content */}
          <form onSubmit={handleSubmit}>
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              {renderStepContent()}
            </motion.div>

            {/* Navigation Buttons */}
            <div className="flex justify-between pt-8 mt-8 border-t">
              <button
                type="button"
                onClick={prevStep}
                disabled={currentStep === 1}
                className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Anterior
              </button>

              {currentStep === steps.length ? (
                <button
                  type="submit"
                  disabled={isLoading || !agreedToTerms}
                  className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                >
                  {isLoading ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white" />
                      Registrando...
                    </>
                  ) : (
                    'Completar Registro'
                  )}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={nextStep}
                  className="btn-primary"
                >
                  Siguiente
                </button>
              )}
            </div>
          </form>

          {/* Help Text */}
          <div className="text-center mt-6 text-sm text-gray-500">
            ¿Necesita ayuda? <a href="/contacto" className="text-blue-600 underline">Contáctenos</a>
          </div>
        </motion.div>
      </div>
    </>
  );
};

export default AdvancedClientRegistration;
