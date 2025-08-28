import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  FaBuilding, FaHandshake, FaFileContract, FaCalendarAlt, FaPhone, FaWhatsapp, 
  FaEnvelope, FaCheckCircle, FaStar, FaAward, FaClock, FaUsers,
  FaArrowRight, FaVideo, FaMapMarkerAlt, FaGavel, FaBriefcase, FaDollarSign
} from 'react-icons/fa';
import toast from 'react-hot-toast';
import HelmetWrapper from '../Common/HelmetWrapper';

const ComercialServicePage = () => {
  const [activeTab, setActiveTab] = useState('overview');

  const serviceDetails = {
    title: 'Derecho Comercial',
    subtitle: 'Asesoría Empresarial Integral',
    description: 'Servicios legales especializados para empresas y emprendedores, desde la constitución hasta operaciones complejas.',
    price: 200,
    duration: '1-3 meses',
    successRate: '95%',
    cases: '200+',
    experience: '15+ años'
  };

  const services = [
    {
      title: 'Constitución de Sociedades',
      description: 'Asesoría completa para la creación de empresas y sociedades mercantiles.',
      features: ['Análisis de estructura societaria', 'Trámites registrales', 'Estatutos sociales']
    },
    {
      title: 'Contratos Comerciales',
      description: 'Redacción y revisión de contratos mercantiles y acuerdos comerciales.',
      features: ['Contratos de distribución', 'Acuerdos de confidencialidad', 'Joint ventures']
    },
    {
      title: 'Fusiones y Adquisiciones',
      description: 'Asesoría en procesos de M&A y reestructuraciones corporativas.',
      features: ['Due diligence legal', 'Valoración de empresas', 'Estructuración de operaciones']
    },
    {
      title: 'Compliance Corporativo',
      description: 'Implementación de sistemas de cumplimiento y gobierno corporativo.',
      features: ['Políticas internas', 'Códigos de ética', 'Sistemas anticorrupción']
    },
    {
      title: 'Propiedad Intelectual',
      description: 'Protección de marcas, patentes y derechos de autor.',
      features: ['Registro de marcas', 'Licencias de uso', 'Defensa de derechos']
    },
    {
      title: 'Litigios Comerciales',
      description: 'Representación en disputas comerciales y arbitrajes.',
      features: ['Incumplimiento contractual', 'Competencia desleal', 'Arbitraje comercial']
    }
  ];

  const processSteps = [
    {
      step: 1,
      title: 'Análisis Empresarial',
      description: 'Evaluación de necesidades legales y objetivos comerciales',
      duration: '2-3 días'
    },
    {
      step: 2,
      title: 'Propuesta Estratégica',
      description: 'Diseño de estructura legal y plan de implementación',
      duration: '1 semana'
    },
    {
      step: 3,
      title: 'Implementación',
      description: 'Ejecución de trámites y formalización de documentos',
      duration: '2-4 semanas'
    },
    {
      step: 4,
      title: 'Seguimiento',
      description: 'Monitoreo continuo y asesoría post-implementación',
      duration: 'Permanente'
    }
  ];

  const testimonials = [
    {
      name: 'Roberto Vargas',
      case: 'Constitución de empresa',
      text: 'Excelente asesoría para crear mi empresa. Todo el proceso fue muy profesional.',
      rating: 5
    },
    {
      name: 'Empresa TechSol',
      case: 'Fusión empresarial',
      text: 'Nos guiaron perfectamente en una operación compleja de fusión.',
      rating: 5
    },
    {
      name: 'María Fernández',
      case: 'Contratos comerciales',
      text: 'Sus contratos nos han protegido en múltiples operaciones comerciales.',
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
      title="Derecho Comercial - Asesoría Empresarial | Abg. Wilson Ipiales"
      description="Servicios legales empresariales en Ecuador. Especialistas en constitución de sociedades, contratos comerciales y fusiones. Asesoría integral para empresas."
    >
      <div className="min-h-screen pt-16 bg-gray-50">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 text-white py-20">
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
                <FaBuilding className="text-6xl text-blue-300" />
              </div>
              <h1 className="text-5xl md:text-6xl font-bold mb-6">
                {serviceDetails.title}
              </h1>
              <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto">
                {serviceDetails.description}
              </p>
              <div className="flex flex-wrap justify-center gap-4 mb-8">
                <div className="flex items-center bg-white/10 backdrop-blur-sm rounded-full px-6 py-3">
                  <FaAward className="text-yellow-400 mr-2" />
                  <span>{serviceDetails.successRate} tasa de éxito</span>
                </div>
                <div className="flex items-center bg-white/10 backdrop-blur-sm rounded-full px-6 py-3">
                  <FaUsers className="text-green-400 mr-2" />
                  <span>{serviceDetails.cases} empresas asesoradas</span>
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
                { id: 'overview', name: 'Servicios', icon: <FaBriefcase /> },
                { id: 'process', name: 'Proceso', icon: <FaClock /> },
                { id: 'testimonials', name: 'Testimonios', icon: <FaStar /> },
                { id: 'contact', name: 'Contacto', icon: <FaPhone /> }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 py-4 px-6 border-b-2 transition-colors ${
                    activeTab === tab.id
                      ? 'border-blue-600 text-blue-600'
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
                    Nuestros Servicios Comerciales
                  </h2>
                  <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                    Asesoría legal integral para el éxito de su empresa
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
                            <FaCheckCircle className="text-blue-500 mr-2 flex-shrink-0" />
                            <span className="text-gray-700">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  ))}
                </div>

                {/* Pricing Section */}
                <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-8 text-white text-center">
                  <h3 className="text-3xl font-bold mb-4">Honorarios Profesionales</h3>
                  <div className="text-5xl font-bold mb-2">${serviceDetails.price}</div>
                  <p className="text-blue-100 mb-6">Honorarios desde (según complejidad)</p>
                  <p className="text-blue-100 mb-8">Duración estimada: {serviceDetails.duration}</p>
                  <div className="flex flex-col sm:flex-row justify-center gap-4">
                    <button
                      onClick={handleConsultation}
                      className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
                    >
                      Consulta Gratuita
                    </button>
                    <button
                      onClick={handleConsultation}
                      className="bg-yellow-500 text-gray-900 px-8 py-3 rounded-lg font-semibold hover:bg-yellow-400 transition-colors"
                    >
                      Agendar Reunión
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
                    Nuestro Proceso de Asesoría
                  </h2>
                  <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                    Metodología probada para el éxito empresarial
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
                      <div className="flex-shrink-0 w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
                        {step.step}
                      </div>
                      <div className="flex-1 bg-white rounded-lg p-6 shadow-md">
                        <div className="flex justify-between items-start mb-3">
                          <h3 className="text-xl font-bold text-gray-900">{step.title}</h3>
                          <span className="text-sm text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
                            {step.duration}
                          </span>
                        </div>
                        <p className="text-gray-600">{step.description}</p>
                      </div>
                    </motion.div>
                  ))}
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
                    Lo que Dicen Nuestros Clientes
                  </h2>
                  <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                    Testimonios de empresas exitosas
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
                    ¿Necesita Asesoría Empresarial?
                  </h2>
                  <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                    Contáctenos para una consulta empresarial personalizada
                  </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                  <div className="space-y-8">
                    <div className="bg-white rounded-xl shadow-lg p-8">
                      <h3 className="text-2xl font-bold text-gray-900 mb-6">Información de Contacto</h3>
                      <div className="space-y-4">
                        <div className="flex items-center">
                          <FaPhone className="text-blue-600 mr-4" />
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
                          <FaEnvelope className="text-red-600 mr-4" />
                          <div>
                            <p className="font-semibold">Email</p>
                            <p className="text-gray-600">consultas@abgwilsonipiales.com</p>
                          </div>
                        </div>
                        <div className="flex items-center">
                          <FaMapMarkerAlt className="text-purple-600 mr-4" />
                          <div>
                            <p className="font-semibold">Oficina</p>
                            <p className="text-gray-600">Ipiales, Nariño, Colombia</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl p-8 text-white text-center">
                      <h3 className="text-2xl font-bold mb-4">Consulta Empresarial</h3>
                      <p className="mb-6">Evaluación gratuita para su empresa</p>
                      <div className="space-y-4">
                        <button
                          onClick={handleConsultation}
                          className="w-full bg-white text-blue-600 py-3 px-6 rounded-lg font-semibold hover:bg-gray-100 transition-colors flex items-center justify-center gap-2"
                        >
                          <FaVideo />
                          Consulta Virtual
                        </button>
                        <button
                          onClick={handleConsultation}
                          className="w-full bg-yellow-500 text-gray-900 py-3 px-6 rounded-lg font-semibold hover:bg-yellow-400 transition-colors flex items-center justify-center gap-2"
                        >
                          <FaMapMarkerAlt />
                          Reunión Presencial
                        </button>
                      </div>
                    </div>

                    <div className="text-center">
                      <p className="text-gray-600 mb-4">¿Consultas sobre otros servicios?</p>
                      <Link
                        to="/servicios"
                        className="inline-flex items-center text-blue-600 hover:text-blue-700 font-semibold"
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

export default ComercialServicePage;
