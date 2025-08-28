import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  ShieldCheckIcon, 
  BuildingOfficeIcon, 
  UserGroupIcon, 
  CurrencyDollarIcon,
  TruckIcon,
  BriefcaseIcon,
  DocumentTextIcon,
  ScaleIcon
} from '@heroicons/react/24/outline';

interface Service {
  id: string;
  title: string;
  description: string;
  price: string;
  features: string[];
  icon: React.ComponentType<any>;
  category: string;
  slug: string;
  isPopular?: boolean;
}

const services: Service[] = [
  {
    id: '1',
    title: 'Derecho Penal',
    description: 'Defensa especializada en casos penales con más de 15 años de experiencia',
    price: 'Desde $500',
    features: [
      'Defensa en delitos contra la propiedad',
      'Representación en delitos de tránsito',
      'Defensa en delitos contra la integridad personal',
      'Recursos de apelación y casación',
      'Medidas alternativas a la prisión preventiva'
    ],
    icon: ShieldCheckIcon,
    category: 'Penal',
    slug: 'derecho-penal',
    isPopular: true
  },
  {
    id: '2',
    title: 'Derecho Civil',
    description: 'Resolución de conflictos civiles y patrimoniales',
    price: 'Desde $500',
    features: [
      'Juicios de cobro de deudas',
      'Litigios por incumplimiento de contratos',
      'Procesos de prescripción adquisitiva',
      'Reclamaciones por daños y perjuicios',
      'Cobro de pensiones alimenticias'
    ],
    icon: ScaleIcon,
    category: 'Civil',
    slug: 'derecho-civil'
  },
  {
    id: '3',
    title: 'Derecho Comercial',
    description: 'Asesoría legal para empresas, contratos y operaciones mercantiles',
    price: 'Desde $550',
    features: [
      'Constitución de compañías',
      'Contratos mercantiles',
      'Protección de propiedad intelectual',
      'Litigios comerciales',
      'Asesoría societaria permanente'
    ],
    icon: BuildingOfficeIcon,
    category: 'Comercial',
    slug: 'derecho-comercial'
  },
  {
    id: '4',
    title: 'Derecho de Tránsito',
    description: 'Asesoría y defensa en infracciones y accidentes de tránsito',
    price: 'Desde $400',
    features: [
      'Impugnación de multas',
      'Defensa en contravenciones',
      'Representación en accidentes de tránsito',
      'Recuperación de licencias',
      'Reclamaciones a aseguradoras'
    ],
    icon: TruckIcon,
    category: 'Tránsito',
    slug: 'derecho-transito'
  },
  {
    id: '5',
    title: 'Derecho Aduanero',
    description: 'Representación en trámites y litigios aduaneros',
    price: 'Desde $450',
    features: [
      'Liberación de mercancías retenidas',
      'Recursos administrativos aduaneros',
      'Clasificación arancelaria',
      'Regímenes aduaneros especiales',
      'Litigios por infracciones aduaneras'
    ],
    icon: DocumentTextIcon,
    category: 'Aduanero',
    slug: 'derecho-aduanero'
  },
  {
    id: '6',
    title: 'Derecho Laboral',
    description: 'Asesoría en relaciones laborales para empleadores y trabajadores',
    price: 'Desde $450',
    features: [
      'Demandas por despido intempestivo',
      'Reclamación de beneficios sociales',
      'Visto bueno y desahucio',
      'Contratos laborales',
      'Conflictos colectivos'
    ],
    icon: UserGroupIcon,
    category: 'Laboral',
    slug: 'derecho-laboral'
  },
  {
    id: '7',
    title: 'Cobro de Deudas',
    description: 'Gestión efectiva para recuperación de valores adeudados',
    price: 'Desde $350',
    features: [
      'Juicios ejecutivos',
      'Cobro de letras de cambio y pagarés',
      'Procedimientos monitorios',
      'Cobro de pensiones alimenticias',
      'Negociación de acuerdos de pago'
    ],
    icon: CurrencyDollarIcon,
    category: 'Cobro',
    slug: 'cobro-deudas'
  },
  {
    id: '8',
    title: 'Acciones Constitucionales',
    description: 'Protección de derechos fundamentales mediante garantías constitucionales',
    price: 'Desde $600',
    features: [
      'Acciones de protección',
      'Habeas corpus',
      'Habeas data',
      'Acciones de acceso a la información',
      'Medidas cautelares constitucionales'
    ],
    icon: BriefcaseIcon,
    category: 'Constitucional',
    slug: 'acciones-constitucionales'
  }
];

const categories = ['Todos', 'Penal', 'Civil', 'Comercial', 'Tránsito', 'Aduanero', 'Laboral', 'Cobro', 'Constitucional'];

const ServicesPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredServices = services.filter(service => {
    const matchesCategory = selectedCategory === 'Todos' || service.category === selectedCategory;
    const matchesSearch = service.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         service.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Nuestros Servicios Legales
          </h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto">
            Soluciones legales profesionales para todas sus necesidades. 
            Más de 15 años de experiencia defendiendo sus derechos.
          </p>
        </div>
      </section>

      {/* Filtros y búsqueda */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-6 items-center justify-between">
            {/* Búsqueda */}
            <div className="w-full md:w-96">
              <input
                type="text"
                placeholder="Buscar servicios..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Filtros por categoría */}
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    selectedCategory === category
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Servicios */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filteredServices.map((service) => {
              const Icon = service.icon;
              return (
                <div
                  key={service.id}
                  className={`bg-white rounded-xl shadow-lg overflow-hidden transition-transform hover:scale-105 ${
                    service.isPopular ? 'ring-2 ring-blue-500' : ''
                  }`}
                >
                  {service.isPopular && (
                    <div className="bg-blue-500 text-white text-center py-2 text-sm font-semibold">
                      Más Popular
                    </div>
                  )}
                  
                  <div className="p-6">
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
                        <Icon className="w-6 h-6 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-gray-800">{service.title}</h3>
                        <span className="text-sm text-gray-500">{service.category}</span>
                      </div>
                    </div>

                    <p className="text-gray-600 mb-4">{service.description}</p>
                    
                    <div className="mb-4">
                      <span className="text-2xl font-bold text-blue-600">{service.price}</span>
                    </div>

                    <ul className="space-y-2 mb-6">
                      {service.features.map((feature, index) => (
                        <li key={index} className="flex items-center text-sm text-gray-600">
                          <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                          {feature}
                        </li>
                      ))}
                    </ul>

                    <div className="space-y-3">
                      <Link
                        to={`/services/${service.slug}`}
                        className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg font-semibold text-center block hover:bg-blue-700 transition-colors"
                      >
                        Ver Detalles
                      </Link>
                      
                      <Link
                        to="/calendar"
                        className="w-full bg-white text-blue-600 py-3 px-4 rounded-lg font-semibold text-center block border-2 border-blue-600 hover:bg-blue-50 transition-colors"
                      >
                        Agendar Consulta
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {filteredServices.length === 0 && (
            <div className="text-center py-12">
              <h3 className="text-xl font-semibold text-gray-600 mb-2">
                No se encontraron servicios
              </h3>
              <p className="text-gray-500">
                Intente ajustar los filtros o términos de búsqueda
              </p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-blue-600 text-white py-20">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            ¿Necesita asesoría legal personalizada?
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

export default ServicesPage;
