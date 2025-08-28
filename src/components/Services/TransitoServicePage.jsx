import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  FaCar, FaExclamationTriangle, FaFileAlt, FaCalendarAlt, FaPhone, FaWhatsapp, 
  FaEnvelope, FaCheckCircle, FaStar, FaAward, FaClock, FaUsers,
  FaArrowRight, FaVideo, FaMapMarkerAlt, FaGavel, FaShieldAlt, FaSearchDollar
} from 'react-icons/fa';
import toast from 'react-hot-toast';
import HelmetWrapper from '../Common/HelmetWrapper';

const TransitoServicePage = () => {
  const [activeTab, setActiveTab] = useState('overview');

  const serviceDetails = {
    title: 'Derecho de Tránsito',
    subtitle: 'Especialistas en Infracciones y Accidentes',
    description: 'Defensa especializada en multas de tránsito y accidentes viales con alta tasa de éxito en impugnaciones.',
    price: 120,
    duration: '15-60 días',
    successRate: '88%',
    cases: '300+',
    experience: '15+ años'
  };

  const services = [
    {
      title: 'Impugnación de Multas',
      description: 'Defensa contra multas de tránsito injustas o mal aplicadas.',
      features: ['Análisis de infracciones', 'Recursos administrativos', 'Defensa en juzgados', 'Reducción de sanciones']
    },
    {
      title: 'Accidentes de Tránsito',
      description: 'Representación legal en casos de accidentes viales y reclamaciones.',
      features: ['Investigación de accidentes', 'Negociación con seguros', 'Indemnizaciones', 'Responsabilidad civil']
    },
    {
      title: 'Recuperación de Puntos',
      description: 'Gestión para recuperar puntos perdidos en la licencia de conducir.',
      features: ['Cursos de capacitación', 'Trámites administrativos', 'Recursos de apelación', 'Renovación de licencias']
    },
    {
      title: 'Trámites Administrativos',
      description: 'Asesoría en todo tipo de trámites relacionados con tránsito.',
      features: ['Matriculación de vehículos', 'Transferencias de dominio', 'Duplicados de documentos', 'Cambios de propietario']
    },
    {
      title: 'Seguros Vehiculares',
      description: 'Asesoría y gestión de reclamaciones a compañías de seguros.',
      features: ['Pólizas de seguros', 'Siniestros vehiculares', 'Reclamaciones SOAT', 'Peritajes técnicos']
    },
    {
      title: 'Peritajes Técnicos',
      description: 'Peritajes especializados para determinar responsabilidades en accidentes.',
      features: ['Análisis técnico', 'Reconstrucción de accidentes', 'Informes periciales', 'Testimonio experto']
    }
  ];

  const processSteps = [
    {
      step: 1,
      title: 'Evaluación Inicial',
      description: 'Análisis de la infracción, multa o accidente reportado',
      duration: '1 día'
    },
    {
      step: 2,
      title: 'Recopilación de Evidencias',
      description: 'Obtención de documentos, testimonios y pruebas técnicas',
      duration: '3-7 días'
    },
    {
      step: 3,
      title: 'Estrategia de Defensa',
      description: 'Desarrollo de la estrategia legal más efectiva',
      duration: '2-3 días'
    },
    {
      step: 4,
      title: 'Presentación y Seguimiento',
      description: 'Presentación de recursos y seguimiento hasta resolución',
      duration: '15-45 días'
    }
  ];

  const testimonials = [
    {
      name: 'Pedro Ramírez',
      case: 'Impugnación de multa',
      text: 'Logró anular una multa injusta por exceso de velocidad. Excelente trabajo.',
      rating: 5
    },
    {
      name: 'Carmen López',
      case: 'Accidente de tránsito',
      text: 'Me ayudó a obtener una justa indemnización por el accidente.',
      rating: 5
    },
    {
      name: 'Miguel Torres',
      case: 'Recuperación de puntos',
      text: 'Recuperé mis puntos de licencia gracias a su gestión eficiente.',
      rating: 5
    }
  ];

  const handleConsultation = () => {
    toast.success('Función próximamente disponible');
  };

  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <HelmetWrapper
      title="Derecho de Tránsito - Multas y Accidentes | Abg. Wilson Ipiales"
      description="Especialistas en derecho de tránsito en Ecuador. Impugnación de multas, accidentes viales, recuperación de puntos y trámites administrativos."
    >
      <div className="min-h-screen pt-16 bg-gray-50">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-green-900 via-green-800 to-green-700 text-white py-20">
          <div className="absolute inset-0 bg-black opacity-30"></div>
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div 
              className="text-center"
              initial="hidden"
              animate="visible"
              variants={fadeIn}
              transition={{ duration: 0.6 }}
            >
              <div className="flex justify-center mb-6">
                <FaCar className="text-6xl text-green-300" />
              </div>
              <h1 className="text-5xl md:text-6xl font-bold mb-6">
                {serviceDetails.title}
              </h1>
              <p className="text-xl md:text-2xl mb-8 text-green-100 max-w-3xl mx-auto">
                {serviceDetails.description}
              </p>
              <div className="flex flex-wrap justify-center gap-4 mb-8">
                <div className="flex items-center bg-white/10 backdrop-blur-sm rounded-full px-6 py-3">
                  <FaAward className="text-yellow-400 mr-2" />
                  <span>{serviceDetails.successRate} tasa de éxito</span>
                </div>
                <div className="flex items-center bg-white/10 backdrop-blur-sm rounded-full px-6 py-3">
                  <FaUsers className="text-blue-400 mr-2" />
                  <span>{serviceDetails.cases} casos exitosos</span>
                </div>
                <div className="flex items-center bg-white/10 backdrop-blur-sm rounded-full px-6 py-3">
                  <FaClock className="text-orange-400 mr-2" />
                  <span>{serviceDetails.experience} experiencia</span>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Navigation Tabs */}
        <section className="bg-white shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-center space-x-8">
              {[
                { id: 'overview', name: 'Servicios', icon: <FaCar /> },
                { id: 'process', name: 'Proceso', icon: <FaClock /> },
                { id: 'testimonials', name: 'Testimonios', icon: <FaStar /> },
                { id: 'contact', name: 'Contacto', icon: <FaPhone /> }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 py-4 px-6 border-b-2 transition-colors ${
                    activeTab === tab.id
                      ? 'border-green-600 text-green-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                >
                  {tab.icon}
                  {tab.name}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Content Sections */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {activeTab === 'overview' && (
              <motion.div
                initial="hidden"
                animate="visible"
                variants={fadeIn}
                className="space-y-12"
              >
                <div className="text-center mb-12">
                  <h2 className="text-4xl font-bold text-gray-900 mb-4">
                    Servicios de Tránsito
                  </h2>
                  <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                    Defensa especializada en todas las áreas del derecho de tránsito
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {services.map((service, index) => (
                    <motion.div
                      key={index}
                      className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300"
                      initial="hidden"
                      animate="visible"
                      variants={fadeIn}
                      transition={{ duration: 0.5, delay: 0.1 * index }}
                      whileHover={{ y: -5 }}
                    >
                      <h3 className="text-xl font-bold text-gray-900 mb-3">
                        {service.title}
                      </h3>
                      <p className="text-gray-600 mb-4">
                        {service.description}
                      </p>
                      <ul className="space-y-2">
                        {service.features.map((feature, i) => (
                          <li key={i} className="flex items-center text-sm">
                            <FaCheckCircle className="text-green-500 mr-2 flex-shrink-0" />
                            <span className="text-gray-700">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  ))}
                </div>

                {/* Pricing Section */}
                <div className="bg-gradient-to-r from-green-600 to-green-700 rounded-2xl p-8 text-white text-center">
                  <h3 className="text-3xl font-bold mb-4">Honorarios Profesionales</h3>
                  <div className="text-5xl font-bold mb-2">${serviceDetails.price}</div>
                  <p className="text-green-100 mb-6">Honorarios desde (según complejidad del caso)</p>
                  <p className="text-green-100 mb-8">Duración estimada: {serviceDetails.duration}</p>
                  <div className="flex flex-col sm:flex-row justify-center gap-4">
                    <button
                      onClick={handleConsultation}
                      className="bg-white text-green-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
                    >
                      Consulta Gratuita
                    </button>
                    <button
                      onClick={handleConsultation}
                      className="bg-yellow-500 text-gray-900 px-8 py-3 rounded-lg font-semibold hover:bg-yellow-400 transition-colors"
                    >
                      Agendar Cita
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'process' && (
              <motion.div
                initial="hidden"
                animate="visible"
                variants={fadeIn}
                className="space-y-12"
              >
                <div className="text-center mb-12">
                  <h2 className="text-4xl font-bold text-gray-900 mb-4">
                    Proceso de Defensa
                  </h2>
                  <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                    Metodología eficaz para defender sus derechos en tránsito
                  </p>
                </div>

                <div className="space-y-8">
                  {processSteps.map((step, index) => (
                    <motion.div
                      key={step.step}
                      className="flex items-start space-x-6"
                      initial="hidden"
                      animate="visible"
                      variants={fadeIn}
                      transition={{ duration: 0.5, delay: 0.2 * index }}
                    >
                      <div className="flex-shrink-0 w-12 h-12 bg-green-600 text-white rounded-full flex items-center justify-center font-bold">
                        {step.step}
                      </div>
                      <div className="flex-1 bg-white rounded-lg p-6 shadow-md">
                        <div className="flex justify-between items-start mb-3">
                          <h3 className="text-xl font-bold text-gray-900">{step.title}</h3>
                          <span className="text-sm text-green-600 bg-green-50 px-3 py-1 rounded-full">
                            {step.duration}
                          </span>
                        </div>
                        <p className="text-gray-600">{step.description}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Tipos de Infracciones */}
                <div className="bg-white rounded-xl shadow-lg p-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
                    Infracciones que Defendemos
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[
                      { icon: <FaExclamationTriangle className="text-red-500" />, title: 'Exceso de Velocidad', desc: 'Multas por límites de velocidad' },
                      { icon: <FaShieldAlt className="text-blue-500" />, title: 'Mal Estacionamiento', desc: 'Infracciones de parqueo' },
                      { icon: <FaFileAlt className="text-green-500" />, title: 'Documentos', desc: 'Falta de documentos vehiculares' },
                      { icon: <FaSearchDollar className="text-yellow-500" />, title: 'SOAT Vencido', desc: 'Seguro obligatorio vencido' },
                      { icon: <FaCar className="text-purple-500" />, title: 'Estado Vehicular', desc: 'Problemas técnicos del vehículo' },
                      { icon: <FaGavel className="text-indigo-500" />, title: 'Otras Infracciones', desc: 'Cualquier tipo de multa' }
                    ].map((infraction, i) => (
                      <div key={i} className="text-center p-4 border border-gray-200 rounded-lg">
                        <div className="text-2xl mb-2">{infraction.icon}</div>
                        <h4 className="font-semibold text-gray-900 mb-1">{infraction.title}</h4>
                        <p className="text-sm text-gray-600">{infraction.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'testimonials' && (
              <motion.div
                initial="hidden"
                animate="visible"
                variants={fadeIn}
                className="space-y-12"
              >
                <div className="text-center mb-12">
                  <h2 className="text-4xl font-bold text-gray-900 mb-4">
                    Casos Exitosos
                  </h2>
                  <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                    Testimonios reales de clientes satisfechos
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {testimonials.map((testimonial, index) => (
                    <motion.div
                      key={index}
                      className="bg-white rounded-xl shadow-lg p-6"
                      initial="hidden"
                      animate="visible"
                      variants={fadeIn}
                      transition={{ duration: 0.5, delay: 0.1 * index }}
                      whileHover={{ scale: 1.05 }}
                    >
                      <div className="flex items-center mb-4">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <FaStar key={i} className="text-yellow-500" />
                        ))}
                      </div>
                      <p className="text-gray-600 mb-4 italic">"{testimonial.text}"</p>
                      <div>
                        <p className="font-semibold text-gray-900">{testimonial.name}</p>
                        <p className="text-sm text-gray-500">{testimonial.case}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}

            {activeTab === 'contact' && (
              <motion.div
                initial="hidden"
                animate="visible"
                variants={fadeIn}
                className="space-y-12"
              >
                <div className="text-center mb-12">
                  <h2 className="text-4xl font-bold text-gray-900 mb-4">
                    ¿Recibió una Multa Injusta?
                  </h2>
                  <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                    Contáctenos inmediatamente para defender sus derechos
                  </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                  <div className="space-y-8">
                    <div className="bg-white rounded-xl shadow-lg p-8">
                      <h3 className="text-2xl font-bold text-gray-900 mb-6">Información de Contacto</h3>
                      <div className="space-y-4">
                        <div className="flex items-center">
                          <FaPhone className="text-green-600 mr-4" />
                          <div>
                            <p className="font-semibold">Teléfono</p>
                            <p className="text-gray-600">+593 98 883 5269</p>
                          </div>
                        </div>
                        <div className="flex items-center">
                          <FaWhatsapp className="text-green-600 mr-4" />
                          <div>
                            <p className="font-semibold">WhatsApp</p>
                            <p className="text-gray-600">+593 98 883 5269</p>
                          </div>
                        </div>
                        <div className="flex items-center">
                          <FaEnvelope className="text-blue-600 mr-4" />
                          <div>
                            <p className="font-semibold">Email</p>
                            <p className="text-gray-600">consultas@abgwilsonipiales.com</p>
                          </div>
                        </div>
                        <div className="flex items-center">
                          <FaMapMarkerAlt className="text-red-600 mr-4" />
                          <div>
                            <p className="font-semibold">Oficina</p>
                            <p className="text-gray-600">Ipiales, Nariño, Colombia</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="bg-yellow-50 rounded-xl p-8">
                      <h3 className="text-xl font-bold text-yellow-900 mb-4">¡Tiempo Limitado!</h3>
                      <p className="text-yellow-700 mb-4">
                        Las multas de tránsito tienen plazos específicos para impugnación.
                      </p>
                      <div className="text-sm text-yellow-600">
                        <p>• 10 días para recursos administrativos</p>
                        <p>• 30 días para recursos judiciales</p>
                        <p>• Actúe rápido para defender sus derechos</p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div className="bg-gradient-to-br from-green-600 to-green-700 rounded-xl p-8 text-white text-center">
                      <h3 className="text-2xl font-bold mb-4">Consulta Inmediata</h3>
                      <p className="mb-6">Evaluación gratuita de su multa o caso de tránsito</p>
                      <div className="space-y-4">
                        <button
                          onClick={handleConsultation}
                          className="w-full bg-white text-green-600 py-3 px-6 rounded-lg font-semibold hover:bg-gray-100 transition-colors flex items-center justify-center gap-2"
                        >
                          <FaVideo />
                          Consulta Virtual Urgente
                        </button>
                        <button
                          onClick={handleConsultation}
                          className="w-full bg-yellow-500 text-gray-900 py-3 px-6 rounded-lg font-semibold hover:bg-yellow-400 transition-colors flex items-center justify-center gap-2"
                        >
                          <FaMapMarkerAlt />
                          Cita Presencial
                        </button>
                      </div>
                    </div>

                    <div className="text-center">
                      <p className="text-gray-600 mb-4">¿Necesita otros servicios legales?</p>
                      <Link
                        to="/servicios"
                        className="inline-flex items-center text-green-600 hover:text-green-700 font-semibold"
                      >
                        Ver todos los servicios
                        <FaArrowRight className="ml-2" />
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </section>
      </div>
    </HelmetWrapper>
  );
};

export default TransitoServicePage;
