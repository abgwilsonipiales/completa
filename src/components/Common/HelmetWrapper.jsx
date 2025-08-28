/**
 * HelmetWrapper.jsx - Componente envolvente seguro para react-helmet-async
 * 
 * Este componente soluciona los problemas de "TypeError: e is undefined" en Cloudflare Workers
 * proporcionando una interfaz segura para react-helmet-async.
 * 
 * Versión mejorada para prevenir errores en Workers sin React disponible
 */
import React, { useState, useEffect } from 'react';

// Componente de respaldo que actualiza directamente el document
const DocumentHelmet = ({ title, description, children }) => {
  useEffect(() => {
    if (typeof document !== 'undefined') {
      // Actualizar título
      if (title) {
        document.title = title;
      }
      
      // Actualizar meta description
      if (description) {
        let metaDesc = document.querySelector('meta[name="description"]');
        if (!metaDesc) {
          metaDesc = document.createElement('meta');
          metaDesc.setAttribute('name', 'description');
          document.head.appendChild(metaDesc);
        }
        metaDesc.setAttribute('content', description);
      }
    }
  }, [title, description]);

  return <>{children}</>;
};

// Estado para controlar qué componente usar
let HelmetComponent = DocumentHelmet;
let isHelmetLoaded = false;

// Intentar cargar react-helmet-async de forma segura
const loadHelmet = async () => {
  if (isHelmetLoaded) return HelmetComponent;
  
  try {
    // Solo intentar cargar en entorno del navegador
    if (typeof window === 'undefined') {
      return DocumentHelmet;
    }

    const { Helmet } = await import('react-helmet-async');
    HelmetComponent = Helmet;
    isHelmetLoaded = true;
    return Helmet;
  } catch (error) {
    console.warn('No se pudo cargar react-helmet-async, usando fallback:', error.message);
    HelmetComponent = DocumentHelmet;
    isHelmetLoaded = true;
    return DocumentHelmet;
  }
};

/**
 * HelmetWrapper - Wrapper seguro para Helmet que previene errores en Cloudflare Workers
 */
const HelmetWrapper = ({ title, description, image, url, children }) => {
  const [CurrentHelmet, setCurrentHelmet] = useState(DocumentHelmet);
  
  useEffect(() => {
    // Cargar el componente Helmet apropiado
    loadHelmet().then(setCurrentHelmet);
  }, []);
  
  // Verificamos si estamos en un entorno donde podría fallar
  const isBrowser = typeof window !== 'undefined';
  const isSafeEnvironment = isBrowser && typeof document !== 'undefined';
  
  // Si no estamos en un entorno seguro, usar fallback
  if (!isSafeEnvironment) {
    return <DocumentHelmet title={title} description={description}>{children}</DocumentHelmet>;
  }
  
  try {
    // Si es DocumentHelmet, no necesitamos todos los meta tags complejos
    if (CurrentHelmet === DocumentHelmet) {
      return <CurrentHelmet title={title} description={description}>{children}</CurrentHelmet>;
    }
    
    // Si es react-helmet-async, usar funcionalidad completa
    return (
      <CurrentHelmet>
        {title && <title>{title}</title>}
        {description && <meta name="description" content={description} />}
        
        {/* Open Graph / Facebook */}
        {title && <meta property="og:title" content={title} />}
        {description && <meta property="og:description" content={description} />}
        {url && <meta property="og:url" content={url} />}
        {image && <meta property="og:image" content={image} />}
        
        {/* Twitter */}
        {title && <meta name="twitter:title" content={title} />}
        {description && <meta name="twitter:description" content={description} />}
        {image && <meta name="twitter:image" content={image} />}
        {image && <meta name="twitter:card" content="summary_large_image" />}
        
        {/* Metatags para SEO básico */}
        <meta property="og:type" content="website" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="robots" content="index, follow" />
        <meta name="author" content="Abg. Wilson Alexander Ipiales Guerrón" />
        
        {children}
      </CurrentHelmet>
    );
  } catch (error) {
    console.error('Error en HelmetWrapper, usando fallback:', error);
    return <DocumentHelmet title={title} description={description}>{children}</DocumentHelmet>;
  }
};

export default HelmetWrapper;
