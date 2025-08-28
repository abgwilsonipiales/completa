import React, { useState, useEffect, Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { HelmetProvider } from 'react-helmet-async';
import ErrorBoundary from './components/Common/ErrorBoundary';

// Essential Components - Direct imports for stability
import LoadingSpinner from './components/Common/LoadingSpinner';
import CompleteEcommerceSystem from './components/Ecommerce/CompleteEcommerceSystem';
import CheckoutSystem from './components/Ecommerce/CheckoutSystem';
import CompleteCalendarSystem from './components/Calendar/CompleteCalendarSystem';
import ConsultationSystem from './components/Consultations/ConsultationSystem';
import CompleteDashboard from './components/Admin/CompleteDashboard';
import ProductServiceManager from './components/Admin/ProductServiceManager';
import PenalServicePage from './components/Services/PenalServicePage';
import CivilServicePage from './components/Services/CivilServicePage';
import TransitoServicePage from './components/Services/TransitoServicePage';
import ComercialServicePage from './components/Services/ComercialServicePage';
import FamiliaServicePage from './components/Services/FamiliaServicePage';
import AduaneroServicePage from './components/Services/AduaneroServicePage';
import LaboralServicePage from "./components/Services/Laboral";

// Fallback components for missing pages
const SimplePage = ({ title }) => (
  <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
    <div className="text-center p-8 bg-white rounded-xl shadow-lg">
      <h1 className="text-3xl font-bold text-gray-800 mb-4">{title}</h1>
      <p className="text-gray-600">Página en construcción</p>
    </div>
  </div>
);

// Lazy loaded components with fallbacks
const Home = lazy(() => import('./pages/Home').catch(() => ({ default: () => <SimplePage title="Inicio" /> })));
const About = lazy(() => import('./pages/About').catch(() => ({ default: () => <SimplePage title="Nosotros" /> })));
const Contact = lazy(() => import('./pages/Contact').catch(() => ({ default: () => <SimplePage title="Contacto" /> })));
const ProfessionalServices = lazy(() => import('./pages/ProfessionalServices').catch(() => ({ default: () => <SimplePage title="Servicios" /> })));
const ProfessionalBlog = lazy(() => import('./pages/ProfessionalBlog').catch(() => ({ default: () => <SimplePage title="Blog" /> })));
const ComprehensiveClientDashboard = lazy(() => import('./pages/ComprehensiveClientDashboard').catch(() => ({ default: () => <SimplePage title="Dashboard Cliente" /> })));
const ComprehensiveForum = lazy(() => import('./pages/ComprehensiveForum').catch(() => ({ default: () => <SimplePage title="Foro" /> })));
const ComprehensiveNavbar = lazy(() => import('./components/Navigation/ComprehensiveNavbar').catch(() => ({ default: () => <nav className="bg-white shadow-md p-4"><h1>Navegación</h1></nav> })));
const Footer = lazy(() => import('./components/Footer').catch(() => ({ default: () => <footer className="bg-gray-800 text-white p-4 text-center">© 2024 Legal Platform</footer> })));

// Auth & Context
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';

function App() {
  const [loading, setLoading] = useState(false);
  const [appReady, setAppReady] = useState(true);

  useEffect(() => {
    const initializeApp = async () => {
      try {
        const savedTheme = localStorage.getItem('theme') || 'light';
        document.documentElement.setAttribute('data-theme', savedTheme);
        setAppReady(true);
      } catch (error) {
        console.error('App initialization error:', error);
        setAppReady(true);
      }
    };

    initializeApp();
  }, []);

  const NotFoundPage = () => (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="text-center p-8 bg-white rounded-xl shadow-lg">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">404</h1>
        <p className="text-gray-600">Página no encontrada</p>
        <button 
          onClick={() => window.location.href = '/'}
          className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
        >
          Ir al Inicio
        </button>
      </div>
    </div>
  );

  if (loading) {
    return <LoadingSpinner fullScreen={true} message="Cargando aplicación..." />;
  }

  return (
    <HelmetProvider>
      <AuthProvider>
        <CartProvider>
          <Router>
            <div className="App min-h-screen bg-gray-50">
              <Suspense fallback={<div className="bg-white shadow-md p-4">Cargando navegación...</div>}>
                <ComprehensiveNavbar />
              </Suspense>
              
              <main>
                <ErrorBoundary>
                  <Suspense fallback={<LoadingSpinner message="Cargando página..." />}>
                    <Routes>
                      {/* Public Routes */}
                      <Route path="/" element={<Home />} />
                      <Route path="/home" element={<Navigate to="/" replace />} />
                      <Route path="/about" element={<About />} />
                      <Route path="/contact" element={<Contact />} />
                      
                      {/* Services & Legal Routes */}
                      <Route path="/services" element={<ProfessionalServices />} />
                      <Route path="/servicios" element={<ProfessionalServices />} />
                      <Route path="/servicios/penal" element={<PenalServicePage />} />
                      <Route path="/servicios/civil" element={<CivilServicePage />} />
                      <Route path="/servicios/transito" element={<TransitoServicePage />} />
                      <Route path="/servicios/comercial" element={<ComercialServicePage />} />
                      <Route path="/servicios/familia" element={<FamiliaServicePage />} />
                      <Route path="/servicios/aduanero" element={<AduaneroServicePage />} />
                      <Route path="/servicios/aduanas" element={<AduaneroServicePage />} />
                      <Route path="/servicios/laboral" element={<LaboralServicePage />} />
                      
                      {/* Consultation System */}
                      <Route path="/consultas" element={<ConsultationSystem />} />
                      <Route path="/agendar" element={<CompleteCalendarSystem />} />
                      <Route path="/calendar" element={<CompleteCalendarSystem />} />
                      
                      {/* Ecommerce & Shop */}
                      <Route path="/shop" element={<CompleteEcommerceSystem />} />
                      <Route path="/tienda" element={<CompleteEcommerceSystem />} />
                      <Route path="/productos" element={<CompleteEcommerceSystem />} />
                      <Route path="/courses" element={<CompleteEcommerceSystem />} />
                      <Route path="/ebooks" element={<CompleteEcommerceSystem />} />
                      <Route path="/checkout" element={<CheckoutSystem />} />
                      
                      {/* Content & Community */}
                      <Route path="/blog" element={<ProfessionalBlog />} />
                      <Route path="/forum" element={<ComprehensiveForum />} />
                      
                      {/* Client Dashboard Routes */}
                      <Route path="/dashboard" element={<ComprehensiveClientDashboard />} />
                      <Route path="/dashboard/*" element={<ComprehensiveClientDashboard />} />
                      
                      {/* Admin Dashboard Routes */}
                      <Route path="/admin" element={<CompleteDashboard />} />
                      <Route path="/admin/dashboard" element={<CompleteDashboard />} />
                      <Route path="/admin/products" element={<ProductServiceManager />} />
                      
                      {/* Error Handling */}
                      <Route path="*" element={<NotFoundPage />} />
                    </Routes>
                  </Suspense>
                </ErrorBoundary>
              </main>
              
              <Suspense fallback={<div className="bg-gray-800 text-white p-4 text-center">Cargando footer...</div>}>
                <Footer />
              </Suspense>
            
              <Toaster
                position="top-right"
                toastOptions={{
                  duration: 4000,
                  style: {
                    background: '#363636',
                    color: '#fff',
                  },
                }}
              />
            </div>
          </Router>
        </CartProvider>
      </AuthProvider>
    </HelmetProvider>
  );
}

export default App;
