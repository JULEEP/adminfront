import axios from 'axios';
import { motion } from 'framer-motion';
import {
  Bell,
  Check,
  ChevronDown,
  CreditCard,
  Download,
  Edit,
  Eye,
  FileText,
  Filter,
  Globe,
  LayoutDashboard,
  Lock,
  LogOut,
  Mail,
  MoreVertical,
  Package,
  Plus,
  Search,
  Settings,
  Shield,
  Trash2,
  UserPlus,
  Users,
  X
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const AdminDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  // States
  const [activeTab, setActiveTab] = useState('clients');
  const [clients, setClients] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [searchTerm, setSearchTerm] = useState('');
  const [filterRole, setFilterRole] = useState('all');
  const [showClientForm, setShowClientForm] = useState(false);
  const [showProductForm, setShowProductForm] = useState(false);
  const [selectedClient, setSelectedClient] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [clientToDelete, setClientToDelete] = useState(null);

  // Client Form State
  const [clientData, setClientData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'client',
    accessibleProducts: [],
    company: '',
    phone: '',
    subscription: 'free',
    status: 'active'
  });

  // Product Form State
  const [productData, setProductData] = useState({
    name: '',
    code: '',
    description: '',
    price: 0,
    category: 'software',
    status: 'active',
    features: []
  });

  // Sample products data
  const sampleProducts = [
    { id: 'attendance', name: 'Attendance System', category: 'software', price: 49, status: 'active' },
    { id: 'coworking', name: 'Coworking Space', category: 'service', price: 199, status: 'active' },
    { id: 'camp', name: 'Training Camp', category: 'service', price: 299, status: 'active' },
    { id: 'hrms', name: 'HR Management', category: 'software', price: 89, status: 'active' },
    { id: 'crm', name: 'CRM System', category: 'software', price: 149, status: 'active' },
    { id: 'accounting', name: 'Accounting', category: 'software', price: 199, status: 'active' }
  ];

  // Fetch clients on component mount
  useEffect(() => {
    if (user && user.token) {
      fetchClients();
      setProducts(sampleProducts);
    }
  }, [user]);

  const fetchClients = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/users', {
        headers: { Authorization: `Bearer ${user.token}` }
      });
      setClients(response.data.filter(u => u.role === 'client'));
    } catch (error) {
      console.error('Error fetching clients:', error);
    }
  };

  // Handle Logout
  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  // Client Form Handlers
  const handleClientChange = (e) => {
    setClientData({ ...clientData, [e.target.name]: e.target.value });
  };

  const handleProductToggle = (productId) => {
    setClientData(prev => ({
      ...prev,
      accessibleProducts: prev.accessibleProducts.includes(productId)
        ? prev.accessibleProducts.filter(id => id !== productId)
        : [...prev.accessibleProducts, productId]
    }));
  };

  const handleClientSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ type: '', text: '' });

    try {
      const response = await axios.post('http://localhost:5000/api/users', clientData, {
        headers: { Authorization: `Bearer ${user.token}` }
      });

      setMessage({ type: 'success', text: 'Client created successfully!' });
      setShowClientForm(false);
      setClientData({
        name: '',
        email: '',
        password: '',
        role: 'client',
        accessibleProducts: [],
        company: '',
        phone: '',
        subscription: 'free',
        status: 'active'
      });
      fetchClients();

      setTimeout(() => setMessage({ type: '', text: '' }), 3000);
    } catch (error) {
      setMessage({ 
        type: 'error', 
        text: error.response?.data?.message || 'Error creating client' 
      });
    } finally {
      setLoading(false);
    }
  };

  // Product Form Handlers
  const handleProductChange = (e) => {
    setProductData({ ...productData, [e.target.name]: e.target.value });
  };

  const handleFeatureAdd = () => {
    const feature = prompt('Enter feature:');
    if (feature) {
      setProductData(prev => ({
        ...prev,
        features: [...prev.features, feature]
      }));
    }
  };

  const handleProductSubmit = (e) => {
    e.preventDefault();
    // In real app, this would make API call
    setMessage({ type: 'success', text: 'Product added successfully!' });
    setShowProductForm(false);
    setTimeout(() => setMessage({ type: '', text: '' }), 3000);
  };

  // Client Actions
  const handleViewClient = (client) => {
    setSelectedClient(client);
  };

  const handleEditClient = (client) => {
    setClientData({
      name: client.name,
      email: client.email,
      password: '',
      role: client.role,
      accessibleProducts: client.accessibleProducts || [],
      company: client.company || '',
      phone: client.phone || '',
      subscription: client.subscription || 'free',
      status: client.status || 'active'
    });
    setShowClientForm(true);
  };

  const handleDeleteClick = (client) => {
    setClientToDelete(client);
    setShowDeleteModal(true);
  };

  const confirmDelete = async () => {
    try {
      await axios.delete(`http://localhost:5000/api/users/${clientToDelete._id}`, {
        headers: { Authorization: `Bearer ${user.token}` }
      });
      setMessage({ type: 'success', text: 'Client deleted successfully!' });
      fetchClients();
    } catch (error) {
      setMessage({ type: 'error', text: 'Error deleting client' });
    } finally {
      setShowDeleteModal(false);
      setClientToDelete(null);
    }
  };

  // Filter clients
  const filteredClients = clients.filter(client => {
    const matchesSearch = 
      client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      client.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = filterRole === 'all' || client.subscription === filterRole;
    return matchesSearch && matchesRole;
  });

  // Dashboard Stats
  const stats = {
    totalClients: clients.length,
    activeClients: clients.filter(c => c.status === 'active').length,
    totalProducts: products.length,
    monthlyRevenue: clients.reduce((sum, client) => {
      const priceMap = { free: 0, basic: 49, pro: 99, enterprise: 299 };
      return sum + (priceMap[client.subscription] || 0);
    }, 0)
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <div className="w-64 bg-gradient-to-b from-gray-900 to-gray-800 text-white hidden lg:block">
        <div className="p-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center">
              <LayoutDashboard className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold">AdminPanel</h1>
              
            </div>
          </div>
          <div className="mt-4 text-sm text-gray-300">
            <p>Welcome back,</p>
            <p className="font-semibold">{user?.name}</p>
          </div>
        </div>

        <nav className="mt-6 px-4">
          <div className="space-y-2">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${activeTab === 'dashboard' ? 'bg-gray-700 text-white' : 'hover:bg-gray-700/50 text-gray-300'}`}
            >
              <LayoutDashboard className="w-5 h-5" />
              Dashboard
            </button>

            <button
              onClick={() => setActiveTab('clients')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${activeTab === 'clients' ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white' : 'hover:bg-gray-700/50 text-gray-300'}`}
            >
              <Users className="w-5 h-5" />
              Client Management
            </button>

            <button
              onClick={() => setActiveTab('products')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${activeTab === 'products' ? 'bg-gray-700 text-white' : 'hover:bg-gray-700/50 text-gray-300'}`}
            >
              <Package className="w-5 h-5" />
              Products
            </button>

            <button
              onClick={() => setActiveTab('security')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${activeTab === 'security' ? 'bg-gray-700 text-white' : 'hover:bg-gray-700/50 text-gray-300'}`}
            >
              <Shield className="w-5 h-5" />
              Security
            </button>

            <button
              onClick={() => setActiveTab('settings')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${activeTab === 'settings' ? 'bg-gray-700 text-white' : 'hover:bg-gray-700/50 text-gray-300'}`}
            >
              <Settings className="w-5 h-5" />
              Settings
            </button>
          </div>

          <div className="mt-8 px-4">
            <div className="bg-gray-700/30 rounded-lg p-4">
              <p className="text-sm text-gray-400">Need help?</p>
              <p className="text-xs text-gray-500 mt-1">Contact support</p>
              <button className="mt-3 w-full text-sm bg-gray-600 hover:bg-gray-500 py-2 rounded-lg transition-colors">
                Get Help
              </button>
            </div>
          </div>
        </nav>
      </div>

      {/* Mobile Sidebar Toggle */}
      <div className="lg:hidden fixed top-4 left-4 z-50">
        <button className="p-2 bg-gray-800 text-white rounded-lg">
          <LayoutDashboard className="w-6 h-6" />
        </button>
      </div>

      {/* Main Content */}
      <div className="flex-1">
        {/* Header */}
        <header className="bg-white border-b">
          <div className="max-w-7xl mx-auto px-4 py-4">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div>
                <h2 className="text-2xl font-bold text-gray-800 capitalize">
                  {activeTab === 'dashboard' ? 'Dashboard Overview' : 
                   activeTab === 'clients' ? 'Client Management' :
                   activeTab === 'products' ? 'Product Management' : 
                   activeTab.replace('-', ' ')}
                </h2>
                <p className="text-gray-600 text-sm">
                  {activeTab === 'dashboard' ? 'Monitor your platform activity' :
                   activeTab === 'clients' ? 'Manage client accounts and permissions' :
                   'Manage products and security settings'}
                </p>
              </div>

              <div className="flex items-center gap-4">
                <button className="p-2 hover:bg-gray-100 rounded-full relative">
                  <Bell className="w-5 h-5 text-gray-600" />
                  <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                </button>
                <button className="p-2 hover:bg-gray-100 rounded-full">
                  <Mail className="w-5 h-5 text-gray-600" />
                </button>
                <div className="h-8 w-px bg-gray-300"></div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white font-semibold">
                    {user?.name?.charAt(0)}
                  </div>
                  <div className="hidden md:block">
                    <p className="font-medium">{user?.name}</p>
                    <p className="text-xs text-gray-500">Administrator</p>
                  </div>
                  <ChevronDown className="w-4 h-4 text-gray-500" />
                </div>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  <span className="hidden md:inline">Logout</span>
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* Message Alert */}
        {message.text && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-7xl mx-auto px-4 mt-4"
          >
            <div className={`p-4 rounded-lg flex items-center justify-between ${
              message.type === 'success' 
                ? 'bg-green-50 text-green-700 border border-green-200' 
                : 'bg-red-50 text-red-700 border border-red-200'
            }`}>
              <div className="flex items-center">
                {message.type === 'success' ? (
                  <Check className="w-5 h-5 mr-3" />
                ) : null}
                {message.text}
              </div>
              <button onClick={() => setMessage({ type: '', text: '' })}>
                <X className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}

        <main className="max-w-7xl mx-auto py-6 px-4">
          {/* Dashboard Tab */}
          {activeTab === 'dashboard' && (
            <>
              {/* Stats Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {[
                  { label: 'Total Clients', value: stats.totalClients, icon: Users, color: 'blue' },
                  { label: 'Active Clients', value: stats.activeClients, icon: Users, color: 'green' },
                  { label: 'Total Products', value: stats.totalProducts, icon: Package, color: 'purple' },
                  { label: 'Monthly Revenue', value: `$${stats.monthlyRevenue}`, icon: CreditCard, color: 'indigo' },
                ].map((stat, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="bg-white rounded-xl shadow-sm border p-6"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-600">{stat.label}</p>
                        <p className="text-2xl font-bold mt-2">{stat.value}</p>
                      </div>
                      <div className={`p-3 rounded-lg bg-${stat.color}-50`}>
                        <stat.icon className={`w-6 h-6 text-${stat.color}-600`} />
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Recent Activity & Quick Actions */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                  <div className="bg-white rounded-xl shadow-sm border p-6">
                    <div className="flex justify-between items-center mb-6">
                      <h3 className="text-lg font-semibold">Recent Clients</h3>
                      <button 
                        onClick={() => setActiveTab('clients')}
                        className="text-blue-600 text-sm hover:text-blue-700"
                      >
                        View All →
                      </button>
                    </div>
                    <div className="space-y-4">
                      {clients.slice(0, 5).map((client, idx) => (
                        <div key={idx} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-gradient-to-r from-gray-200 to-gray-300 rounded-full flex items-center justify-center">
                              <Users className="w-5 h-5 text-gray-600" />
                            </div>
                            <div>
                              <p className="font-medium">{client.name}</p>
                              <p className="text-sm text-gray-500">{client.email}</p>
                            </div>
                          </div>
                          <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                            client.status === 'active' 
                              ? 'bg-green-100 text-green-800' 
                              : 'bg-gray-100 text-gray-800'
                          }`}>
                            {client.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div>
                  <div className="bg-white rounded-xl shadow-sm border p-6">
                    <h3 className="text-lg font-semibold mb-6">Quick Actions</h3>
                    <div className="space-y-3">
                      <button
                        onClick={() => { setActiveTab('clients'); setShowClientForm(true); }}
                        className="w-full flex items-center justify-between p-4 bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-100 rounded-lg hover:border-blue-200 transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <UserPlus className="w-5 h-5 text-blue-600" />
                          <span>Add New Client</span>
                        </div>
                        <Plus className="w-4 h-4 text-blue-600" />
                      </button>
                      <button
                        onClick={() => { setActiveTab('products'); setShowProductForm(true); }}
                        className="w-full flex items-center justify-between p-4 bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-100 rounded-lg hover:border-purple-200 transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <Package className="w-5 h-5 text-purple-600" />
                          <span>Add New Product</span>
                        </div>
                        <Plus className="w-4 h-4 text-purple-600" />
                      </button>
                      <button className="w-full flex items-center justify-between p-4 bg-gradient-to-r from-green-50 to-emerald-50 border border-green-100 rounded-lg hover:border-green-200 transition-colors">
                        <div className="flex items-center gap-3">
                          <FileText className="w-5 h-5 text-green-600" />
                          <span>Generate Report</span>
                        </div>
                        <Download className="w-4 h-4 text-green-600" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}

          {/* Clients Tab */}
          {activeTab === 'clients' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-6"
            >
              {/* Header with Actions */}
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                  <h3 className="text-lg font-semibold">Manage Clients</h3>
                  <p className="text-gray-600">Create, edit, and manage client accounts</p>
                </div>
                <div className="flex gap-3">
                  <button className="flex items-center gap-2 px-4 py-2 bg-white border rounded-lg hover:bg-gray-50">
                    <Filter className="w-4 h-4" />
                    Filter
                  </button>
                  <button className="flex items-center gap-2 px-4 py-2 bg-white border rounded-lg hover:bg-gray-50">
                    <Download className="w-4 h-4" />
                    Export
                  </button>
                  <button
                    onClick={() => setShowClientForm(true)}
                    className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:opacity-90"
                  >
                    <UserPlus className="w-4 h-4" />
                    Add Client
                  </button>
                </div>
              </div>

              {/* Search and Filter */}
              <div className="bg-white rounded-xl shadow-sm border p-4">
                <div className="flex flex-col md:flex-row gap-4">
                  <div className="flex-1">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="text"
                        placeholder="Search clients by name or email..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                  <select
                    value={filterRole}
                    onChange={(e) => setFilterRole(e.target.value)}
                    className="px-4 py-2 border rounded-lg"
                  >
                    <option value="all">All Subscriptions</option>
                    <option value="free">Free</option>
                    <option value="basic">Basic</option>
                    <option value="pro">Pro</option>
                    <option value="enterprise">Enterprise</option>
                  </select>
                </div>
              </div>

              {/* Clients Table */}
              <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Client
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Subscription
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Products
                        </th>
                        <th className="px6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Status
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {filteredClients.map((client) => (
                        <tr key={client._id} className="hover:bg-gray-50">
                          <td className="px-6 py-4">
                            <div className="flex items-center">
                              <div className="w-10 h-10 bg-gradient-to-r from-gray-200 to-gray-300 rounded-full flex items-center justify-center mr-3">
                                <Users className="w-5 h-5 text-gray-600" />
                              </div>
                              <div>
                                <div className="font-medium text-gray-900">{client.name}</div>
                                <div className="text-sm text-gray-500">{client.email}</div>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <span className={`px-3 py-1 rounded-full text-xs font-medium capitalize ${
                              client.subscription === 'enterprise' 
                                ? 'bg-purple-100 text-purple-800'
                                : client.subscription === 'pro'
                                ? 'bg-blue-100 text-blue-800'
                                : client.subscription === 'basic'
                                ? 'bg-green-100 text-green-800'
                                : 'bg-gray-100 text-gray-800'
                            }`}>
                              {client.subscription}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex flex-wrap gap-1">
                              {(client.accessibleProducts || []).slice(0, 3).map((product, idx) => (
                                <span key={idx} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
                                  {product}
                                </span>
                              ))}
                              {(client.accessibleProducts || []).length > 3 && (
                                <span className="px-2 py-1 bg-gray-200 text-gray-700 text-xs rounded">
                                  +{(client.accessibleProducts || []).length - 3}
                                </span>
                              )}
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                              client.status === 'active' 
                                ? 'bg-green-100 text-green-800' 
                                : 'bg-red-100 text-red-800'
                            }`}>
                              {client.status}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-2">
                              <button
                                onClick={() => handleViewClient(client)}
                                className="p-2 hover:bg-gray-100 rounded-lg"
                                title="View"
                              >
                                <Eye className="w-4 h-4 text-gray-600" />
                              </button>
                              <button
                                onClick={() => handleEditClient(client)}
                                className="p-2 hover:bg-blue-50 rounded-lg"
                                title="Edit"
                              >
                                <Edit className="w-4 h-4 text-blue-600" />
                              </button>
                              <button
                                onClick={() => handleDeleteClick(client)}
                                className="p-2 hover:bg-red-50 rounded-lg"
                                title="Delete"
                              >
                                <Trash2 className="w-4 h-4 text-red-600" />
                              </button>
                              <button className="p-2 hover:bg-gray-100 rounded-lg">
                                <MoreVertical className="w-4 h-4 text-gray-600" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </motion.div>
          )}

          {/* Products Tab */}
          {activeTab === 'products' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-6"
            >
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="text-lg font-semibold">Product Management</h3>
                  <p className="text-gray-600">Manage available products and features</p>
                </div>
                <button
                  onClick={() => setShowProductForm(true)}
                  className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:opacity-90"
                >
                  <Plus className="w-4 h-4" />
                  Add Product
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map((product) => (
                  <div key={product.id} className="bg-white rounded-xl shadow-sm border p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="p-3 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg">
                        <Package className="w-6 h-6 text-purple-600" />
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        product.status === 'active' 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-gray-100 text-gray-800'
                      }`}>
                        {product.status}
                      </span>
                    </div>
                    <h4 className="text-lg font-semibold mb-2">{product.name}</h4>
                    <p className="text-gray-600 text-sm mb-4">ID: {product.code || product.id}</p>
                    <div className="flex justify-between items-center">
                      <span className="text-2xl font-bold text-gray-900">${product.price}</span>
                      <div className="flex gap-2">
                        <button className="p-2 hover:bg-gray-100 rounded-lg">
                          <Edit className="w-4 h-4 text-gray-600" />
                        </button>
                        <button className="p-2 hover:bg-red-50 rounded-lg">
                          <Trash2 className="w-4 h-4 text-red-600" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Security Tab */}
          {activeTab === 'security' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-6"
            >
              <div>
                <h3 className="text-lg font-semibold">Security Settings</h3>
                <p className="text-gray-600">Manage platform security and access controls</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  { title: 'Two-Factor Authentication', icon: Shield, desc: 'Add extra security layer' },
                  { title: 'Session Management', icon: Lock, desc: 'Manage active sessions' },
                  { title: 'IP Whitelisting', icon: Globe, desc: 'Restrict access by IP' },
                  { title: 'Audit Logs', icon: FileText, desc: 'View security logs' },
                ].map((item, idx) => (
                  <div key={idx} className="bg-white rounded-xl shadow-sm border p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="p-3 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg">
                        <item.icon className="w-6 h-6 text-blue-600" />
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" className="sr-only peer" />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                      </label>
                    </div>
                    <h4 className="font-semibold mb-2">{item.title}</h4>
                    <p className="text-gray-600 text-sm">{item.desc}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Settings Tab */}
          {activeTab === 'settings' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-6"
            >
              <div>
                <h3 className="text-lg font-semibold">Platform Settings</h3>
                <p className="text-gray-600">Configure platform preferences</p>
              </div>

              <div className="bg-white rounded-xl shadow-sm border p-6">
                <div className="space-y-6">
                  {[
                    { label: 'Platform Name', value: 'AdminPanel', type: 'text' },
                    { label: 'Contact Email', value: 'support@adminpanel.com', type: 'email' },
                    { label: 'Timezone', value: 'UTC+05:30', type: 'select' },
                    { label: 'DateFormat', value: 'DD/MM/YYYY', type: 'select' },
                  ].map((setting, idx) => (
                    <div key={idx} className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div>
                        <label className="font-medium">{setting.label}</label>
                        <p className="text-sm text-gray-500">Configure {setting.label.toLowerCase()}</p>
                      </div>
                      <div className="md:w-64">
                        {setting.type === 'select' ? (
                          <select className="w-full px-4 py-2 border rounded-lg">
                            <option>{setting.value}</option>
                          </select>
                        ) : (
                          <input
                            type={setting.type}
                            defaultValue={setting.value}
                            className="w-full px-4 py-2 border rounded-lg"
                          />
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </main>
      </div>

      {/* Client Form Modal */}
      {showClientForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
          >
            <div className="sticky top-0 bg-white px-6 py-4 border-b flex justify-between items-center">
              <h3 className="text-xl font-bold">
                {selectedClient ? 'Edit Client' : 'Register New Client'}
              </h3>
              <button
                onClick={() => {
                  setShowClientForm(false);
                  setSelectedClient(null);
                  setClientData({
                    name: '',
                    email: '',
                    password: '',
                    role: 'client',
                    accessibleProducts: [],
                    company: '',
                    phone: '',
                    subscription: 'free',
                    status: 'active'
                  });
                }}
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleClientSubmit} className="p-6 space-y-6">
              {message.text && (
                <div className={`p-4 rounded-lg ${
                  message.type === 'success' 
                    ? 'bg-green-50 text-green-700 border border-green-200' 
                    : 'bg-red-50 text-red-700 border border-red-200'
                }`}>
                  {message.text}
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium mb-2">Full Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={clientData.name}
                    onChange={handleClientChange}
                    required
                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Email *</label>
                  <input
                    type="email"
                    name="email"
                    value={clientData.email}
                    onChange={handleClientChange}
                    required
                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Password *</label>
                  <input
                    type="password"
                    name="password"
                    value={clientData.password}
                    onChange={handleClientChange}
                    required={!selectedClient}
                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="••••••••"
                  />
                  {selectedClient && (
                    <p className="text-xs text-gray-500 mt-1">Leave blank to keep current password</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Company</label>
                  <input
                    type="text"
                    name="company"
                    value={clientData.company}
                    onChange={handleClientChange}
                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Company Name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Phone</label>
                  <input
                    type="tel"
                    name="phone"
                    value={clientData.phone}
                    onChange={handleClientChange}
                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="+1 234 567 890"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Subscription</label>
                  <select
                    name="subscription"
                    value={clientData.subscription}
                    onChange={handleClientChange}
                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="free">Free</option>
                    <option value="basic">Basic ($49/month)</option>
                    <option value="pro">Pro ($99/month)</option>
                    <option value="enterprise">Enterprise ($299/month)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Status</label>
                  <select
                    name="status"
                    value={clientData.status}
                    onChange={handleClientChange}
                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                    <option value="suspended">Suspended</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-4">Product Access Allocation</label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {sampleProducts.map((product) => (
                    <label
                      key={product.id}
                      className={`p-4 border-2 rounded-xl cursor-pointer transition-all ${
                        clientData.accessibleProducts.includes(product.id)
                          ? 'border-indigo-600 bg-indigo-50 shadow-sm'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <input
                        type="checkbox"
                        className="hidden"
                        checked={clientData.accessibleProducts.includes(product.id)}
                        onChange={() => handleProductToggle(product.id)}
                      />
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-lg ${
                          clientData.accessibleProducts.includes(product.id)
                            ? 'bg-indigo-100'
                            : 'bg-gray-100'
                        }`}>
                          <Package className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="font-medium">{product.name}</p>
                          <p className="text-sm text-gray-500">${product.price}/month</p>
                        </div>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              <div className="flex gap-3 pt-4 border-t">
                <button
                  type="button"
                  onClick={() => setShowClientForm(false)}
                  className="px-6 py-3 border rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg disabled:opacity-50 hover:opacity-90 transition-opacity"
                >
                  {loading ? 'Processing...' : selectedClient ? 'Update Client' : 'Create Client Account'}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}

      {/* Product Form Modal */}
      {showProductForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl"
          >
            <div className="px-6 py-4 border-b flex justify-between items-center">
              <h3 className="text-xl font-bold">Add New Product</h3>
              <button
                onClick={() => setShowProductForm(false)}
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleProductSubmit} className="p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium mb-2">Product Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={productData.name}
                    onChange={handleProductChange}
                    required
                    className="w-full px-4 py-2 border rounded-lg"
                    placeholder="e.g., HR Management System"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Product Code *</label>
                  <input
                    type="text"
                    name="code"
                    value={productData.code}
                    onChange={handleProductChange}
                    required
                    className="w-full px-4 py-2 border rounded-lg"
                    placeholder="e.g., HRMS"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Category</label>
                  <select
                    name="category"
                    value={productData.category}
                    onChange={handleProductChange}
                    className="w-full px-4 py-2 border rounded-lg"
                  >
                    <option value="software">Software</option>
                    <option value="service">Service</option>
                    <option value="hardware">Hardware</option>
                    <option value="consulting">Consulting</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Price ($)</label>
                  <input
                    type="number"
                    name="price"
                    value={productData.price}
                    onChange={handleProductChange}
                    className="w-full px-4 py-2 border rounded-lg"
                    placeholder="0"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium mb-2">Description</label>
                  <textarea
                    name="description"
                    value={productData.description}
                    onChange={handleProductChange}
                    rows={3}
                    className="w-full px-4 py-2 border rounded-lg"
                    placeholder="Describe the product features and benefits..."
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-4">
                  <label className="block text-sm font-medium">Features</label>
                  <button
                    type="button"
                    onClick={handleFeatureAdd}
                    className="text-sm text-blue-600 hover:text-blue-700"
                  >
                    + Add Feature
                  </button>
                </div>
                <div className="space-y-2">
                  {productData.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg">
                      <Check className="w-4 h-4 text-green-500" />
                      <span>{feature}</span>
                    </div>
                  ))}
                  {productData.features.length === 0 && (
                    <p className="text-gray-500 text-sm">No features added yet</p>
                  )}
                </div>
              </div>

              <div className="flex gap-3 pt-4 border-t">
                <button
                  type="button"
                  onClick={() => setShowProductForm(false)}
                  className="px-6 py-3 border rounded-lg hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:opacity-90"
                >
                  Add Product
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl shadow-2xl w-full max-w-md"
          >
            <div className="p-6">
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Trash2 className="w-6 h-6 text-red-600" />
              </div>
              <h3 className="text-lg font-bold text-center mb-2">Delete Client</h3>
              <p className="text-gray-600 text-center mb-6">
                Are you sure you want to delete <span className="font-semibold">{clientToDelete?.name}</span>? This action cannot be undone.
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => {
                    setShowDeleteModal(false);
                    setClientToDelete(null);
                  }}
                  className="flex-1 px-6 py-3 border rounded-lg hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  onClick={confirmDelete}
                  className="flex-1 px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700"
                >
                  Delete
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;