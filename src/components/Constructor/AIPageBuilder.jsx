import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FaRobot, FaWand, FaSave, FaEye, FaCode, FaImage, FaFont, 
  FaLayerGroup, FaPalette, FaUndo, FaRedo, FaDownload, FaUpload,
  FaPlus, FaTrash, FaEdit, FaCopy, FaExpand, FaMobile, FaDesktop
} from 'react-icons/fa';
import { toast } from 'react-hot-toast';
import { useAuth } from '../../context/AuthContext';
import HelmetWrapper from '../Common/HelmetWrapper';

const AIPageBuilder = () => {
  const { user } = useAuth();
  const [currentPage, setCurrentPage] = useState({
    id: null,
    title: 'Nueva Página',
    elements: [],
    theme: 'professional',
    layout: 'landing'
  });
  
  const [aiPrompt, setAiPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [selectedElement, setSelectedElement] = useState(null);
  const [viewMode, setViewMode] = useState('desktop'); // desktop, tablet, mobile
  const [history, setHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  
  const [availableTemplates] = useState([
    {
      id: 'legal-landing',
      name: 'Landing Legal',
      preview: '/templates/legal-landing.jpg',
      elements: [
        { type: 'header', content: 'Servicios Legales Profesionales' },
        { type: 'hero', content: 'Consultas legales con IA y abogados expertos' },
        { type: 'services', content: 'Servicios destacados' },
        { type: 'testimonials', content: 'Testimonios de clientes' },
        { type: 'contact', content: 'Formulario de contacto' }
      ]
    },
    {
      id: 'blog-template',
      name: 'Blog Profesional',
      preview: '/templates/blog-template.jpg',
      elements: [
        { type: 'header', content: 'Blog Legal' },
        { type: 'featured-post', content: 'Artículo destacado' },
        { type: 'post-grid', content: 'Listado de artículos' },
        { type: 'sidebar', content: 'Categorías y archivos' }
      ]
    },
    {
      id: 'ecommerce-store',
      name: 'Tienda Digital',
      preview: '/templates/ecommerce-store.jpg',
      elements: [
        { type: 'header', content: 'Tienda Legal' },
        { type: 'product-hero', content: 'Producto destacado' },
        { type: 'product-grid', content: 'Catálogo de productos' },
        { type: 'cart-widget', content: 'Carrito de compras' }
      ]
    }
  ]);

  const [elementTypes] = useState([
    { 
      type: 'text', 
      name: 'Texto', 
      icon: <FaFont />, 
      template: { content: 'Nuevo texto', fontSize: '16px', color: '#333' }
    },
    { 
      type: 'heading', 
      name: 'Título', 
      icon: <FaFont />, 
      template: { content: 'Nuevo Título', fontSize: '32px', fontWeight: 'bold' }
    },
    { 
      type: 'image', 
      name: 'Imagen', 
      icon: <FaImage />, 
      template: { src: '/placeholder-image.jpg', alt: 'Imagen', width: '100%' }
    },
    { 
      type: 'button', 
      name: 'Botón', 
      icon: <FaLayerGroup />, 
      template: { content: 'Hacer Click', style: 'primary', link: '#' }
    },
    { 
      type: 'form', 
      name: 'Formulario', 
      icon: <FaLayerGroup />, 
      template: { fields: ['name', 'email'], action: '/submit' }
    },
    { 
      type: 'video', 
      name: 'Video', 
      icon: <FaLayerGroup />, 
      template: { src: '', autoplay: false, controls: true }
    }
  ]);

  // AI Page Generation
  const generatePageWithAI = async () => {
    if (!aiPrompt.trim()) {
      toast.error('Describe qué tipo de página quieres crear');
      return;
    }

    setIsGenerating(true);
    
    try {
      // Simulated AI generation - replace with real AI API
      const aiResponse = await simulateAIGeneration(aiPrompt);
      
      const newPage = {
        ...currentPage,
        title: aiResponse.title,
        elements: aiResponse.elements,
        theme: aiResponse.theme
      };
      
      setCurrentPage(newPage);
      addToHistory(newPage);
      toast.success('Página generada exitosamente con IA');
      
    } catch (error) {
      console.error('Error generating page:', error);
      toast.error('Error al generar la página con IA');
    } finally {
      setIsGenerating(false);
    }
  };

  // Simulate AI generation (replace with real OpenRouter/API call)
  const simulateAIGeneration = async (prompt) => {
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const templates = {
      'landing': {
        title: 'Landing Page Generada',
        theme: 'professional',
        elements: [
          {
            id: 'hero-' + Date.now(),
            type: 'hero',
            content: 'Servicios Legales Profesionales',
            style: { background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }
          },
          {
            id: 'services-' + Date.now(),
            type: 'services',
            content: 'Nuestros Servicios',
            items: ['Consultas Legales', 'Representación Legal', 'Documentos Legales']
          },
          {
            id: 'contact-' + Date.now(),
            type: 'contact',
            content: 'Contáctanos',
            fields: ['name', 'email', 'message']
          }
        ]
      },
      'blog': {
        title: 'Blog Generado',
        theme: 'minimal',
        elements: [
          {
            id: 'header-' + Date.now(),
            type: 'header',
            content: 'Blog Legal'
          },
          {
            id: 'posts-' + Date.now(),
            type: 'post-grid',
            content: 'Artículos Recientes'
          }
        ]
      }
    };

    // Simple AI logic based on prompt keywords
    if (prompt.toLowerCase().includes('blog')) {
      return templates.blog;
    }
    
    return templates.landing;
  };

  // Element Management
  const addElement = (elementType) => {
    const newElement = {
      id: elementType.type + '-' + Date.now(),
      ...elementType.template,
      type: elementType.type
    };
    
    const updatedPage = {
      ...currentPage,
      elements: [...currentPage.elements, newElement]
    };
    
    setCurrentPage(updatedPage);
    addToHistory(updatedPage);
    setSelectedElement(newElement.id);
  };

  const updateElement = (elementId, updates) => {
    const updatedPage = {
      ...currentPage,
      elements: currentPage.elements.map(el => 
        el.id === elementId ? { ...el, ...updates } : el
      )
    };
    
    setCurrentPage(updatedPage);
    addToHistory(updatedPage);
  };

  const deleteElement = (elementId) => {
    const updatedPage = {
      ...currentPage,
      elements: currentPage.elements.filter(el => el.id !== elementId)
    };
    
    setCurrentPage(updatedPage);
    addToHistory(updatedPage);
    setSelectedElement(null);
  };

  const duplicateElement = (elementId) => {
    const element = currentPage.elements.find(el => el.id === elementId);
    if (element) {
      const newElement = {
        ...element,
        id: element.type + '-' + Date.now()
      };
      
      const updatedPage = {
        ...currentPage,
        elements: [...currentPage.elements, newElement]
      };
      
      setCurrentPage(updatedPage);
      addToHistory(updatedPage);
    }
  };

  // History Management
  const addToHistory = (pageState) => {
    const newHistory = history.slice(0, historyIndex + 1);
    newHistory.push(JSON.parse(JSON.stringify(pageState)));
    setHistory(newHistory);
    setHistoryIndex(newHistory.length - 1);
  };

  const undo = () => {
    if (historyIndex > 0) {
      setHistoryIndex(historyIndex - 1);
      setCurrentPage(history[historyIndex - 1]);
    }
  };

  const redo = () => {
    if (historyIndex < history.length - 1) {
      setHistoryIndex(historyIndex + 1);
      setCurrentPage(history[historyIndex + 1]);
    }
  };

  // Save/Load Functions
  const savePage = async () => {
    try {
      // Save to API
      const response = await fetch('/api/pages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${user?.token}`
        },
        body: JSON.stringify({
          ...currentPage,
          userId: user?.id
        })
      });

      if (response.ok) {
        const savedPage = await response.json();
        setCurrentPage({ ...currentPage, id: savedPage.id });
        toast.success('Página guardada exitosamente');
      }
    } catch (error) {
      console.error('Error saving page:', error);
      toast.error('Error al guardar la página');
    }
  };

  const exportPage = () => {
    const pageData = JSON.stringify(currentPage, null, 2);
    const blob = new Blob([pageData], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${currentPage.title.replace(/\s+/g, '-')}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Render Element Component
  const renderElement = (element) => {
    const isSelected = selectedElement === element.id;
    
    const elementStyle = {
      border: isSelected ? '2px solid #3B82F6' : '1px solid transparent',
      position: 'relative',
      cursor: 'pointer',
      minHeight: '40px'
    };

    let elementContent;
    
    switch (element.type) {
      case 'heading':
        elementContent = (
          <h2 
            style={{ 
              fontSize: element.fontSize || '32px',
              fontWeight: element.fontWeight || 'bold',
              color: element.color || '#333'
            }}
          >
            {element.content}
          </h2>
        );
        break;
        
      case 'text':
        elementContent = (
          <p 
            style={{ 
              fontSize: element.fontSize || '16px',
              color: element.color || '#333'
            }}
          >
            {element.content}
          </p>
        );
        break;
        
      case 'image':
        elementContent = (
          <img 
            src={element.src || '/placeholder-image.jpg'}
            alt={element.alt || 'Imagen'}
            style={{ width: element.width || '100%', height: 'auto' }}
          />
        );
        break;
        
      case 'button':
        elementContent = (
          <button 
            className={`btn-${element.style || 'primary'}`}
            onClick={() => element.link && window.open(element.link, '_blank')}
          >
            {element.content}
          </button>
        );
        break;
        
      case 'hero':
        elementContent = (
          <div 
            className="text-center py-20 text-white"
            style={element.style || { background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}
          >
            <h1 className="text-4xl font-bold mb-4">{element.content}</h1>
            <p className="text-xl">Subtítulo del hero section</p>
          </div>
        );
        break;
        
      default:
        elementContent = (
          <div className="p-4 bg-gray-100 rounded">
            <p>Elemento: {element.type}</p>
            <p>{element.content}</p>
          </div>
        );
    }

    return (
      <div
        key={element.id}
        style={elementStyle}
        onClick={() => setSelectedElement(element.id)}
        className="element-container"
      >
        {elementContent}
        
        {isSelected && (
          <div className="absolute top-0 right-0 bg-blue-500 text-white p-1 rounded-bl flex gap-1">
            <button 
              onClick={(e) => { e.stopPropagation(); duplicateElement(element.id); }}
              className="hover:bg-blue-600 p-1 rounded"
            >
              <FaCopy size={10} />
            </button>
            <button 
              onClick={(e) => { e.stopPropagation(); deleteElement(element.id); }}
              className="hover:bg-red-500 p-1 rounded"
            >
              <FaTrash size={10} />
            </button>
          </div>
        )}
      </div>
    );
  };

  return (
    <>
      <HelmetWrapper
        title="Constructor de Páginas con IA - Plataforma Legal"
        description="Crea páginas web profesionales para tu práctica legal usando inteligencia artificial"
      />
      
      <div className="min-h-screen bg-gray-50 flex">
        {/* Sidebar - Tools and Elements */}
        <div className="w-80 bg-white shadow-lg border-r overflow-y-auto">
          <div className="p-4 border-b">
            <h2 className="text-xl font-bold text-gray-800 mb-4">
              <FaRobot className="inline mr-2" />
              Constructor con IA
            </h2>
            
            {/* AI Generation */}
            <div className="space-y-3">
              <textarea
                value={aiPrompt}
                onChange={(e) => setAiPrompt(e.target.value)}
                placeholder="Describe la página que quieres crear... ej: 'Una landing page para servicios de derecho penal con formulario de contacto'"
                className="w-full p-3 border rounded-lg resize-none text-sm"
                rows={3}
              />
              
              <button
                onClick={generatePageWithAI}
                disabled={isGenerating}
                className="w-full btn-primary flex items-center justify-center gap-2"
              >
                {isGenerating ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    Generando...
                  </>
                ) : (
                  <>
                    <FaWand />
                    Generar con IA
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Templates */}
          <div className="p-4 border-b">
            <h3 className="font-semibold text-gray-700 mb-3">Plantillas</h3>
            <div className="grid grid-cols-1 gap-2">
              {availableTemplates.map(template => (
                <button
                  key={template.id}
                  onClick={() => setCurrentPage({
                    ...currentPage,
                    elements: template.elements,
                    title: template.name
                  })}
                  className="p-3 border rounded-lg hover:bg-blue-50 text-left text-sm"
                >
                  <div className="font-medium">{template.name}</div>
                  <div className="text-gray-500 text-xs">
                    {template.elements.length} elementos
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Element Types */}
          <div className="p-4 border-b">
            <h3 className="font-semibold text-gray-700 mb-3">Elementos</h3>
            <div className="grid grid-cols-2 gap-2">
              {elementTypes.map(elementType => (
                <button
                  key={elementType.type}
                  onClick={() => addElement(elementType)}
                  className="p-3 border rounded-lg hover:bg-green-50 text-center text-sm"
                >
                  <div className="text-lg mb-1">{elementType.icon}</div>
                  <div className="text-xs">{elementType.name}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Selected Element Properties */}
          {selectedElement && (
            <div className="p-4 border-b">
              <h3 className="font-semibold text-gray-700 mb-3">Propiedades</h3>
              <ElementProperties
                element={currentPage.elements.find(el => el.id === selectedElement)}
                onUpdate={(updates) => updateElement(selectedElement, updates)}
              />
            </div>
          )}
        </div>

        {/* Main Editor Area */}
        <div className="flex-1 flex flex-col">
          {/* Toolbar */}
          <div className="bg-white border-b p-4 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <input
                type="text"
                value={currentPage.title}
                onChange={(e) => setCurrentPage({ ...currentPage, title: e.target.value })}
                className="text-xl font-semibold bg-transparent border-none focus:outline-none"
              />
            </div>
            
            <div className="flex items-center gap-2">
              {/* View Mode Toggle */}
              <div className="flex border rounded-lg">
                <button
                  onClick={() => setViewMode('desktop')}
                  className={`p-2 ${viewMode === 'desktop' ? 'bg-blue-500 text-white' : 'text-gray-600'}`}
                >
                  <FaDesktop />
                </button>
                <button
                  onClick={() => setViewMode('mobile')}
                  className={`p-2 ${viewMode === 'mobile' ? 'bg-blue-500 text-white' : 'text-gray-600'}`}
                >
                  <FaMobile />
                </button>
              </div>

              {/* History Controls */}
              <button
                onClick={undo}
                disabled={historyIndex <= 0}
                className="p-2 border rounded hover:bg-gray-50 disabled:opacity-50"
              >
                <FaUndo />
              </button>
              <button
                onClick={redo}
                disabled={historyIndex >= history.length - 1}
                className="p-2 border rounded hover:bg-gray-50 disabled:opacity-50"
              >
                <FaRedo />
              </button>

              {/* Action Buttons */}
              <button
                onClick={savePage}
                className="btn-primary flex items-center gap-1"
              >
                <FaSave />
                Guardar
              </button>
              
              <button
                onClick={exportPage}
                className="btn-secondary flex items-center gap-1"
              >
                <FaDownload />
                Exportar
              </button>
            </div>
          </div>

          {/* Canvas */}
          <div className="flex-1 p-4 overflow-y-auto">
            <div 
              className={`mx-auto bg-white shadow-lg transition-all duration-300 ${
                viewMode === 'mobile' 
                  ? 'max-w-sm' 
                  : viewMode === 'tablet' 
                  ? 'max-w-2xl' 
                  : 'max-w-6xl'
              }`}
              style={{ minHeight: '600px' }}
            >
              {currentPage.elements.length === 0 ? (
                <div className="h-full flex items-center justify-center text-gray-500">
                  <div className="text-center">
                    <FaPlus className="mx-auto text-4xl mb-4" />
                    <p className="text-lg">Página vacía</p>
                    <p className="text-sm">Usa IA o agrega elementos para comenzar</p>
                  </div>
                </div>
              ) : (
                <div className="p-4">
                  {currentPage.elements.map(element => renderElement(element))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

// Element Properties Component
const ElementProperties = ({ element, onUpdate }) => {
  if (!element) return null;

  const handleChange = (property, value) => {
    onUpdate({ [property]: value });
  };

  return (
    <div className="space-y-3">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Contenido
        </label>
        <textarea
          value={element.content || ''}
          onChange={(e) => handleChange('content', e.target.value)}
          className="w-full p-2 border rounded text-sm"
          rows={2}
        />
      </div>

      {element.type === 'text' || element.type === 'heading' ? (
        <>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Tamaño de Fuente
            </label>
            <input
              type="text"
              value={element.fontSize || ''}
              onChange={(e) => handleChange('fontSize', e.target.value)}
              placeholder="16px"
              className="w-full p-2 border rounded text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Color
            </label>
            <input
              type="color"
              value={element.color || '#333333'}
              onChange={(e) => handleChange('color', e.target.value)}
              className="w-full p-1 border rounded"
            />
          </div>
        </>
      ) : null}

      {element.type === 'image' ? (
        <>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              URL de Imagen
            </label>
            <input
              type="text"
              value={element.src || ''}
              onChange={(e) => handleChange('src', e.target.value)}
              className="w-full p-2 border rounded text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Texto Alternativo
            </label>
            <input
              type="text"
              value={element.alt || ''}
              onChange={(e) => handleChange('alt', e.target.value)}
              className="w-full p-2 border rounded text-sm"
            />
          </div>
        </>
      ) : null}

      {element.type === 'button' ? (
        <>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Enlace
            </label>
            <input
              type="text"
              value={element.link || ''}
              onChange={(e) => handleChange('link', e.target.value)}
              className="w-full p-2 border rounded text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Estilo
            </label>
            <select
              value={element.style || 'primary'}
              onChange={(e) => handleChange('style', e.target.value)}
              className="w-full p-2 border rounded text-sm"
            >
              <option value="primary">Primario</option>
              <option value="secondary">Secundario</option>
              <option value="outline">Contorno</option>
            </select>
          </div>
        </>
      ) : null}
    </div>
  );
};

export default AIPageBuilder;
