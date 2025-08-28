import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  CalendarIcon,
  ClockIcon,
  UserIcon,
  MagnifyingGlassIcon,
  TagIcon
} from '@heroicons/react/24/outline';

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  publishDate: string;
  category: string;
  tags: string[];
  imageUrl: string;
  slug: string;
  readTime: number;
  featured?: boolean;
}

const blogPosts: BlogPost[] = [
  {
    id: '1',
    title: 'Guía Completa sobre Procesos Penales en Ecuador',
    excerpt: 'Aprenda todo sobre el proceso penal ecuatoriano, desde la denuncia hasta la sentencia. Conozca sus derechos y las etapas del proceso.',
    content: 'Contenido completo del artículo sobre procesos penales...',
    author: 'Abg. Wilson Alexander Ipiales',
    publishDate: '2023-12-10',
    category: 'Derecho Penal',
    tags: ['Proceso Penal', 'Justicia', 'Ecuador', 'Derecho'],
    imageUrl: '/images/blog/penal-process.jpg',
    slug: 'guia-procesos-penales-ecuador',
    readTime: 8,
    featured: true
  },
  {
    id: '2',
    title: 'Derechos y Obligaciones en Accidentes de Tránsito',
    excerpt: 'Conozca sus derechos y responsabilidades en caso de accidentes de tránsito. Información esencial para proteger sus intereses.',
    content: 'Contenido completo del artículo sobre tránsito...',
    author: 'Abg. Wilson Alexander Ipiales',
    publishDate: '2023-12-08',
    category: 'Tránsito',
    tags: ['Tránsito', 'Accidentes', 'Derechos', 'Seguros'],
    imageUrl: '/images/blog/traffic-accident.jpg',
    slug: 'derechos-obligaciones-accidentes-transito',
    readTime: 6
  },
  {
    id: '3',
    title: 'Actualización: Nueva Ley de Empresas en Ecuador',
    excerpt: 'Análisis detallado de las últimas reformas a la ley de compañías y su impacto en el sector empresarial ecuatoriano.',
    content: 'Contenido completo del artículo sobre empresas...',
    author: 'Abg. Wilson Alexander Ipiales',
    publishDate: '2023-12-05',
    category: 'Derecho Comercial',
    tags: ['Empresas', 'Reformas', 'Comercial', 'Negocios'],
    imageUrl: '/images/blog/business-law.jpg',
    slug: 'nueva-ley-empresas-ecuador',
    readTime: 10
  },
  {
    id: '4',
    title: 'Cómo Proteger sus Derechos en Casos de Despido',
    excerpt: 'Guía práctica para trabajadores que enfrentan un despido intempestivo. Conozca sus derechos y las acciones legales disponibles.',
    content: 'Contenido completo del artículo sobre despido...',
    author: 'Abg. Wilson Alexander Ipiales',
    publishDate: '2023-11-28',
    category: 'Derecho Laboral',
    tags: ['Laboral', 'Despido', 'Trabajo', 'Derechos'],
    imageUrl: '/images/blog/labor-law.jpg',
    slug: 'proteger-derechos-despido',
    readTime: 7
  },
  {
    id: '5',
    title: 'Impugnación de Multas de Tránsito: Paso a Paso',
    excerpt: 'Proceso detallado para impugnar multas de tránsito de manera efectiva. Aprenda las estrategias legales disponibles.',
    content: 'Contenido completo del artículo sobre multas...',
    author: 'Abg. Wilson Alexander Ipiales',
    publishDate: '2023-11-20',
    category: 'Tránsito',
    tags: ['Tránsito', 'Multas', 'Impugnación', 'Proceso'],
    imageUrl: '/images/blog/traffic-fine.jpg',
    slug: 'impugnacion-multas-transito',
    readTime: 9
  },
  {
    id: '6',
    title: 'Contratos Comerciales: Elementos Esenciales',
    excerpt: 'Los elementos fundamentales que debe incluir todo contrato comercial para garantizar su validez y protección legal.',
    content: 'Contenido completo del artículo sobre contratos...',
    author: 'Abg. Wilson Alexander Ipiales',
    publishDate: '2023-11-15',
    category: 'Derecho Comercial',
    tags: ['Contratos', 'Comercial', 'Negocios', 'Legal'],
    imageUrl: '/images/blog/commercial-contract.jpg',
    slug: 'contratos-comerciales-elementos-esenciales',
    readTime: 12
  }
];

const categories = [
  'Todos',
  'Derecho Penal',
  'Derecho Civil',
  'Derecho Comercial',
  'Derecho de Tránsito',
  'Derecho Laboral',
  'Derecho Aduanero',
  'Constitucional'
];

const BlogPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 6;

  const filteredPosts = blogPosts.filter(post => {
    const matchesCategory = selectedCategory === 'Todos' || post.category === selectedCategory;
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const totalPages = Math.ceil(filteredPosts.length / postsPerPage);
  const startIndex = (currentPage - 1) * postsPerPage;
  const currentPosts = filteredPosts.slice(startIndex, startIndex + postsPerPage);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Blog Legal
          </h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto">
            Información actualizada y análisis experto sobre temas legales. 
            Manténgase informado sobre sus derechos y obligaciones.
          </p>
        </div>
      </section>

      {/* Filtros y búsqueda */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-6 items-center justify-between">
            {/* Búsqueda */}
            <div className="w-full md:w-96 relative">
              <MagnifyingGlassIcon className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Buscar artículos..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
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

      {/* Artículos destacados */}
      {filteredPosts.filter(post => post.featured).length > 0 && (
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
              Artículos Destacados
            </h2>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {filteredPosts
                .filter(post => post.featured)
                .slice(0, 3)
                .map((post) => (
                  <FeaturedPostCard key={post.id} post={post} />
                ))}
            </div>
          </div>
        </section>
      )}

      {/* Lista de artículos */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-gray-800">
              {selectedCategory === 'Todos' ? 'Todos los Artículos' : `Artículos de ${selectedCategory}`}
            </h2>
            <p className="text-gray-600">
              {filteredPosts.length} artículo{filteredPosts.length !== 1 ? 's' : ''} encontrado{filteredPosts.length !== 1 ? 's' : ''}
            </p>
          </div>

          {currentPosts.length > 0 ? (
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {currentPosts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <h3 className="text-xl font-semibold text-gray-600 mb-2">
                No se encontraron artículos
              </h3>
              <p className="text-gray-500">
                Intente ajustar los filtros o términos de búsqueda
              </p>
            </div>
          )}

          {/* Paginación */}
          {totalPages > 1 && (
            <div className="flex justify-center mt-12">
              <nav className="flex space-x-2">
                <button
                  onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                  disabled={currentPage === 1}
                  className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Anterior
                </button>
                
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className={`px-4 py-2 border rounded-lg ${
                      currentPage === page
                        ? 'bg-blue-600 text-white border-blue-600'
                        : 'border-gray-300 text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    {page}
                  </button>
                ))}
                
                <button
                  onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                  disabled={currentPage === totalPages}
                  className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Siguiente
                </button>
              </nav>
            </div>
          )}
        </div>
      </section>

      {/* Newsletter */}
      <section className="bg-blue-600 text-white py-20">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Manténgase Informado
          </h2>
          <p className="text-xl mb-8">
            Suscríbase a nuestro boletín legal para recibir las últimas noticias, 
            cambios en la legislación y consejos legales.
          </p>
          <div className="max-w-md mx-auto">
            <div className="flex gap-4">
              <input
                type="email"
                placeholder="Su correo electrónico"
                className="flex-1 px-4 py-3 rounded-lg text-gray-800 focus:ring-2 focus:ring-blue-300"
              />
              <button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                Suscribirse
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

// Componente para artículos destacados
const FeaturedPostCard: React.FC<{ post: BlogPost }> = ({ post }) => (
  <div className="bg-white rounded-xl shadow-lg overflow-hidden group cursor-pointer">
    <div className="relative">
      <div className="w-full h-48 bg-gray-200 flex items-center justify-center">
        <span className="text-gray-500">Imagen del artículo</span>
      </div>
      <div className="absolute top-4 left-4 bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
        Destacado
      </div>
    </div>
    
    <div className="p-6">
      <div className="flex items-center text-sm text-gray-500 mb-3">
        <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs font-medium">
          {post.category}
        </span>
      </div>
      
      <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-blue-600 transition-colors">
        {post.title}
      </h3>
      
      <p className="text-gray-600 mb-4 line-clamp-3">
        {post.excerpt}
      </p>
      
      <div className="flex items-center justify-between text-sm text-gray-500">
        <div className="flex items-center">
          <UserIcon className="w-4 h-4 mr-1" />
          <span>{post.author}</span>
        </div>
        <div className="flex items-center">
          <ClockIcon className="w-4 h-4 mr-1" />
          <span>{post.readTime} min lectura</span>
        </div>
      </div>
    </div>
  </div>
);

// Componente para artículos regulares
const PostCard: React.FC<{ post: BlogPost }> = ({ post }) => (
  <div className="bg-white rounded-xl shadow-lg overflow-hidden group cursor-pointer">
    <div className="w-full h-48 bg-gray-200 flex items-center justify-center">
      <span className="text-gray-500">Imagen del artículo</span>
    </div>
    
    <div className="p-6">
      <div className="flex items-center text-sm text-gray-500 mb-3">
        <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs font-medium">
          {post.category}
        </span>
      </div>
      
      <h3 className="text-lg font-bold text-gray-800 mb-3 group-hover:text-blue-600 transition-colors line-clamp-2">
        {post.title}
      </h3>
      
      <p className="text-gray-600 mb-4 line-clamp-3 text-sm">
        {post.excerpt}
      </p>
      
      <div className="flex items-center justify-between text-sm text-gray-500">
        <div className="flex items-center">
          <CalendarIcon className="w-4 h-4 mr-1" />
          <span>{formatDate(post.publishDate)}</span>
        </div>
        <div className="flex items-center">
          <ClockIcon className="w-4 h-4 mr-1" />
          <span>{post.readTime} min</span>
        </div>
      </div>
      
      {/* Tags */}
      <div className="mt-4 flex flex-wrap gap-2">
        {post.tags.slice(0, 3).map((tag, index) => (
          <span
            key={index}
            className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-gray-100 text-gray-600"
          >
            <TagIcon className="w-3 h-3 mr-1" />
            {tag}
          </span>
        ))}
      </div>
    </div>
  </div>
);

export default BlogPage;