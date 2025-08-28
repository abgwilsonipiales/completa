import React from 'react';
import { Link } from 'react-router-dom';
import { HomeIcon, ArrowLeftIcon, PhoneIcon, EnvelopeIcon } from '@heroicons/react/24/outline';

const NotFoundPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50 flex items-center justify-center px-4">
      <div className="max-w-2xl mx-auto text-center">
        {/* Logo o imagen del abogado */}
        <div className="mb-8">
          <div className="w-24 h-24 mx-auto bg-blue-600 rounded-full flex items-center justify-center mb-4">
            <span className="text-white text-2xl font-bold">WI</span>
          </div>
          <h1 className="text-6xl font-bold text-gray-800 mb-4">404</h1>
        </div>

        {/* Mensaje principal */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            Página No Encontrada
          </h2>
          <p className="text-lg text-gray-600 mb-6">
            Lo sentimos, la página que está buscando no existe o ha sido movida. 
            Nuestro equipo legal está investigando este caso.
          </p>
        </div>

        {/* Acciones */}
        <div className="space-y-4 mb-8">
          <Link
            to="/"
            className="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
          >
            <HomeIcon className="w-5 h-5 mr-2" />
            Volver al Inicio
          </Link>
          
          <Link
            to="/services"
            className="inline-flex items-center px-6 py-3 bg-white text-blue-600 font-semibold rounded-lg border-2 border-blue-600 hover:bg-blue-50 transition-colors ml-4"
          >
            <ArrowLeftIcon className="w-5 h-5 mr-2" />
            Ver Servicios
          </Link>
        </div>

        {/* Información de contacto */}
        <div className="bg-white rounded-xl p-6 shadow-lg">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">
            ¿Necesita ayuda legal?
          </h3>
          <div className="space-y-3">
            <div className="flex items-center justify-center text-gray-600">
              <PhoneIcon className="w-5 h-5 mr-2 text-blue-600" />
              <span>+593 988 835 269</span>
            </div>
            <div className="flex items-center justify-center text-gray-600">
              <EnvelopeIcon className="w-5 h-5 mr-2 text-blue-600" />
              <span>alexip2@hotmail.com</span>
            </div>
          </div>
          <p className="text-sm text-gray-500 mt-4">
            Estamos disponibles para ayudarle con sus consultas legales
          </p>
        </div>

        {/* Enlaces útiles */}
        <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
          <Link to="/services" className="text-blue-600 hover:text-blue-800 text-sm">
            Servicios
          </Link>
          <Link to="/blog" className="text-blue-600 hover:text-blue-800 text-sm">
            Blog Legal
          </Link>
          <Link to="/contact" className="text-blue-600 hover:text-blue-800 text-sm">
            Contacto
          </Link>
          <Link to="/about" className="text-blue-600 hover:text-blue-800 text-sm">
            Sobre Nosotros
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFoundPage;
