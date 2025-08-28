import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  ShieldCheckIcon, 
  BuildingOfficeIcon, 
  UserGroupIcon, 
  CurrencyDollarIcon,
  TruckIcon,
  BriefcaseIcon,
  DocumentTextIcon,
  ScaleIcon,
  ClockIcon,
  CheckCircleIcon,
  PhoneIcon,
  EnvelopeIcon,
  MapPinIcon,
  StarIcon
} from '@heroicons/react/24/outline';

interface Service {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  price: string;
  duration: string;
  features: string[];
  icon: React.ComponentType<any>;
  category: string;
  slug: string;
  isPopular?: boolean;
  process: string[];
  testimonials: {
    name: string;
    role: string;
    content: string;
    rating: number;
    date: string;
  }[];
}

const servicesData: { [key: string]: Service } = {
  'derecho-penal': {
    id: '1',
    title: 'Derecho Penal',
    description: 'Defensa especializada en casos penales con más de 15 años de experiencia',
    longDescription: 'Ofrecemos defensa legal integral en todos los tipos de delitos penales, desde la fase de investigación hasta la sentencia definitiva. Nuestro equipo cuenta con amplia experiencia en derecho penal ecuatoriano y está comprometido con la protección de sus derechos fundamentales.',
    price: 'Desde $500',
    duration: '1-3 meses según complejidad',
    features: [
      'Defensa en delitos contra la propiedad',
      'Representación en delitos de tránsito',
      'Defensa en delitos contra la integridad personal',
      'Recursos de apelación y casación',
      'Medidas alternativas a la prisión preventiva',
      'Análisis exhaustivo de pruebas',
      'Estrategia de defensa personalizada',
      'Representación en todas las audiencias'
    ],
    icon: ShieldCheckIcon,
    category: 'Penal',
    slug: 'derecho-penal',
    isPopular: true,
    process: [
      'Evaluación inicial del caso y análisis de pruebas',
      'Elaboración de estrategia de defensa personalizada',
      'Representación en audiencias preliminares',
      'Gestión de medidas cautelares',
      'Preparación y presentación de recursos',
      'Seguimiento hasta la resolución final'
    ],
    testimonials: [
      {
        name: 'Carlos Rodríguez',
        role: 'Empresario',
        content: 'El Dr. Wilson me defendió en un caso penal complejo y logró mi absolución. Su conocimiento y estrategia fueron fundamentales.',
        rating: 5,
        date: '2024-01-15'
      },
      {
        name: 'María González',
        role: 'Profesional',
        content: 'Excelente defensa en mi caso. El Dr. Wilson demostró gran profesionalismo y conocimiento del derecho penal.',
        rating: 5,
        date: '2024-02-20'
      }
    ]
  },
  'derecho-civil': {
    id: '2',
    title: 'Derecho Civil',
    description: 'Resolución de conflictos civiles y patrimoniales',
    longDescription: 'Especialistas en derecho civil ecuatoriano, ofrecemos asesoría y representación legal en litigios civiles, contratos, responsabilidad civil y derecho de propiedad. Nuestro objetivo es resolver sus conflictos de manera eficiente y justa.',
    price: 'Desde $500',
    duration: '2-6 meses según complejidad',
    features: [
      'Juicios de cobro de deudas',
      'Litigios por incumplimiento de contratos',
      'Procesos de prescripción adquisitiva',
      'Reclamaciones por daños y perjuicios',
      'Cobro de pensiones alimenticias',
      'Contratos civiles y comerciales',
      'Responsabilidad civil extracontractual',
      'Derecho de propiedad y posesión'
    ],
    icon: ScaleIcon,
    category: 'Civil',
    slug: 'derecho-civil',
    process: [
      'Análisis del conflicto y documentación',
      'Evaluación de opciones legales disponibles',
      'Elaboración de estrategia de litigio',
      'Representación en audiencias y juicios',
      'Negociación de acuerdos extrajudiciales',
      'Ejecución de sentencias favorables'
    ],
    testimonials: [
      {
        name: 'Ana Martínez',
        role: 'Propietaria',
        content: 'El Dr. Wilson resolvió mi conflicto de propiedad de manera eficiente. Muy profesional y conocedor del derecho civil.',
        rating: 5,
        date: '2024-01-10'
      }
    ]
  },
  'derecho-comercial': {
    id: '3',
    title: 'Derecho Comercial',
    description: 'Asesoría legal para empresas, contratos y operaciones mercantiles',
    longDescription: 'Ofrecemos asesoría legal integral para empresas, desde la constitución hasta la resolución de litigios comerciales. Nuestro equipo conoce las necesidades del sector empresarial y proporciona soluciones prácticas y efectivas.',
    price: 'Desde $550',
    duration: '1-4 meses según complejidad',
    features: [
      'Constitución de compañías',
      'Contratos mercantiles',
      'Protección de propiedad intelectual',
      'Litigios comerciales',
      'Asesoría societaria permanente',
      'Fusión y adquisición de empresas',
      'Derecho bancario y financiero',
      'Compliance y gobierno corporativo'
    ],
    icon: BuildingOfficeIcon,
    category: 'Comercial',
    slug: 'derecho-comercial',
    process: [
      'Análisis de la situación empresarial',
      'Elaboración de estrategia legal comercial',
      'Preparación de documentación legal',
      'Representación en negociaciones',
      'Gestión de litigios comerciales',
      'Asesoría continua post-resolución'
    ],
    testimonials: [
      {
        name: 'Luis Fernández',
        role: 'Director Ejecutivo',
        content: 'Excelente asesoría en derecho comercial. El Dr. Wilson nos ayudó a estructurar nuestra empresa correctamente.',
        rating: 5,
        date: '2024-03-01'
      }
    ]
  },
  'derecho-transito': {
    id: '4',
    title: 'Derecho de Tránsito',
    description: 'Asesoría y defensa en infracciones y accidentes de tránsito',
    longDescription: 'Especialistas en derecho de tránsito, ofrecemos defensa legal en infracciones, multas y accidentes de tránsito. Nuestro objetivo es proteger sus derechos y minimizar las consecuencias legales.',
    price: 'Desde $400',
    duration: '1-2 meses',
    features: [
      'Impugnación de multas',
      'Defensa en contravenciones',
      'Representación en accidentes de tránsito',
      'Recuperación de licencias',
      'Reclamaciones a aseguradoras',
      'Defensa en procesos administrativos',
      'Asesoría en seguros de tránsito',
      'Gestión de daños y perjuicios'
    ],
    icon: TruckIcon,
    category: 'Tránsito',
    slug: 'derecho-transito',
    process: [
      'Revisión de la infracción o accidente',
      'Análisis de la documentación disponible',
      'Elaboración de estrategia de defensa',
      'Representación en audiencias',
      'Negociación con autoridades',
      'Seguimiento hasta resolución'
    ],
    testimonials: [
      {
        name: 'Roberto Silva',
        role: 'Conductor',
        content: 'El Dr. Wilson me ayudó a resolver mi multa de tránsito de manera rápida y económica. Muy recomendado.',
        rating: 5,
        date: '2024-02-15'
      }
    ]
  }
};

const ServiceDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [service, setService] = useState<Service | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id && servicesData[id]) {
      setService(servicesData[id]);
    }
    setLoading(false);
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Cargando servicio...</p>
        </div>
      </div>
    );
  }

  if (!service) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">Servicio no encontrado</h1>
          <Link to="/services" className="text-blue-600 hover:text-blue-800">
            Volver a servicios
          </Link>
        </div>
      </div>
    );
  }

  const Icon = service.icon;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center mb-6">
            <div className="w-16 h-16 bg-white bg-opacity-20 rounded-lg flex items-center justify-center mr-6">
              <Icon className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-4xl md:text-6xl font-bold">{service.title}</h1>
              <p className="text-xl md:text-2xl text-blue-100">{service.category}</p>
            </div>
          </div>
          <p className="text-xl max-w-3xl">{service.longDescription}</p>
        </div>
      </section>

      {/* Información del servicio */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Columna principal */}
            <div className="lg:col-span-2 space-y-8">
              {/* Descripción */}
              <div className="bg-white rounded-xl p-8 shadow-lg">
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Descripción del Servicio</h2>
                <p className="text-gray-600 leading-relaxed">{service.longDescription}</p>
              </div>

              {/* Características */}
              <div className="bg-white rounded-xl p-8 shadow-lg">
                <h2 className="text-2xl font-bold text-gray-800 mb-6">Características del Servicio</h2>
                <div className="grid md:grid-cols-2 gap-4">
                  {service.features.map((feature, index) => (
                    <div key={index} className="flex items-start">
                      <CheckCircleIcon className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Proceso */}
              <div className="bg-white rounded-xl p-8 shadow-lg">
                <h2 className="text-2xl font-bold text-gray-800 mb-6">Nuestro Proceso</h2>
                <div className="space-y-4">
                  {service.process.map((step, index) => (
                    <div key={index} className="flex items-start">
                      <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold mr-4 flex-shrink-0">
                        {index + 1}
                      </div>
                      <span className="text-gray-700">{step}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Testimonios */}
              {service.testimonials.length > 0 && (
                <div className="bg-white rounded-xl p-8 shadow-lg">
                  <h2 className="text-2xl font-bold text-gray-800 mb-6">Testimonios de Clientes</h2>
                  <div className="space-y-6">
                    {service.testimonials.map((testimonial, index) => (
                      <div key={index} className="border-l-4 border-blue-600 pl-6">
                        <div className="flex items-center mb-2">
                          <div className="flex text-yellow-400">
                            {[...Array(testimonial.rating)].map((_, i) => (
                              <StarIcon key={i} className="w-5 h-5 fill-current" />
                            ))}
                          </div>
                        </div>
                        <p className="text-gray-700 italic mb-3">"{testimonial.content}"</p>
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-semibold text-gray-800">{testimonial.name}</p>
                            <p className="text-sm text-gray-500">{testimonial.role}</p>
                          </div>
                          <span className="text-sm text-gray-400">{testimonial.date}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Tarjeta de precio */}
              <div className="bg-white rounded-xl p-6 shadow-lg">
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">Precio</h3>
                  <div className="text-4xl font-bold text-blue-600 mb-2">{service.price}</div>
                  <div className="flex items-center justify-center text-gray-600">
                    <ClockIcon className="w-5 h-5 mr-2" />
                    <span>{service.duration}</span>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <Link
                    to="/calendar"
                    className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg font-semibold text-center block hover:bg-blue-700 transition-colors"
                  >
                    Agendar Consulta
                  </Link>
                  
                  <Link
                    to="/contact"
                    className="w-full bg-white text-blue-600 py-3 px-4 rounded-lg font-semibold text-center block border-2 border-blue-600 hover:bg-blue-50 transition-colors"
                  >
                    Contactar Abogado
                  </Link>
                </div>
              </div>

              {/* Información de contacto */}
              <div className="bg-white rounded-xl p-6 shadow-lg">
                <h3 className="text-xl font-semibold text-gray-800 mb-4">Información de Contacto</h3>
                <div className="space-y-3">
                  <div className="flex items-center text-gray-600">
                    <PhoneIcon className="w-5 h-5 mr-3 text-blue-600" />
                    <span>+593 988 835 269</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <EnvelopeIcon className="w-5 h-5 mr-3 text-blue-600" />
                    <span>alexip2@hotmail.com</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <MapPinIcon className="w-5 h-5 mr-3 text-blue-600" />
                    <span>Ibarra, Ecuador</span>
                  </div>
                </div>
              </div>

              {/* Servicios relacionados */}
              <div className="bg-white rounded-xl p-6 shadow-lg">
                <h3 className="text-xl font-semibold text-gray-800 mb-4">Servicios Relacionados</h3>
                <div className="space-y-2">
                  {Object.values(servicesData)
                    .filter(s => s.id !== service.id)
                    .slice(0, 3)
                    .map((relatedService) => (
                      <Link
                        key={relatedService.id}
                        to={`/services/${relatedService.slug}`}
                        className="block text-blue-600 hover:text-blue-800 text-sm py-2 border-b border-gray-100 last:border-b-0"
                      >
                        {relatedService.title}
                      </Link>
                    ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-blue-600 text-white py-20">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            ¿Necesita asesoría en {service.title}?
          </h2>
          <p className="text-xl mb-8">
            Nuestro equipo está listo para ayudarle con su caso. 
            Primera consulta gratuita.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/calendar"
              className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors"
            >
              Agendar Consulta Gratuita
            </Link>
            <Link
              to="/contact"
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-blue-600 transition-colors"
            >
              Contactar Ahora
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServiceDetailPage;