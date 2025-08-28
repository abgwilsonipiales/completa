import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaUsers, FaUserPlus, FaSearch, FaFilter, FaEdit, FaTrash, FaEye,
  FaPhone, FaEnvelope, FaCalendarAlt, FaFileAlt, FaChartLine, FaDownload,
  FaUpload, FaTags, FaStar, FaHistory, FaCreditCard, FaMapMarkerAlt,
  FaBriefcase, FaComments, FaClipboardList, FaUserCheck, FaBell
} from 'react-icons/fa';
import { toast } from 'react-hot-toast';
import { useAuth } from '../../context/AuthContext';
import HelmetWrapper from '../Common/HelmetWrapper';

const CompleteCRMSystem = () => {
  const { user } = useAuth();
  const [clients, setClients] = useState([]);
  const [filteredClients, setFilteredClients] = useState([]);
  const [selectedClient, setSelectedClient] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [showAddClient, setShowAddClient] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const [stats, setStats] = useState({
    totalClients: 0,
    activeClients: 0,
    newThisMonth: 0,
    totalRevenue: 0
  });

  // Load clients data
  useEffect(() => {
    loadClientsData();
  }, []);

  // Filter clients
  useEffect(() => {
    let filtered = clients;
    
    if (searchTerm) {
      filtered = filtered.filter(client => 
        client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        client.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        client.phone.includes(searchTerm)
      );
    }
    
    if (filterStatus !== 'all') {
      filtered = filtered.filter(client => client.status === filterStatus);
    }
    
    setFilteredClients(filtered);
  }, [clients, searchTerm, filterStatus]);

  const loadClientsData = async () => {
    setIsLoading(true);
    try {
      // Mock API call - replace with real API
      const mockClients = [
        {
          id: '1',
          name: 'Juan Pérez',
          email: 'juan@email.com',
          phone: '+593 987654321',
          status: 'active',
          caseType: 'penal',
          registrationDate: '2024-01-15',
          lastContact: '2024-02-20',
          totalPaid: 1500,
          address: 'Ibarra, Imbabura',
          occupation: 'Comerciante',
          notes: 'Cliente preferencial',
          documents: [
            { name: 'Cedula.pdf', type: 'identification', uploadDate: '2024-01-15' },
            { name: 'Denuncia.pdf', type: 'case', uploadDate: '2024-01-20' }
          ],
          interactions: [
            { date: '2024-02-20', type: 'call', note: 'Seguimiento del caso', duration: '15 min' },
            { date: '2024-02-15', type: 'email', note: 'Envío de documentos', status: 'sent' }
          ],
          appointments: [
            { date: '2024-02-25', time: '10:00', type: 'consultation', status: 'scheduled' }
          ]
        },
        {
          id: '2',
          name: 'María González',
          email: 'maria@email.com',
          phone: '+593 123456789',
          status: 'potential',
          caseType: 'civil',
          registrationDate: '2024-02-01',
          lastContact: '2024-02-18',
          totalPaid: 0,
          address: 'Quito, Pichincha',
          occupation: 'Profesora',
          notes: 'Interesada en consulta',
          documents: [],
          interactions: [
            { date: '2024-02-18', type: 'consultation', note: 'Primera consulta gratuita', duration: '30 min' }
          ],
          appointments: []
        }
      ];

      setClients(mockClients);
      
      // Calculate stats
      setStats({
        totalClients: mockClients.length,
        activeClients: mockClients.filter(c => c.status === 'active').length,
        newThisMonth: mockClients.filter(c => new Date(c.registrationDate).getMonth() === new Date().getMonth()).length,
        totalRevenue: mockClients.reduce((sum, c) => sum + c.totalPaid, 0)
      });

    } catch (error) {
      console.error('Error loading clients:', error);
      toast.error('Error al cargar datos de clientes');
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddClient = async (clientData) => {
    try {
      const newClient = {
        id: Date.now().toString(),
        ...clientData,
        registrationDate: new Date().toISOString().split('T')[0],
        lastContact: new Date().toISOString().split('T')[0],
        totalPaid: 0,
        documents: [],
        interactions: [],
        appointments: []
      };

      setClients(prev => [newClient, ...prev]);
      toast.success('Cliente agregado exitosamente');
      setShowAddClient(false);
      
    } catch (error) {
      console.error('Error adding client:', error);
      toast.error('Error al agregar cliente');
    }
  };

  const updateClientStatus = async (clientId, newStatus) => {
    try {
      setClients(prev => prev.map(client => 
        client.id === clientId ? { ...client, status: newStatus } : client
      ));
      toast.success('Estado actualizado');
    } catch (error) {
      toast.error('Error al actualizar estado');
    }
  };

  const addInteraction = async (clientId, interaction) => {
    try {
      const newInteraction = {
        ...interaction,
        date: new Date().toISOString().split('T')[0],
        id: Date.now().toString()
      };

      setClients(prev => prev.map(client => 
        client.id === clientId 
          ? { ...client, interactions: [newInteraction, ...client.interactions], lastContact: newInteraction.date }
          : client
      ));

      if (selectedClient?.id === clientId) {
        setSelectedClient(prev => ({
          ...prev,
          interactions: [newInteraction, ...prev.interactions],
          lastContact: newInteraction.date
        }));
      }

      toast.success('Interacción registrada');
    } catch (error) {
      toast.error('Error al registrar interacción');
    }
  };

  const ClientCard = ({ client }) => (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow cursor-pointer"
      onClick={() => setSelectedClient(client)}
    >
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-lg font-semibold text-gray-800">{client.name}</h3>
          <p className="text-gray-600 text-sm">{client.email}</p>
        </div>
        <div className={`px-3 py-1 rounded-full text-xs font-medium ${
          client.status === 'active' ? 'bg-green-100 text-green-800' :
          client.status === 'potential' ? 'bg-yellow-100 text-yellow-800' :
          'bg-gray-100 text-gray-800'
        }`}>
          {client.status === 'active' ? 'Activo' : 
           client.status === 'potential' ? 'Potencial' : 'Inactivo'}
        </div>
      </div>

      <div className="space-y-2 text-sm text-gray-600">
        <div className="flex items-center gap-2">
          <FaPhone className="text-blue-500" />
          <span>{client.phone}</span>
        </div>
        <div className="flex items-center gap-2">
          <FaBriefcase className="text-purple-500" />
          <span className="capitalize">{client.caseType}</span>
        </div>
        <div className="flex items-center gap-2">
          <FaMapMarkerAlt className="text-red-500" />
          <span>{client.address}</span>
        </div>
      </div>

      <div className="mt-4 flex justify-between items-center">
        <div className="text-sm">
          <span className="text-gray-500">Último contacto:</span>
          <span className="ml-1 font-medium">{new Date(client.lastContact).toLocaleDateString()}</span>
        </div>
        <div className="text-sm font-semibold text-green-600">
          ${client.totalPaid}
        </div>
      </div>
    </motion.div>
  );

  const ClientDetailModal = ({ client, onClose }) => (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="bg-white rounded-xl max-w-6xl w-full max-h-[90vh] overflow-y-auto"
        onClick={e => e.stopPropagation()}
      >
        <div className="sticky top-0 bg-white border-b p-6 flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">{client.name}</h2>
            <p className="text-gray-600">{client.email}</p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 text-2xl"
          >
            ×
          </button>
        </div>

        <div className="p-6">
          {/* Tab Navigation */}
          <div className="border-b mb-6">
            <nav className="flex space-x-8">
              {[
                { id: 'overview', label: 'Resumen', icon: <FaEye /> },
                { id: 'interactions', label: 'Interacciones', icon: <FaComments /> },
                { id: 'documents', label: 'Documentos', icon: <FaFileAlt /> },
                { id: 'payments', label: 'Pagos', icon: <FaCreditCard /> },
                { id: 'appointments', label: 'Citas', icon: <FaCalendarAlt /> }
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 py-2 px-1 border-b-2 font-medium text-sm ${
                    activeTab === tab.id
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                >
                  {tab.icon}
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Tab Content */}
          {activeTab === 'overview' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="space-y-6">
                <div className="bg-gray-50 rounded-lg p-4">
                  <h3 className="font-semibold text-gray-800 mb-3">Información Personal</h3>
                  <div className="space-y-2 text-sm">
                    <div><strong>Teléfono:</strong> {client.phone}</div>
                    <div><strong>Dirección:</strong> {client.address}</div>
                    <div><strong>Ocupación:</strong> {client.occupation}</div>
                    <div><strong>Tipo de Caso:</strong> {client.caseType}</div>
                    <div><strong>Estado:</strong> 
                      <select
                        value={client.status}
                        onChange={(e) => updateClientStatus(client.id, e.target.value)}
                        className="ml-2 px-2 py-1 border rounded text-xs"
                      >
                        <option value="potential">Potencial</option>
                        <option value="active">Activo</option>
                        <option value="inactive">Inactivo</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="bg-gray-50 rounded-lg p-4">
                  <h3 className="font-semibold text-gray-800 mb-3">Notas</h3>
                  <textarea
                    defaultValue={client.notes}
                    className="w-full p-2 border rounded text-sm"
                    rows={4}
                    placeholder="Agregar notas sobre el cliente..."
                  />
                  <button className="btn-sm btn-primary mt-2">Guardar Notas</button>
                </div>
              </div>

              <div className="space-y-6">
                <div className="bg-blue-50 rounded-lg p-4">
                  <h3 className="font-semibold text-gray-800 mb-3">Estadísticas</h3>
                  <div className="grid grid-cols-2 gap-4 text-center">
                    <div>
                      <div className="text-2xl font-bold text-blue-600">{client.interactions.length}</div>
                      <div className="text-xs text-gray-600">Interacciones</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-green-600">${client.totalPaid}</div>
                      <div className="text-xs text-gray-600">Total Pagado</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-purple-600">{client.documents.length}</div>
                      <div className="text-xs text-gray-600">Documentos</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-orange-600">{client.appointments.length}</div>
                      <div className="text-xs text-gray-600">Citas</div>
                    </div>
                  </div>
                </div>

                <div className="bg-gray-50 rounded-lg p-4">
                  <h3 className="font-semibold text-gray-800 mb-3">Acciones Rápidas</h3>
                  <div className="grid grid-cols-2 gap-2">
                    <button className="btn-sm btn-primary flex items-center gap-1">
                      <FaPhone />
                      Llamar
                    </button>
                    <button className="btn-sm btn-secondary flex items-center gap-1">
                      <FaEnvelope />
                      Email
                    </button>
                    <button className="btn-sm btn-success flex items-center gap-1">
                      <FaCalendarAlt />
                      Agendar
                    </button>
                    <button className="btn-sm btn-warning flex items-center gap-1">
                      <FaFileAlt />
                      Documentos
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'interactions' && (
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold">Historial de Interacciones</h3>
                <button 
                  onClick={() => {/* Add interaction modal */}}
                  className="btn-primary flex items-center gap-2"
                >
                  <FaUserPlus />
                  Nueva Interacción
                </button>
              </div>

              <div className="space-y-3">
                {client.interactions.map((interaction, index) => (
                  <div key={index} className="border rounded-lg p-4">
                    <div className="flex justify-between items-start">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          interaction.type === 'call' ? 'bg-blue-100 text-blue-600' :
                          interaction.type === 'email' ? 'bg-green-100 text-green-600' :
                          'bg-purple-100 text-purple-600'
                        }`}>
                          {interaction.type === 'call' ? <FaPhone /> :
                           interaction.type === 'email' ? <FaEnvelope /> :
                           <FaComments />}
                        </div>
                        <div>
                          <div className="font-medium text-gray-800">
                            {interaction.type === 'call' ? 'Llamada telefónica' :
                             interaction.type === 'email' ? 'Email' :
                             'Consulta'}
                          </div>
                          <div className="text-sm text-gray-600">{interaction.note}</div>
                          {interaction.duration && (
                            <div className="text-xs text-gray-500">Duración: {interaction.duration}</div>
                          )}
                        </div>
                      </div>
                      <div className="text-sm text-gray-500">
                        {new Date(interaction.date).toLocaleDateString()}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'documents' && (
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold">Documentos</h3>
                <button className="btn-primary flex items-center gap-2">
                  <FaUpload />
                  Subir Documento
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {client.documents.map((doc, index) => (
                  <div key={index} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between mb-2">
                      <FaFileAlt className="text-2xl text-gray-400" />
                      <button className="text-gray-400 hover:text-red-500">
                        <FaTrash />
                      </button>
                    </div>
                    <h4 className="font-medium text-gray-800 truncate">{doc.name}</h4>
                    <p className="text-sm text-gray-600 capitalize">{doc.type}</p>
                    <p className="text-xs text-gray-500 mt-2">
                      {new Date(doc.uploadDate).toLocaleDateString()}
                    </p>
                    <button className="btn-sm btn-outline w-full mt-3">
                      <FaDownload className="mr-1" />
                      Descargar
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'payments' && (
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold">Historial de Pagos</h3>
                <div className="text-xl font-bold text-green-600">
                  Total: ${client.totalPaid}
                </div>
              </div>

              <div className="bg-gray-50 rounded-lg p-4 text-center">
                <FaCreditCard className="mx-auto text-4xl text-gray-400 mb-2" />
                <p className="text-gray-600">No hay pagos registrados</p>
                <button className="btn-primary mt-3">Registrar Pago</button>
              </div>
            </div>
          )}

          {activeTab === 'appointments' && (
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold">Citas Programadas</h3>
                <button className="btn-primary flex items-center gap-2">
                  <FaCalendarAlt />
                  Nueva Cita
                </button>
              </div>

              <div className="space-y-3">
                {client.appointments.map((appointment, index) => (
                  <div key={index} className="border rounded-lg p-4">
                    <div className="flex justify-between items-center">
                      <div>
                        <div className="font-medium text-gray-800">
                          {new Date(appointment.date).toLocaleDateString()} - {appointment.time}
                        </div>
                        <div className="text-sm text-gray-600 capitalize">{appointment.type}</div>
                      </div>
                      <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                        appointment.status === 'scheduled' ? 'bg-blue-100 text-blue-800' :
                        appointment.status === 'completed' ? 'bg-green-100 text-green-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {appointment.status === 'scheduled' ? 'Programada' : 
                         appointment.status === 'completed' ? 'Completada' : 'Cancelada'}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );

  return (
    <>
      <HelmetWrapper
        title="Sistema CRM - Gestión de Clientes"
        description="Sistema completo de gestión de relaciones con clientes para la práctica legal"
      />

      <div className="min-h-screen bg-gray-50 p-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-2">
              <FaUsers className="inline mr-3" />
              Sistema CRM - Gestión de Clientes
            </h1>
            <p className="text-gray-600">Administre todos sus clientes y relaciones comerciales</p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-xl shadow-md p-6"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Total Clientes</p>
                  <p className="text-3xl font-bold text-blue-600">{stats.totalClients}</p>
                </div>
                <FaUsers className="text-3xl text-blue-500" />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-xl shadow-md p-6"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Clientes Activos</p>
                  <p className="text-3xl font-bold text-green-600">{stats.activeClients}</p>
                </div>
                <FaUserCheck className="text-3xl text-green-500" />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-xl shadow-md p-6"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Nuevos Este Mes</p>
                  <p className="text-3xl font-bold text-purple-600">{stats.newThisMonth}</p>
                </div>
                <FaChartLine className="text-3xl text-purple-500" />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white rounded-xl shadow-md p-6"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Ingresos Totales</p>
                  <p className="text-3xl font-bold text-orange-600">${stats.totalRevenue}</p>
                </div>
                <FaCreditCard className="text-3xl text-orange-500" />
              </div>
            </motion.div>
          </div>

          {/* Controls */}
          <div className="bg-white rounded-xl shadow-md p-6 mb-8">
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
              <div className="flex flex-1 gap-4">
                <div className="relative flex-1 max-w-md">
                  <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Buscar clientes..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 pr-4 py-2 w-full border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                >
                  <option value="all">Todos los Estados</option>
                  <option value="active">Activos</option>
                  <option value="potential">Potenciales</option>
                  <option value="inactive">Inactivos</option>
                </select>
              </div>

              <div className="flex gap-2">
                <button className="btn-secondary flex items-center gap-2">
                  <FaDownload />
                  Exportar
                </button>
                <button
                  onClick={() => setShowAddClient(true)}
                  className="btn-primary flex items-center gap-2"
                >
                  <FaUserPlus />
                  Nuevo Cliente
                </button>
              </div>
            </div>
          </div>

          {/* Clients Grid */}
          {isLoading ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
              <p className="text-gray-600">Cargando clientes...</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <AnimatePresence>
                {filteredClients.map(client => (
                  <ClientCard key={client.id} client={client} />
                ))}
              </AnimatePresence>
            </div>
          )}

          {filteredClients.length === 0 && !isLoading && (
            <div className="text-center py-12">
              <FaUsers className="mx-auto text-6xl text-gray-300 mb-4" />
              <h3 className="text-xl font-medium text-gray-600 mb-2">No se encontraron clientes</h3>
              <p className="text-gray-500 mb-6">
                {searchTerm || filterStatus !== 'all' 
                  ? 'Intente ajustar los filtros de búsqueda'
                  : 'Comience agregando su primer cliente'
                }
              </p>
              {!searchTerm && filterStatus === 'all' && (
                <button
                  onClick={() => setShowAddClient(true)}
                  className="btn-primary"
                >
                  <FaUserPlus className="mr-2" />
                  Agregar Primer Cliente
                </button>
              )}
            </div>
          )}
        </div>

        {/* Client Detail Modal */}
        <AnimatePresence>
          {selectedClient && (
            <ClientDetailModal
              client={selectedClient}
              onClose={() => setSelectedClient(null)}
            />
          )}
        </AnimatePresence>
      </div>
    </>
  );
};

export default CompleteCRMSystem;
