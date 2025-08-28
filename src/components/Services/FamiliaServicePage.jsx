import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  FaHeart, FaUsers, FaChildCircle, FaCalendarAlt, FaPhone, FaWhatsapp, 
  FaEnvelope, FaCheckCircle, FaStar, FaAward, FaClock, FaHome,
  FaArrowRight, FaVideo, FaMapMarkerAlt, FaGavel, FaHandHoldingHeart, FaRing
} from 'react-icons/fa';
import toast from 'react-hot-toast';
import HelmetWrapper from '../Common/HelmetWrapper';

const FamiliaServicePage = () => {
  const [activeTab, setActiveTab] = useState('overview');

  const serviceDetails = {
    title: 'Derecho de Familia',
    subtitle: 'Protegemos lo que más Importa',
    description: 'Asesoría legal sensible y profesional en asuntos familiares, priorizando el bienestar de todos los involucrados.',
    price: 120,
    duration: '2-8 meses',
    successRate: '90%',
    cases: '300+',
    experience: '15+ años'
  };

  const services = [
    {
      title: 'Divorcios y Separaciones',
      description: 'Asesoría en divorcios consensuales y contenciosos con enfoque en soluciones amigables.',
      features: ['Divorcios de mutuo acuerdo', 'Divorcios contenciosos', 'Liquidación de sociedad conyugal']
    },
    {
      title: 'Pensiones Alimenticias',
      description: 'Fijación, modificación y cobro de pensiones alimenticias para menores y cónyuges.',
      features: ['Demandas de alimentos', 'Modificación de pensiones', 'Cobro ejecutivo de alimentos']
    },
    {
      title: 'Tenencia y Custodia',
      description: 'Determinación de tenencia y régimen de visitas priorizando el interés superior del menor.',
      features: ['Tenencia compartida', 'Régimen de visitas', 'Modificación de tenencia']
    },
    {
      title: 'Adopciones',
      description: 'Asesoría integral en procesos de adopción nacional e internacional.',
      features: ['Adopción de menores', 'Adopción de mayores', 'Trámites administrativos']
    },
    {
      title: 'Violencia Intrafamiliar',
      description: 'Protección legal contra violencia doméstica y medidas de protección.',
      features: ['Medidas de protección', 'Denuncias penales', 'Acompañamiento psicológico']
    },
    {
      title: 'Unión de Hecho',
      description: 'Reconocimiento y disolución de uniones de hecho y sus efectos patrimoniales.',
      features: ['Declaración de unión de hecho', 'Disolución de unión', 'Liquidación patrimonial']
    }
  ];

  const processSteps = [
    {
      step: 1,
      title: 'Consulta Confidencial',
      description: 'Evaluación sensible de la situación familiar y opciones legales',
      duration: '1 día'
    },
    {
      step: 2,
      title: 'Estrategia Familiar',
      description: 'Diseño de enfoque legal priorizando el bienestar familiar',
      duration: '3-5 días'
    },
    {
      step: 3,
      title: 'Mediación',
      description: 'Búsqueda de acuerdos amigables antes del litigio',
      duration: '2-4 semanas'
    },
    {
      step: 4,
      title: 'Representación Legal',
      description: 'Actuación procesal y seguimiento hasta la resolución',
      duration: 'Todo el proceso'
    }
  ];

  const testimonials = [
    {
      name: 'Patricia López',
      case: 'Divorcio consensual',
      text: 'Nos ayudó a llegar a un acuerdo justo para toda la familia. Muy profesional y empático.',
      rating: 5
    },
    {
      name: 'Carlos Mendoza',
      case: 'Pensión alimenticia',
      text: 'Logró establecer una pensión justa para mis hijos. Excelente trabajo.',
      rating: 5
    },
    {
      name: 'Ana Rodríguez',
      case: 'Tenencia de menores',
      text: 'Siempre pensó en el bienestar de mis hijos. Muy recomendado.',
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
      title="Derecho de Familia - Protección Familiar | Abg. Wilson Ipiales"
      description="Servicios legales familiares en Ecuador. Especialistas en divorcios, pensiones alimenticias, tenencia de menores y violencia intrafamiliar. Asesoría sensible y profesional."
    >
      <div className="min-h-screen pt-16 bg-gray-50">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-pink-900 via-pink-800 to-pink-700 text-white py-20">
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
                <FaHeart className="text-6xl text-pink-300" />
              </div>
              <h1 className="text-5xl md:text-6xl font-bold mb-6">
                {serviceDetails.title}
              </h1>
              <p className="text-xl md:text-2xl mb-8 text-pink-100 max-w-3xl mx-auto">
                {serviceDetails.description}
              </p>
              <div className="flex flex-wrap justify-center gap-4 mb-8">
                <div className="flex items-center bg-white/10 backdrop-blur-sm rounded-full px-6 py-3">
                  <FaAward className="text-yellow-400 mr-2" />
                  <span>{serviceDetails.successRate} casos exitosos</span>
                </div>
                <div className="flex items-center bg-white/10 backdrop-blur-sm rounded-full px-6 py-3">
                  <FaUsers className="text-green-400 mr-2" />
                  <span>{serviceDetails.cases} familias asesoradas</span>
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
                { id: 'overview', name: 'Servicios', icon: <FaHeart /> },
                { id: 'process', name: 'Proceso', icon: <FaClock /> },
                { id: 'testimonials', name: 'Testimonios', icon: <FaStar /> },
                { id: 'contact', name: 'Contacto', icon: <FaPhone /> }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 py-4 px-6 border-b-2 transition-colors ${
                    activeTab === tab.id
                      ? 'border-pink-600 text-pink-600'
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
                    Nuestros Servicios Familiares
                  </h2>
                  <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                    Protegemos sus derechos familiares con sensibilidad y profesionalismo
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
                            <FaCheckCircle className="text-pink-500 mr-2 flex-shrink-0" />
                            <span className="text-gray-700">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  ))}
                </div>

                {/* Pricing Section */}
                <div className="bg-gradient-to-r from-pink-600 to-pink-700 rounded-2xl p-8 text-white text-center">
                  <h3 className="text-3xl font-bold mb-4">Honorarios Profesionales</h3>
                  <div className="text-5xl font-bold mb-2">${serviceDetails.price}</div>
                  <p className="text-pink-100 mb-6">Honorarios desde (según caso)</p>
                  <p className="text-pink-100 mb-8">Duración estimada: {serviceDetails.duration}</p>
                  <div className="flex flex-col sm:flex-row justify-center gap-4">
                    <button
                      onClick={handleConsultation}
                      className="bg-white text-pink-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
                    >
                      Consulta Confidencial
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
                    Nuestro Proceso de Asesoría
                  </h2>
                  <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                    Enfoque sensible y profesional para resolver asuntos familiares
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
                      <div className="flex-shrink-0 w-12 h-12 bg-pink-600 text-white rounded-full flex items-center justify-center font-bold">
                        {step.step}
                      </div>
                      <div className="flex-1 bg-white rounded-lg p-6 shadow-md">
                        <div className="flex justify-between items-start mb-3">
                          <h3 className="text-xl font-bold text-gray-900">{step.title}</h3>
                          <span className="text-sm text-pink-600 bg-pink-50 px-3 py-1 rounded-full">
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
                    Lo que Dicen Nuestras Familias
                  </h2>
                  <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                    Testimonios de familias que hemos ayudado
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
                    ¿Necesita Asesoría Familiar?
                  </h2>
                  <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                    Contáctenos para una consulta confidencial y comprensiva
                  </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                  <div className="space-y-8">
                    <div className="bg-white rounded-xl shadow-lg p-8">
                      <h3 className="text-2xl font-bold text-gray-900 mb-6">Información de Contacto</h3>
                      <div className="space-y-4">
                        <div className="flex items-center">
                          <FaPhone className="text-pink-600 mr-4" />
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

                    <div className="bg-pink-50 rounded-xl p-8">
                      <h3 className="text-xl font-bold text-pink-900 mb-4">Atención Especializada</h3>
                      <p className="text-pink-700 mb-4">
                        Entendemos que los asuntos familiares requieren sensibilidad especial.
                      </p>
                      <div className="text-sm text-pink-600">
                        <p>• Consultas confidenciales</p>
                        <p>• Enfoque en soluciones amigables</p>
                        <p>• Prioridad al bienestar familiar</p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div className="bg-gradient-to-br from-pink-600 to-pink-700 rounded-xl p-8 text-white text-center">
                      <h3 className="text-2xl font-bold mb-4">Consulta Confidencial</h3>
                      <p className="mb-6">Evaluamos su situación familiar sin costo</p>
                      <div className="space-y-4">
                        <button
                          onClick={handleConsultation}
                          className="w-full bg-white text-pink-600 py-3 px-6 rounded-lg font-semibold hover:bg-gray-100 transition-colors flex items-center justify-center gap-2"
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
                      <p className="text-gray-600 mb-4">¿Consultas sobre otros servicios?</p>
                      <Link
                        to="/servicios"
                        className="inline-flex items-center text-pink-600 hover:text-pink-700 font-semibold"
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

export default FamiliaServicePage;
