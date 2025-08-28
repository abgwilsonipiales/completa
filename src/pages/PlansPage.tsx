import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  CheckIcon,
  StarIcon,
  ShieldCheckIcon,
  BookOpenIcon,
  PhoneIcon,
  ClockIcon,
  UserGroupIcon,
  CogIcon
} from '@heroicons/react/24/outline';

interface Plan {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  period: string;
  description: string;
  features: string[];
  isPopular?: boolean;
  isRecommended?: boolean;
  color: string;
  icon: React.ComponentType<any>;
}

const plans: Plan[] = [
  {
    id: 'basic',
    name: 'Básico',
    price: 29.99,
    period: 'mes',
    description: 'Perfecto para consultas legales básicas y asesoría inicial',
    features: [
      'Consultas básicas del Consejo de la Judicatura',
      'Consultas de servicios del SRI',
      'Sesiones básicas de asesoría legal (2 por mes)',
      'Acceso al Blog Legal con artículos actualizados',
      'Notificaciones de actualizaciones legales',
      'Soporte por email',
      'Acceso a formularios básicos'
    ],
    color: 'bg-gray-600',
    icon: BookOpenIcon
  },
  {
    id: 'intermediate',
    name: 'Intermedio',
    price: 49.99,
    originalPrice: 69.99,
    period: 'mes',
    description: 'Ideal para casos legales más complejos y asesoría continua',
    features: [
      'Todo del plan Básico',
      'Consultas de causas penales y civiles',
      'Consultas de multas de tránsito',
      'Sesiones avanzadas de asesoría legal (4 por mes)',
      'Acceso a cursos y eBooks legales premium',
      'Descuentos en servicios adicionales',
      'Acceso al Blog Legal con contenido exclusivo',
      'Soporte prioritario por WhatsApp',
      'Acceso a base de datos legal',
      'Formularios y documentos personalizados'
    ],
    isPopular: true,
    isRecommended: true,
    color: 'bg-blue-600',
    icon: ShieldCheckIcon
  },
  {
    id: 'premium',
    name: 'Premium',
    price: 99.99,
    period: 'mes',
    description: 'Solución completa para empresas y casos complejos',
    features: [
      'Todo del plan Intermedio',
      'Acceso ilimitado a todas las consultas disponibles',
      'Sesiones premium de asesoría legal (8 por mes)',
      'Acceso completo a biblioteca de cursos y eBooks',
      'NFTs y servicios Blockchain exclusivos',
      'Redacción ilimitada de certificados y documentos',
      'Prioridad en atención al cliente 24/7',
      'Acceso VIP al Blog Legal',
      'Consultoría empresarial especializada',
      'Gestión de casos complejos',
      'Representación legal en audiencias',
      'Soporte telefónico directo con el abogado'
    ],
    color: 'bg-purple-600',
    icon: StarIcon
  }
];

const PlanCard: React.FC<{ plan: Plan; onSelect: (plan: Plan) => void }> = ({ plan, onSelect }) => {
  const Icon = plan.icon;
  
  return (
    <div className={`relative bg-white rounded-2xl shadow-xl overflow-hidden ${
      plan.isPopular ? 'ring-2 ring-blue-500 scale-105' : ''
    }`}>
      {plan.isPopular && (
        <div className="absolute top-0 left-0 right-0 bg-blue-500 text-white text-center py-2 text-sm font-semibold">
          ⭐ Más Popular
        </div>
      )}
      
      {plan.isRecommended && (
        <div className="absolute top-0 right-0 bg-green-500 text-white px-3 py-1 text-xs font-semibold rounded-bl-lg">
          Recomendado
        </div>
      )}

      <div className="p-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className={`w-16 h-16 ${plan.color} rounded-full flex items-center justify-center mx-auto mb-4`}>
            <Icon className="w-8 h-8 text-white" />
          </div>
          <h3 className="text-2xl font-bold text-gray-800 mb-2">{plan.name}</h3>
          <p className="text-gray-600">{plan.description}</p>
        </div>

        {/* Precio */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-2">
            {plan.originalPrice && (
              <span className="text-2xl text-gray-400 line-through mr-3">
                ${plan.originalPrice}
              </span>
            )}
            <span className="text-4xl font-bold text-gray-800">
              ${plan.price}
            </span>
            <span className="text-gray-600 ml-2">/{plan.period}</span>
          </div>
          {plan.originalPrice && (
            <span className="text-sm text-green-600 font-medium">
              Ahorre ${plan.originalPrice - plan.price} por mes
            </span>
          )}
        </div>

        {/* Características */}
        <div className="mb-8">
          <ul className="space-y-3">
            {plan.features.map((feature, index) => (
              <li key={index} className="flex items-start">
                <CheckIcon className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                <span className="text-gray-700 text-sm">{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Botón de acción */}
        <button
          onClick={() => onSelect(plan)}
          className={`w-full py-4 px-6 rounded-lg font-semibold text-lg transition-colors ${
            plan.isPopular
              ? 'bg-blue-600 text-white hover:bg-blue-700'
              : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
          }`}
        >
          {plan.isPopular ? 'Comenzar Ahora' : 'Seleccionar Plan'}
        </button>
      </div>
    </div>
  );
};

const PlansPage: React.FC = () => {
  const [selectedPlan, setSelectedPlan] = useState<Plan | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [billingPeriod, setBillingPeriod] = useState<'monthly' | 'yearly'>('monthly');

  const handlePlanSelect = (plan: Plan) => {
    setSelectedPlan(plan);
    setShowModal(true);
  };

  const handleSubscribe = async () => {
    if (!selectedPlan) return;
    
    // Aquí iría la lógica de suscripción real
    console.log('Suscribiendo al plan:', selectedPlan.name);
    
    // Simular proceso de suscripción
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Redirigir al checkout o dashboard
    setShowModal(false);
    // Aquí podrías redirigir al usuario
  };

  const getYearlyDiscount = (plan: Plan) => {
    return Math.round((plan.price * 12) * 0.2); // 20% descuento anual
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Planes de Suscripción
          </h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto">
            Elija el plan que mejor se adapte a sus necesidades legales y obtenga 
            acceso a nuestros servicios de consultoría y asesoría continua.
          </p>
        </div>
      </section>

      {/* Período de facturación */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-gray-100 rounded-xl p-2 inline-flex">
            <button
              onClick={() => setBillingPeriod('monthly')}
              className={`px-6 py-3 rounded-lg font-medium transition-colors ${
                billingPeriod === 'monthly'
                  ? 'bg-white text-gray-800 shadow-sm'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              Facturación Mensual
            </button>
            <button
              onClick={() => setBillingPeriod('yearly')}
              className={`px-6 py-3 rounded-lg font-medium transition-colors ${
                billingPeriod === 'yearly'
                  ? 'bg-white text-gray-800 shadow-sm'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              Facturación Anual
              <span className="ml-2 bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">
                Ahorre 20%
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* Planes */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {plans.map((plan) => (
              <PlanCard
                key={plan.id}
                plan={plan}
                onSelect={handlePlanSelect}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Comparación de planes */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              Comparación Detallada de Planes
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Compare las características de cada plan para encontrar el que mejor se adapte a sus necesidades
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-gray-200">
                  <th className="text-left py-4 px-6 font-semibold text-gray-800">Característica</th>
                  {plans.map((plan) => (
                    <th key={plan.id} className="text-center py-4 px-6 font-semibold text-gray-800">
                      {plan.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="py-4 px-6 font-medium text-gray-700">Precio mensual</td>
                  {plans.map((plan) => (
                    <td key={plan.id} className="text-center py-4 px-6">
                      <span className="text-2xl font-bold text-gray-800">${plan.price}</span>
                      <span className="text-gray-500">/mes</span>
                    </td>
                  ))}
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="py-4 px-6 font-medium text-gray-700">Consultas legales</td>
                  {plans.map((plan) => (
                    <td key={plan.id} className="text-center py-4 px-6">
                      {plan.id === 'basic' ? '2 por mes' : plan.id === 'intermediate' ? '4 por mes' : 'Ilimitadas'}
                    </td>
                  ))}
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="py-4 px-6 font-medium text-gray-700">Soporte</td>
                  {plans.map((plan) => (
                    <td key={plan.id} className="text-center py-4 px-6">
                      {plan.id === 'basic' ? 'Email' : plan.id === 'intermediate' ? 'WhatsApp' : '24/7'}
                    </td>
                  ))}
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="py-4 px-6 font-medium text-gray-700">Cursos y eBooks</td>
                  {plans.map((plan) => (
                    <td key={plan.id} className="text-center py-4 px-6">
                      {plan.id === 'basic' ? 'Básicos' : plan.id === 'intermediate' ? 'Premium' : 'Completos'}
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              Preguntas Frecuentes
            </h2>
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">
                ¿Puedo cambiar de plan en cualquier momento?
              </h3>
              <p className="text-gray-600">
                Sí, puede cambiar su plan en cualquier momento. Los cambios se aplicarán en el próximo ciclo de facturación.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-lg">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">
                ¿Qué incluye la primera consulta gratuita?
              </h3>
              <p className="text-gray-600">
                La primera consulta incluye una evaluación inicial de su caso, análisis preliminar y orientación legal básica.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-lg">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">
                ¿Puedo cancelar mi suscripción?
              </h3>
              <p className="text-gray-600">
                Sí, puede cancelar su suscripción en cualquier momento sin penalizaciones. Tendrá acceso hasta el final del período facturado.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-blue-600 text-white py-20">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            ¿Listo para comenzar?
          </h2>
          <p className="text-xl mb-8">
            Elija su plan y comience a recibir asesoría legal profesional hoy mismo.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors"
            >
              Hablar con un Abogado
            </Link>
            <Link
              to="/services"
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-blue-600 transition-colors"
            >
              Ver Servicios
            </Link>
          </div>
        </div>
      </section>

      {/* Modal de suscripción */}
      {showModal && selectedPlan && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">
              Suscribirse al Plan {selectedPlan.name}
            </h3>
            
            <div className="mb-6">
              <p className="text-gray-600 mb-4">
                Está a punto de suscribirse al plan {selectedPlan.name} por ${selectedPlan.price}/{billingPeriod === 'monthly' ? 'mes' : 'año'}.
              </p>
              
              {billingPeriod === 'yearly' && (
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <p className="text-green-800 text-sm">
                    <strong>Ahorre ${getYearlyDiscount(selectedPlan)}</strong> con facturación anual
                  </p>
                </div>
              )}
            </div>

            <div className="flex space-x-4">
              <button
                onClick={() => setShowModal(false)}
                className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancelar
              </button>
              <button
                onClick={handleSubscribe}
                className="flex-1 bg-blue-600 text-white px-4 py-3 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Suscribirse
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PlansPage;
