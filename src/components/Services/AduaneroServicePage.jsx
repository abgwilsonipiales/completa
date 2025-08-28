import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  FaShip, FaGlobe, FaPlane, FaCalendarAlt, FaPhone, FaWhatsapp, 
  FaEnvelope, FaCheckCircle, FaStar, FaAward, FaClock, FaUsers,
  FaArrowRight, FaVideo, FaMapMarkerAlt, FaGavel, FaFileInvoiceDollar, FaTruck
} from 'react-icons/fa';
import toast from 'react-hot-toast';
import HelmetWrapper from '../Common/HelmetWrapper';

const AduaneroServicePage = () => {
  const [activeTab, setActiveTab] = useState('overview');

  const serviceDetails = {
    title: 'Derecho Aduanero',
    subtitle: 'Especialistas en Comercio Exterior',
    description: 'Asesoría experta en operaciones de comercio internacional, importaciones, exportaciones y regulaciones aduaneras.',
    price: 180,
    duration: '1-4 meses',
    successRate: '93%',
    cases: '180+',
    experience: '15+ años'
  };

  const services = [
    {
      title: 'Importación de Mercancías',
      description: 'Asesoría completa en procesos de importación y clasificación arancelaria.',
      features: ['Clasificación arancelaria', 'Valoración aduanera', 'Regímenes especiales']
    },
    {
      title: 'Exportación Internacional',
      description: 'Gestión de trámites de exportación y documentación internacional.',
      features: ['Certificados de origen', 'Documentos de exportación', 'Incentivos tributarios']
    },
    {
      title: 'Infracciones Aduaneras',
      description: 'Defensa en procesos sancionatorios y contravenciones aduaneras.',
      features: ['Recursos administrativos', 'Defensa en sanciones', 'Negociación con autoridades']
    },
    {
      title: 'Regímenes Especiales',
      description: 'Asesoría en zonas francas, maquilas y regímenes de perfeccionamiento.',
      features: ['Zonas francas', 'Maquilas', 'Perfeccionamiento activo']
    },
    {
      title: 'Liberación de Mercancías',
      description: 'Gestión urgente para liberación de mercancías retenidas en aduanas.',
      features: ['Trámites urgentes', 'Medidas cautelares', 'Garantías aduaneras']
    },
    {
      title: 'Valoración y Origen',
      description: 'Determinación correcta de valor en aduana y origen de mercancías.',
      features: ['Métodos de valoración', 'Certificados de origen', 'Acuerdos comerciales']
    }
  ];

  const processSteps = [
    {
      step: 1,
      title: 'Análisis de Operación',
      description: 'Evaluación de la operación comercial y requisitos aduaneros',
      duration: '1-2 días'
    },
    {
      step: 2,
      title: 'Estrategia Aduanera',
      description: 'Diseño de estrategia óptima para la operación',
      duration: '3-5 días'
    },
    {
      step: 3,
      title: 'Gestión Documental',
      description: 'Preparación y presentación de documentación requerida',
      duration: '1-2 semanas'
    },
    {
      step: 4,
      title: 'Seguimiento',
      description: 'Monitoreo de la operación hasta su culminación exitosa',
      duration: 'Todo el proceso'
    }
  ];

  const testimonials = [
    {
      name: 'Importadora del Sur',
      case: 'Liberación de mercancías',
      text: 'Lograron liberar nuestra mercancía retenida en tiempo récord. Excelente servicio.',
      rating: 5
    },
    {
      name: 'Exportaciones Andes',
      case: 'Proceso de exportación',
      text: 'Su asesoría nos permitió optimizar nuestros procesos de exportación significativamente.',
      rating: 5
    },
    {
      name: 'Comercial Internacional',
      case: 'Infracción aduanera',
      text: 'Nos defendieron exitosamente en un proceso sancionatorio complejo.',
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
      title="Derecho Aduanero - Comercio Exterior | Abg. Wilson Ipiales"
      description="Servicios aduaneros especializados en Ecuador. Expertos en importaciones, exportaciones, infracciones aduaneras y liberación de mercancías. Asesoría integral en comercio exterior."
    >
      <div className="min-h-screen pt-16 bg-gray-50">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-indigo-900 via-indigo-800 to-indigo-700 text-white py-20">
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
                <FaGlobe className="text-6xl text-indigo-300" />
              </div>
              <h1 className="text-5xl md:text-6xl font-bold mb-6">
                {serviceDetails.title}
              </h1>
              <p className="text-xl md:text-2xl mb-8 text-indigo-100 max-w-3xl mx-auto">
                {serviceDetails.description}
              </p>
              <div className="flex flex-wrap justify-center gap-4 mb-8">
                <div className="flex items-center bg-white/10 backdrop-blur-sm rounded-full px-6 py-3">
                  <FaAward className="text-yellow-400 mr-2" />
                  <span>{serviceDetails.successRate} tasa de éxito</span>
                </div>
                <div className="flex items-center bg-white/10 backdrop-blur-sm rounded-full px-6 py-3">
                  <FaUsers className="text-green-400 mr-2" />
                  <span>{serviceDetails.cases} operaciones gestionadas</span>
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
                { id: 'overview', name: 'Servicios', icon: <FaShip /> },
                { id: 'process', name: 'Proceso', icon: <FaClock /> },
                { id: 'testimonials', name: 'Testimonios', icon: <FaStar /> },
                { id: 'contact', name: 'Contacto', icon: <FaPhone /> }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 py-4 px-6 border-b-2 transition-colors ${
                    activeTab === tab.id
                      ? 'border-indigo-600 text-indigo-600'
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
                    Nuestros Servicios Aduaneros
                  </h2>
                  <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                    Soluciones expertas para sus operaciones de comercio internacional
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
                            <FaCheckCircle className="text-indigo-500 mr-2 flex-shrink-0" />
                            <span className="text-gray-700">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  ))}
                </div>

                {/* Pricing Section */}
                <div className="bg-gradient-to-r from-indigo-600 to-indigo-700 rounded-2xl p-8 text-white text-center">
                  <h3 className="text-3xl font-bold mb-4">Honorarios Profesionales</h3>
                  <div className="text-5xl font-bold mb-2">${serviceDetails.price}</div>
                  <p className="text-indigo-100 mb-6">Honorarios desde (según operación)</p>
                  <p className="text-indigo-100 mb-8">Duración estimada: {serviceDetails.duration}</p>
                  <div className="flex flex-col sm:flex-row justify-center gap-4">
                    <button
                      onClick={handleConsultation}
                      className="bg-white text-indigo-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
                    >
                      Consulta Especializada
                    </button>
                    <button
                      onClick={handleConsultation}
                      className="bg-yellow-500 text-gray-900 px-8 py-3 rounded-lg font-semibold hover:bg-yellow-400 transition-colors"
                    >
                      Análisis de Operación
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
                    Metodología especializada para operaciones aduaneras exitosas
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
                      <div className="flex-shrink-0 w-12 h-12 bg-indigo-600 text-white rounded-full flex items-center justify-center font-bold">
                        {step.step}
                      </div>
                      <div className="flex-1 bg-white rounded-lg p-6 shadow-md">
                        <div className="flex justify-between items-start mb-3">
                          <h3 className="text-xl font-bold text-gray-900">{step.title}</h3>
                          <span className="text-sm text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full">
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
                    Testimonios de empresas con operaciones exitosas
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
                    ¿Necesita Asesoría Aduanera?
                  </h2>
                  <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                    Contáctenos para optimizar sus operaciones de comercio exterior
                  </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                  <div className="space-y-8">
                    <div className="bg-white rounded-xl shadow-lg p-8">
                      <h3 className="text-2xl font-bold text-gray-900 mb-6">Información de Contacto</h3>
                      <div className="space-y-4">
                        <div className="flex items-center">
                          <FaPhone className="text-indigo-600 mr-4" />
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
                          <FaMapMarkerAlt className="text-purple-600 mr-4" />
                          <div>
                            <p className="font-semibold">Oficina</p>
                            <p className="text-gray-600">Ipiales, Nariño, Colombia</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="bg-indigo-50 rounded-xl p-8">
                      <h3 className="text-xl font-bold text-indigo-900 mb-4">Servicio Urgente</h3>
                      <p className="text-indigo-700 mb-4">
                        Para operaciones urgentes y liberación de mercancías.
                      </p>
                      <div className="text-sm text-indigo-600">
                        <p>• Atención 24/7 para emergencias</p>
                        <p>• Gestión inmediata de trámites</p>
                        <p>• Coordinación con autoridades</p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div className="bg-gradient-to-br from-indigo-600 to-indigo-700 rounded-xl p-8 text-white text-center">
                      <h3 className="text-2xl font-bold mb-4">Consulta Especializada</h3>
                      <p className="mb-6">Análisis gratuito de su operación comercial</p>
                      <div className="space-y-4">
                        <button
                          onClick={handleConsultation}
                          className="w-full bg-white text-indigo-600 py-3 px-6 rounded-lg font-semibold hover:bg-gray-100 transition-colors flex items-center justify-center gap-2"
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
                        className="inline-flex items-center text-indigo-600 hover:text-indigo-700 font-semibold"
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

export default AduaneroServicePage;
