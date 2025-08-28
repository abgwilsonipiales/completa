import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  FaGavel, FaShieldAlt, FaUserTie, FaCalendarAlt, FaPhone, FaWhatsapp, 
  FaEnvelope, FaCheckCircle, FaStar, FaAward, FaClock, FaUsers,
  FaArrowRight, FaVideo, FaMapMarkerAlt, FaBalanceScale, FaEye, FaHandshake
} from 'react-icons/fa';
import toast from 'react-hot-toast';
import HelmetWrapper from '../Common/HelmetWrapper';

const PenalServicePage = () => {
  const [activeTab, setActiveTab] = useState('overview');

  const serviceDetails = {
    title: 'Derecho Penal',
    subtitle: 'Defensa Legal Especializada',
    description: 'Representación legal profesional en procesos penales con estrategias personalizadas y resultados efectivos.',
    price: 180,
    duration: '2-6 meses',
    successRate: '92%',
    cases: '150+',
    experience: '15+ años'
  };

  const services = [
    {
      title: 'Defensa en Delitos contra la Propiedad',
      description: 'Representación en casos de robo, hurto, estafa y otros delitos patrimoniales.',
      features: ['Análisis pericial', 'Estrategia de defensa', 'Negociación con fiscalía']
    },
    {
      title: 'Defensa en Delitos contra las Personas',
      description: 'Defensa especializada en homicidios, lesiones, violencia intrafamiliar.',
      features: ['Investigación privada', 'Peritajes médicos', 'Testigos expertos']
    },
    {
      title: 'Delitos Económicos y Financieros',
      description: 'Casos complejos de lavado de activos, corrupción, fraude financiero.',
      features: ['Análisis contable', 'Peritajes financieros', 'Colaboración eficaz']
    },
    {
      title: 'Audiencias y Juicios Penales',
      description: 'Representación integral en todas las etapas del proceso penal.',
      features: ['Preparación estratégica', 'Oralidad efectiva', 'Recursos legales']
    },
    {
      title: 'Medidas Alternativas',
      description: 'Gestión de medidas cautelares y alternativas a la prisión preventiva.',
      features: ['Sustitución de medidas', 'Fianzas y garantías', 'Supervisión judicial']
    },
    {
      title: 'Recursos de Impugnación',
      description: 'Apelaciones, casación y recursos extraordinarios de protección.',
      features: ['Análisis jurisprudencial', 'Argumentación técnica', 'Revisión de sentencias']
    }
  ];

  const processSteps = [
    {
      step: 1,
      title: 'Consulta Inicial',
      description: 'Evaluación gratuita del caso y análisis de viabilidad legal',
      duration: '1 día'
    },
    {
      step: 2,
      title: 'Investigación',
      description: 'Recopilación de evidencias y análisis del expediente',
      duration: '1-2 semanas'
    },
    {
      step: 3,
      title: 'Estrategia Legal',
      description: 'Desarrollo de la teoría del caso y planificación defensiva',
      duration: '3-5 días'
    },
    {
      step: 4,
      title: 'Representación',
      description: 'Actuación en audiencias y seguimiento procesal',
      duration: 'Todo el proceso'
    }
  ];

  const testimonials = [
    {
      name: 'María González',
      case: 'Caso de defensa penal',
      text: 'Excelente trabajo del Dr. Ipiales. Logró mi absolución en un caso complejo.',
      rating: 5
    },
    {
      name: 'Carlos Mendoza',
      case: 'Recurso de apelación',
      text: 'Profesional, dedicado y con gran conocimiento del derecho penal.',
      rating: 5
    },
    {
      name: 'Ana Rodríguez',
      case: 'Medidas cautelares',
      text: 'Gracias a su gestión obtuve medidas sustitutivas favorables.',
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
      title="Derecho Penal - Defensa Legal Especializada | Abg. Wilson Ipiales"
      description="Defensa penal profesional en Ecuador. Especialistas en delitos contra la propiedad, personas y económicos. Amplia experiencia en audiencias y juicios penales."
    >
      <div className="min-h-screen pt-16 bg-gray-50">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-red-900 via-red-800 to-red-700 text-white py-20">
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
                <FaGavel className="text-6xl text-red-300" />
              </div>
              <h1 className="text-5xl md:text-6xl font-bold mb-6">
                {serviceDetails.title}
              </h1>
              <p className="text-xl md:text-2xl mb-8 text-red-100 max-w-3xl mx-auto">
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
                      ? 'border-red-600 text-red-600'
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
                    Nuestros Servicios Penales
                  </h2>
                  <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                    Defensa integral y estratégica en todas las áreas del derecho penal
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
                            <FaCheckCircle className="text-red-500 mr-2 flex-shrink-0" />
                            <span className="text-gray-700">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  ))}
                </div>

                {/* Pricing Section */}
                <div className="bg-gradient-to-r from-red-600 to-red-700 rounded-2xl p-8 text-white text-center">
                  <h3 className="text-3xl font-bold mb-4">Honorarios Profesionales</h3>
                  <div className="text-5xl font-bold mb-2">${serviceDetails.price}</div>
                  <p className="text-red-100 mb-6">Honorarios desde (según complejidad del caso)</p>
                  <p className="text-red-100 mb-8">Duración estimada: {serviceDetails.duration}</p>
                  <div className="flex flex-col sm:flex-row justify-center gap-4">
                    <button
                      onClick={handleConsultation}
                      className="bg-white text-red-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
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
                    Metodología probada para obtener los mejores resultados en su defensa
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
                      <div className="flex-shrink-0 w-12 h-12 bg-red-600 text-white rounded-full flex items-center justify-center font-bold">
                        {step.step}
                      </div>
                      <div className="flex-1 bg-white rounded-lg p-6 shadow-md">
                        <div className="flex justify-between items-start mb-3">
                          <h3 className="text-xl font-bold text-gray-900">{step.title}</h3>
                          <span className="text-sm text-red-600 bg-red-50 px-3 py-1 rounded-full">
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
                    Testimonios reales de casos exitosos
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
                    ¿Necesita Defensa Penal?
                  </h2>
                  <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                    Contáctenos ahora para una consulta gratuita y evaluación de su caso
                  </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                  <div className="space-y-8">
                    <div className="bg-white rounded-xl shadow-lg p-8">
                      <h3 className="text-2xl font-bold text-gray-900 mb-6">Información de Contacto</h3>
                      <div className="space-y-4">
                        <div className="flex items-center">
                          <FaPhone className="text-red-600 mr-4" />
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

                    <div className="bg-red-50 rounded-xl p-8">
                      <h3 className="text-xl font-bold text-red-900 mb-4">Atención de Emergencia</h3>
                      <p className="text-red-700 mb-4">
                        Para casos urgentes fuera del horario de oficina, contáctenos por WhatsApp.
                      </p>
                      <div className="text-sm text-red-600">
                        <p>• Detenciones en flagrancia</p>
                        <p>• Audiencias de legalización</p>
                        <p>• Medidas urgentes</p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div className="bg-gradient-to-br from-red-600 to-red-700 rounded-xl p-8 text-white text-center">
                      <h3 className="text-2xl font-bold mb-4">Consulta Gratuita</h3>
                      <p className="mb-6">Evaluamos su caso sin costo y le brindamos una orientación inicial</p>
                      <div className="space-y-4">
                        <button
                          onClick={handleConsultation}
                          className="w-full bg-white text-red-600 py-3 px-6 rounded-lg font-semibold hover:bg-gray-100 transition-colors flex items-center justify-center gap-2"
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
                      <p className="text-gray-600 mb-4">¿Preguntas sobre otros servicios legales?</p>
                      <Link
                        to="/servicios"
                        className="inline-flex items-center text-red-600 hover:text-red-700 font-semibold"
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

export default PenalServicePage;
