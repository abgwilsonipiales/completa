import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  FaBalanceScale, FaHome, FaHandshake, FaCalendarAlt, FaPhone, FaWhatsapp, 
  FaEnvelope, FaCheckCircle, FaStar, FaAward, FaClock, FaUsers,
  FaArrowRight, FaVideo, FaMapMarkerAlt, FaGavel, FaHeart, FaFileContract
} from 'react-icons/fa';
import toast from 'react-hot-toast';
import HelmetWrapper from '../Common/HelmetWrapper';

const CivilServicePage = () => {
  const [activeTab, setActiveTab] = useState('overview');

  const serviceDetails = {
    title: 'Derecho Civil',
    subtitle: 'Asesoría Integral en Asuntos Civiles',
    description: 'Soluciones legales completas en contratos, propiedades, sucesiones y obligaciones civiles con enfoque personalizado.',
    price: 150,
    duration: '1-4 meses',
    successRate: '95%',
    cases: '200+',
    experience: '15+ años'
  };

  const services = [
    {
      title: 'Contratos y Obligaciones',
      description: 'Elaboración, revisión y litigio de todo tipo de contratos civiles.',
      features: ['Redacción de contratos', 'Revisión legal', 'Cumplimiento forzoso', 'Resolución de contratos']
    },
    {
      title: 'Derecho de Familia',
      description: 'Divorcios, pensiones alimenticias, régimen de visitas y patria potestad.',
      features: ['Divorcios consensuales', 'Pensiones alimenticias', 'Custodia de menores', 'Régimen de visitas']
    },
    {
      title: 'Derecho Sucesorio',
      description: 'Trámites hereditarios, testamentos y particiones de herencias.',
      features: ['Sucesiones intestadas', 'Testamentos', 'Particiones', 'Impugnación de testamentos']
    },
    {
      title: 'Derecho Inmobiliario',
      description: 'Compraventa, arrendamiento y registro de propiedades inmuebles.',
      features: ['Compraventa de inmuebles', 'Contratos de arrendamiento', 'Registro de propiedad', 'Desalojos']
    },
    {
      title: 'Responsabilidad Civil',
      description: 'Reclamación de daños y perjuicios por responsabilidad extracontractual.',
      features: ['Daños y perjuicios', 'Accidentes civiles', 'Responsabilidad médica', 'Indemnizaciones']
    },
    {
      title: 'Derecho del Consumidor',
      description: 'Protección de derechos del consumidor y defensa ante abusos comerciales.',
      features: ['Defensa del consumidor', 'Cláusulas abusivas', 'Garantías', 'Servicios defectuosos']
    }
  ];

  const processSteps = [
    {
      step: 1,
      title: 'Análisis del Caso',
      description: 'Evaluación detallada de la situación jurídica y documentación',
      duration: '1-2 días'
    },
    {
      step: 2,
      title: 'Estrategia Legal',
      description: 'Diseño de la estrategia más conveniente según el caso',
      duration: '3-5 días'
    },
    {
      step: 3,
      title: 'Gestión Documental',
      description: 'Preparación y presentación de documentos legales',
      duration: '1-2 semanas'
    },
    {
      step: 4,
      title: 'Seguimiento',
      description: 'Representación y seguimiento hasta la resolución final',
      duration: 'Todo el proceso'
    }
  ];

  const testimonials = [
    {
      name: 'Luis Morales',
      case: 'Divorcio consensual',
      text: 'Proceso rápido y sin complicaciones. Excelente asesoría legal.',
      rating: 5
    },
    {
      name: 'Sandra Pérez',
      case: 'Sucesión intestada',
      text: 'Muy profesional en el manejo de la herencia familiar.',
      rating: 5
    },
    {
      name: 'Roberto Vásquez',
      case: 'Contrato inmobiliario',
      text: 'Me ayudó con la compra de mi casa sin problemas legales.',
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
      title="Derecho Civil - Asesoría Legal Integral | Abg. Wilson Ipiales"
      description="Servicios legales civiles en Ecuador. Especialistas en contratos, familia, sucesiones, inmobiliario y responsabilidad civil. Asesoría personalizada."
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
                <FaBalanceScale className="text-6xl text-blue-300" />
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
                  <span>{serviceDetails.cases} casos exitosos</span>
                </div>
                <div className="flex items-center bg-white/10 backdrop-blur-sm rounded-full px-6 py-3">
                  <FaClock className="text-blue-400 mr-2" />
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
                { id: 'overview', name: 'Servicios', icon: <FaBalanceScale /> },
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
                    Nuestros Servicios Civiles
                  </h2>
                  <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                    Asesoría integral y especializada en todas las áreas del derecho civil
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
                  <p className="text-blue-100 mb-6">Honorarios desde (según complejidad del caso)</p>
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
                    Nuestro Proceso de Trabajo
                  </h2>
                  <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                    Metodología eficiente para resolver sus asuntos civiles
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
                    Testimonios de Clientes
                  </h2>
                  <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                    La satisfacción de nuestros clientes es nuestro mejor aval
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
                    ¿Necesita Asesoría Civil?
                  </h2>
                  <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                    Contáctenos para una consulta personalizada sobre su caso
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
                          <FaEnvelope className="text-purple-600 mr-4" />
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

                    <div className="bg-blue-50 rounded-xl p-8">
                      <h3 className="text-xl font-bold text-blue-900 mb-4">Especialidades Destacadas</h3>
                      <div className="grid grid-cols-2 gap-4 text-sm text-blue-700">
                        <div className="flex items-center">
                          <FaHeart className="mr-2" />
                          <span>Derecho de Familia</span>
                        </div>
                        <div className="flex items-center">
                          <FaHome className="mr-2" />
                          <span>Inmobiliario</span>
                        </div>
                        <div className="flex items-center">
                          <FaFileContract className="mr-2" />
                          <span>Contratos</span>
                        </div>
                        <div className="flex items-center">
                          <FaHandshake className="mr-2" />
                          <span>Sucesiones</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl p-8 text-white text-center">
                      <h3 className="text-2xl font-bold mb-4">Consulta Gratuita</h3>
                      <p className="mb-6">Primera consulta sin costo para evaluar su caso civil</p>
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
                          Consulta Presencial
                        </button>
                      </div>
                    </div>

                    <div className="text-center">
                      <p className="text-gray-600 mb-4">¿Necesita otros servicios legales?</p>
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

export default CivilServicePage;
