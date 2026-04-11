import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Check,
  ChevronDown,
  Edit,
  Eye,
  FileText,
  Globe,
  LayoutDashboard,
  Lock,
  LogOut,
  Package,
  Plus,
  Search,
  Settings,
  Shield,
  Trash2,
  UserPlus,
  Users,
  X,
  Building,
  Phone,
  MapPin,
  Upload,
  File,
  Calendar,
  UserCheck,
  DollarSign,
  User,
  Hash,
  Copy,
  CheckCircle,
  Ticket,
  Percent,
  CalendarRange,
  Tag,
  Gift,
  Clock,
  MapPinned,
  Briefcase,
  CreditCard as PaymentIcon,
  Receipt,
  CheckCircle2,
  AlertCircle,
  RefreshCw,
  Sun,
  Moon,
  Menu,
  ChevronLeft
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const AdminDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  // Dark Mode State
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('adminDarkMode');
    return saved ? JSON.parse(saved) : false;
  });
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Handle responsive sidebar
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setSidebarOpen(true);
        setMobileMenuOpen(false);
      } else {
        setSidebarOpen(false);
      }
    };
    
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Toggle Dark Mode
  useEffect(() => {
    localStorage.setItem('adminDarkMode', JSON.stringify(darkMode));
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // States
  const [activeTab, setActiveTab] = useState('dashboard');
  const [clients, setClients] = useState([]);
  const [products, setProducts] = useState([]);
  const [coupons, setCoupons] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [showClientForm, setShowClientForm] = useState(false);
  const [showProductForm, setShowProductForm] = useState(false);
  const [showCouponForm, setShowCouponForm] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [clientToDelete, setClientToDelete] = useState(null);
  const [productToDelete, setProductToDelete] = useState(null);
  const [couponToDelete, setCouponToDelete] = useState(null);
  const [showViewModal, setShowViewModal] = useState(false);
  const [viewingClient, setViewingClient] = useState(null);
  const [viewingProduct, setViewingProduct] = useState(null);
  const [viewingCoupon, setViewingCoupon] = useState(null);
  const [editingClient, setEditingClient] = useState(null);
  const [editingProduct, setEditingProduct] = useState(null);
  const [editingCoupon, setEditingCoupon] = useState(null);
  const [copiedClientId, setCopiedClientId] = useState(false);
  const [copiedCouponCode, setCopiedCouponCode] = useState(false);
  const [showStatusModal, setShowStatusModal] = useState(false);
  const [selectedClient, setSelectedClient] = useState(null);
  const [selectedStatus, setSelectedStatus] = useState('');

  // Client Form State
  const [clientData, setClientData] = useState({
    name: '',
    email: '',
    mobile: '',
    password: '',
    companyName: '',
    noOfEmployees: '',
    location: '',
    accessibleProducts: [],
    aadhaarCard: null,
    panCard: null,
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
    features: [],
    addedBy: ''
  });

  // Coupon Form State
  const [couponData, setCouponData] = useState({
    code: '',
    description: '',
    discountType: 'percentage',
    discountValue: 0,
    minPurchase: 0,
    maxDiscount: 0,
    startDate: '',
    endDate: '',
    usageLimit: 0,
    usedCount: 0,
    applicableProducts: [],
    status: 'active',
    addedBy: ''
  });

  const API_BASE_URL = 'http://62.72.29.27:5005/api';

  useEffect(() => {
    if (user && user.token) {
      fetchClients();
      fetchProducts();
      fetchCoupons();
    }
  }, [user]);

  const fetchClients = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_BASE_URL}/clients/allclient`, {
        headers: { Authorization: `Bearer ${user.token}` }
      });
      setClients(response.data.clients || []);
    } catch (error) {
      console.error('Error fetching clients:', error);
      setMessage({ type: 'error', text: 'Failed to fetch clients' });
    } finally {
      setLoading(false);
    }
  };

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_BASE_URL}/clients/products`, {
        headers: { Authorization: `Bearer ${user.token}` }
      });
      setProducts(response.data.products || []);
    } catch (error) {
      console.error('Error fetching products:', error);
      setMessage({ type: 'error', text: 'Failed to fetch products' });
    } finally {
      setLoading(false);
    }
  };

  const fetchCoupons = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_BASE_URL}/coupons/allcoupons`, {
        headers: { Authorization: `Bearer ${user.token}` }
      });
      setCoupons(response.data.coupons || []);
    } catch (error) {
      console.error('Error fetching coupons:', error);
      setMessage({ type: 'error', text: 'Failed to fetch coupons' });
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleClientChange = (e) => {
    setClientData({ ...clientData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    const { name, files } = e.target;
    setClientData(prev => ({ ...prev, [name]: files[0] }));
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

    const formData = new FormData();
    formData.append('name', clientData.name);
    formData.append('email', clientData.email);
    formData.append('mobile', clientData.mobile);
    if (clientData.password) formData.append('password', clientData.password);
    formData.append('companyName', clientData.companyName);
    formData.append('noOfEmployees', clientData.noOfEmployees);
    formData.append('location', clientData.location);
    formData.append('accessibleProducts', JSON.stringify(clientData.accessibleProducts));
    formData.append('status', clientData.status);
    
    if (clientData.aadhaarCard) formData.append('aadhaarCard', clientData.aadhaarCard);
    if (clientData.panCard) formData.append('panCard', clientData.panCard);

    try {
      if (editingClient) {
        await axios.put(`${API_BASE_URL}/clients/updateclient/${editingClient._id}`, formData, {
          headers: { Authorization: `Bearer ${user.token}`, 'Content-Type': 'multipart/form-data' }
        });
        setMessage({ type: 'success', text: 'Client updated successfully!' });
      } else {
        await axios.post(`${API_BASE_URL}/clients/addclient`, formData, {
          headers: { Authorization: `Bearer ${user.token}`, 'Content-Type': 'multipart/form-data' }
        });
        setMessage({ type: 'success', text: 'Client created successfully!' });
      }

      setShowClientForm(false);
      setClientData({
        name: '', email: '', mobile: '', password: '', companyName: '',
        noOfEmployees: '', location: '', accessibleProducts: [], aadhaarCard: null, panCard: null, status: 'active'
      });
      setEditingClient(null);
      fetchClients();
      setTimeout(() => setMessage({ type: '', text: '' }), 3000);
    } catch (error) {
      setMessage({ type: 'error', text: error.response?.data?.message || 'Error processing request' });
    } finally {
      setLoading(false);
    }
  };

  const handleProductChange = (e) => {
    setProductData({ ...productData, [e.target.name]: e.target.value });
  };

  const handleFeatureAdd = () => {
    const feature = prompt('Enter feature:');
    if (feature) setProductData(prev => ({ ...prev, features: [...prev.features, feature] }));
  };

  const handleFeatureRemove = (featureToRemove) => {
    setProductData(prev => ({ ...prev, features: prev.features.filter(f => f !== featureToRemove) }));
  };

  const handleProductSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ type: '', text: '' });

    const productToSave = { ...productData, addedBy: user?.name || 'Admin', features: productData.features };

    try {
      if (editingProduct) {
        await axios.put(`${API_BASE_URL}/clients/updateproduct/${editingProduct._id}`, productToSave, {
          headers: { Authorization: `Bearer ${user.token}` }
        });
        setMessage({ type: 'success', text: 'Product updated successfully!' });
      } else {
        await axios.post(`${API_BASE_URL}/clients/createproduct`, productToSave, {
          headers: { Authorization: `Bearer ${user.token}` }
        });
        setMessage({ type: 'success', text: 'Product added successfully!' });
      }

      setShowProductForm(false);
      setProductData({ name: '', code: '', description: '', price: 0, category: 'software', status: 'active', features: [], addedBy: '' });
      setEditingProduct(null);
      fetchProducts();
      setTimeout(() => setMessage({ type: '', text: '' }), 3000);
    } catch (error) {
      setMessage({ type: 'error', text: error.response?.data?.message || 'Error processing product request' });
    } finally {
      setLoading(false);
    }
  };

  const handleViewProduct = (product) => {
    setViewingProduct(product);
    setShowViewModal(true);
  };

  const handleEditProduct = (product) => {
    setEditingProduct(product);
    setProductData({
      name: product.name, code: product.code, description: product.description || '',
      price: product.price, category: product.category, status: product.status,
      features: product.features || [], addedBy: product.addedBy || ''
    });
    setShowProductForm(true);
  };

  const handleDeleteProductClick = (product) => {
    setProductToDelete(product);
    setShowDeleteModal(true);
  };

  const handleCouponChange = (e) => {
    const { name, value } = e.target;
    setCouponData(prev => ({ ...prev, [name]: value }));
  };

  const handleCouponProductToggle = (productId) => {
    setCouponData(prev => ({
      ...prev,
      applicableProducts: prev.applicableProducts.includes(productId)
        ? prev.applicableProducts.filter(id => id !== productId)
        : [...prev.applicableProducts, productId]
    }));
  };

  const handleCouponSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ type: '', text: '' });

    const couponToSave = { ...couponData, addedBy: user?.name || 'Admin' };

    try {
      if (editingCoupon) {
        await axios.put(`${API_BASE_URL}/coupons/update/${editingCoupon._id}`, couponToSave, {
          headers: { Authorization: `Bearer ${user.token}` }
        });
        setMessage({ type: 'success', text: 'Coupon updated successfully!' });
      } else {
        await axios.post(`${API_BASE_URL}/coupons/createcoupon`, couponToSave, {
          headers: { Authorization: `Bearer ${user.token}` }
        });
        setMessage({ type: 'success', text: 'Coupon created successfully!' });
      }

      setShowCouponForm(false);
      setCouponData({
        code: '', description: '', discountType: 'percentage', discountValue: 0, minPurchase: 0,
        maxDiscount: 0, startDate: '', endDate: '', usageLimit: 0, usedCount: 0,
        applicableProducts: [], status: 'active', addedBy: ''
      });
      setEditingCoupon(null);
      fetchCoupons();
      setTimeout(() => setMessage({ type: '', text: '' }), 3000);
    } catch (error) {
      setMessage({ type: 'error', text: error.response?.data?.message || 'Error processing coupon request' });
    } finally {
      setLoading(false);
    }
  };

  const handleViewClient = (client) => {
    setViewingClient(client);
    setShowViewModal(true);
  };

  const handleEditClient = (client) => {
    setEditingClient(client);
    setClientData({
      name: client.name, email: client.email, mobile: client.mobile, password: '',
      companyName: client.companyName || '', noOfEmployees: client.employeesCount || '',
      location: client.location || '', accessibleProducts: client.accessibleProducts?.map(p => p.productId || p) || [],
      status: client.status || 'active', aadhaarCard: null, panCard: null
    });
    setShowClientForm(true);
  };

  const handleDeleteClick = (client) => {
    setClientToDelete(client);
    setShowDeleteModal(true);
  };

  const openStatusModal = (client) => {
    setSelectedClient(client);
    setSelectedStatus(client.status);
    setShowStatusModal(true);
  };

  const updateClientStatus = async () => {
    if (!selectedClient || !selectedStatus) return;
    
    try {
      setLoading(true);
      await axios.put(`${API_BASE_URL}/clients/updateclientsstatus/${selectedClient._id}`, { status: selectedStatus }, {
        headers: { Authorization: `Bearer ${user.token}` }
      });
      
      setMessage({ type: 'success', text: `Client ${selectedClient.name} has been ${selectedStatus === 'active' ? 'activated' : selectedStatus === 'pending' ? 'marked as pending' : 'deactivated'} successfully!` });
      fetchClients();
      setShowStatusModal(false);
      setSelectedClient(null);
      setSelectedStatus('');
      
      if (viewingClient && viewingClient._id === selectedClient._id) {
        setViewingClient({ ...viewingClient, status: selectedStatus });
      }
      
      setTimeout(() => setMessage({ type: '', text: '' }), 3000);
    } catch (error) {
      setMessage({ type: 'error', text: error.response?.data?.message || 'Error updating client status' });
    } finally {
      setLoading(false);
    }
  };

  const handleViewCoupon = (coupon) => {
    setViewingCoupon(coupon);
    setShowViewModal(true);
  };

  const handleEditCoupon = (coupon) => {
    setEditingCoupon(coupon);
    setCouponData({
      code: coupon.code, description: coupon.description, discountType: coupon.discountType,
      discountValue: coupon.discountValue, minPurchase: coupon.minPurchase, maxDiscount: coupon.maxDiscount,
      startDate: coupon.startDate?.split('T')[0] || '', endDate: coupon.endDate?.split('T')[0] || '',
      usageLimit: coupon.usageLimit, usedCount: coupon.usedCount, applicableProducts: coupon.applicableProducts || [],
      status: coupon.status, addedBy: coupon.addedBy || ''
    });
    setShowCouponForm(true);
  };

  const handleDeleteCouponClick = (coupon) => {
    setCouponToDelete(coupon);
    setShowDeleteModal(true);
  };

  const confirmDelete = async () => {
    try {
      if (clientToDelete) {
        await axios.delete(`${API_BASE_URL}/clients/deleteclient/${clientToDelete._id}`, {
          headers: { Authorization: `Bearer ${user.token}` }
        });
        setMessage({ type: 'success', text: 'Client deleted successfully!' });
        fetchClients();
      } else if (productToDelete) {
        await axios.delete(`${API_BASE_URL}/clients/deleteproduct/${productToDelete._id}`, {
          headers: { Authorization: `Bearer ${user.token}` }
        });
        setMessage({ type: 'success', text: 'Product deleted successfully!' });
        fetchProducts();
      } else if (couponToDelete) {
        await axios.delete(`${API_BASE_URL}/coupons/delete/${couponToDelete._id}`, {
          headers: { Authorization: `Bearer ${user.token}` }
        });
        setMessage({ type: 'success', text: 'Coupon deleted successfully!' });
        fetchCoupons();
      }
      setTimeout(() => setMessage({ type: '', text: '' }), 3000);
    } catch (error) {
      setMessage({ type: 'error', text: 'Error deleting item' });
    } finally {
      setShowDeleteModal(false);
      setClientToDelete(null);
      setProductToDelete(null);
      setCouponToDelete(null);
    }
  };

  const copyClientId = (clientId) => {
    navigator.clipboard.writeText(clientId);
    setCopiedClientId(true);
    setTimeout(() => setCopiedClientId(false), 2000);
  };

  const parseLocation = (location) => {
    if (!location) return null;
    if (typeof location === 'object') return location;
    try { return JSON.parse(location); } catch (e) { return { address: location }; }
  };

  const filteredClients = clients.filter(client => {
    const matchesSearch = client.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      client.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (client.mobile && client.mobile.includes(searchTerm)) ||
      (client.companyName && client.companyName.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (client.clientId && client.clientId.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesStatus = filterStatus === 'all' || client.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (product.code && product.code.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesStatus = filterStatus === 'all' || product.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const filteredCoupons = coupons.filter(coupon => {
    const matchesSearch = coupon.code?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      coupon.description?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || coupon.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const stats = {
    totalClients: clients.length,
    activeClients: clients.filter(c => c.status === 'active').length,
    pendingClients: clients.filter(c => c.status === 'pending').length,
    totalProducts: products.length,
    totalCoupons: coupons.length,
    activeCoupons: coupons.filter(c => c.status === 'active').length,
    totalEmployees: clients.reduce((sum, client) => sum + (parseInt(client.employeesCount) || 0), 0),
    totalRevenue: clients.reduce((sum, client) => sum + (client.totalPaidAmount || 0), 0)
  };

  // ✅ Security section removed from sidebarItems
  const sidebarItems = [
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} />, gradient: 'from-blue-500 to-cyan-500' },
    { id: 'clients', label: 'Client Management', icon: <Users size={20} />, gradient: 'from-indigo-500 to-purple-500' },
    { id: 'products', label: 'Products', icon: <Package size={20} />, gradient: 'from-purple-500 to-pink-500' },
    { id: 'coupons', label: 'Coupons', icon: <Ticket size={20} />, gradient: 'from-pink-500 to-rose-500' },
    { id: 'settings', label: 'Settings', icon: <Settings size={20} />, gradient: 'from-gray-500 to-slate-500' },
  ];

  return (
    <div className={`min-h-screen transition-all duration-500 ${darkMode ? 'dark bg-gray-900' : 'bg-gradient-to-br from-gray-50 via-blue-50/30 to-purple-50/30'}`}>
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-r from-pink-400 to-orange-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-indigo-400 to-purple-400 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse animation-delay-4000"></div>
      </div>

      {/* Sidebar Overlay for Mobile */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.aside
        initial={{ x: -280 }}
        animate={{ 
          x: (sidebarOpen && window.innerWidth >= 1024) ? 0 : (mobileMenuOpen ? 0 : -280)
        }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className={`fixed left-0 top-0 h-full z-50 w-72 transition-shadow duration-300 ${
          darkMode ? 'bg-gray-900/95 backdrop-blur-xl border-r border-gray-700/50' : 'bg-white/95 backdrop-blur-xl border-r border-gray-200/50'
        } shadow-2xl lg:shadow-none`}
      >
        <div className="p-6">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 flex items-center justify-center shadow-lg shadow-blue-500/25">
                <LayoutDashboard className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-800'}`}>AdminPanel</h1>
                <p className="text-xs text-gray-500 dark:text-gray-400">Enterprise Edition</p>
              </div>
            </div>
            <button
              onClick={() => {
                if (window.innerWidth < 1024) {
                  setMobileMenuOpen(false);
                } else {
                  setSidebarOpen(false);
                }
              }}
              className={`lg:hidden p-2 rounded-lg ${darkMode ? 'hover:bg-gray-800' : 'hover:bg-gray-100'}`}
            >
              <X size={18} />
            </button>
          </div>

          <div className={`p-4 rounded-2xl mb-6 ${darkMode ? 'bg-gray-800/50' : 'bg-gradient-to-r from-blue-50 to-indigo-50'} backdrop-blur-sm`}>
            <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Welcome back,</p>
            <p className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-800'}`}>{user?.name || 'Administrator'}</p>
          </div>

          <nav className="space-y-2">
            {sidebarItems.map((item) => (
              <motion.button
                key={item.id}
                whileHover={{ x: 5 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => { 
                  setActiveTab(item.id); 
                  if (window.innerWidth < 1024) setMobileMenuOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${
                  activeTab === item.id 
                    ? `bg-gradient-to-r ${item.gradient} text-white shadow-lg`
                    : `${darkMode ? 'text-gray-300 hover:bg-gray-800/50' : 'text-gray-600 hover:bg-gray-100'}`
                }`}
              >
                {item.icon}
                <span className="font-medium">{item.label}</span>
              </motion.button>
            ))}
          </nav>

          <div className="absolute bottom-6 left-6 right-6">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl transition-all duration-300 ${
                darkMode ? 'bg-gray-800 text-yellow-400 hover:bg-gray-700' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
              <span className="text-sm font-medium">{darkMode ? 'Light Mode' : 'Dark Mode'}</span>
            </button>
          </div>
        </div>
      </motion.aside>

      {/* Main Content */}
      <div className={`transition-all duration-300 ${(sidebarOpen && window.innerWidth >= 1024) ? 'lg:ml-72' : 'lg:ml-0'}`}>
        {/* Header - ✅ Bell and Mail icons removed */}
        <header className={`sticky top-0 z-30 backdrop-blur-xl ${darkMode ? 'bg-gray-900/80 border-gray-700/50' : 'bg-white/80 border-gray-200/50'} border-b shadow-sm`}>
          <div className="px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-3">
                {/* Menu Button - Mobile */}
                <button
                  onClick={() => setMobileMenuOpen(true)}
                  className="lg:hidden p-2 rounded-xl transition-all duration-300 hover:bg-gray-100 dark:hover:bg-gray-800"
                >
                  <Menu size={20} className={darkMode ? 'text-white' : 'text-gray-800'} />
                </button>
                
                {/* Menu Button - Desktop */}
                <button
                  onClick={() => setSidebarOpen(!sidebarOpen)}
                  className="hidden lg:block p-2 rounded-xl transition-all duration-300 hover:bg-gray-100 dark:hover:bg-gray-800"
                >
                  {sidebarOpen ? <ChevronLeft size={20} /> : <Menu size={20} />}
                </button>

                <div>
                  <h2 className={`text-xl sm:text-2xl font-bold capitalize ${darkMode ? 'text-white' : 'text-gray-800'}`}>
                    {activeTab === 'dashboard' ? 'Dashboard Overview' : 
                     activeTab === 'clients' ? 'Client Management' :
                     activeTab === 'products' ? 'Product Management' :
                     activeTab === 'coupons' ? 'Coupon Management' : activeTab}
                  </h2>
                  <p className={`text-xs sm:text-sm mt-0.5 sm:mt-1 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    {activeTab === 'dashboard' ? 'Monitor your platform activity' :
                     activeTab === 'clients' ? 'Manage client accounts and permissions' :
                     activeTab === 'products' ? 'Manage available products and features' :
                     activeTab === 'coupons' ? 'Create and manage discount coupons' :
                     'Manage platform settings'}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 sm:gap-3">
                <div className={`h-8 w-px ${darkMode ? 'bg-gray-700' : 'bg-gray-300'}`}></div>
                <div className="flex items-center gap-2 sm:gap-3">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 flex items-center justify-center text-white font-semibold shadow-lg text-sm sm:text-base">
                    {user?.name?.charAt(0) || 'A'}
                  </div>
                  <div className="hidden sm:block">
                    <p className={`font-medium ${darkMode ? 'text-white' : 'text-gray-800'}`}>{user?.name || 'Admin'}</p>
                    <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Administrator</p>
                  </div>
                  <ChevronDown size={16} className={`hidden sm:block ${darkMode ? 'text-gray-400' : 'text-gray-500'}`} />
                </div>
                <button onClick={handleLogout} className={`flex items-center gap-2 px-3 sm:px-4 py-2 rounded-xl transition-all duration-300 ${darkMode ? 'bg-red-500/20 text-red-400 hover:bg-red-500/30' : 'bg-red-50 text-red-600 hover:bg-red-100'}`}>
                  <LogOut size={16} />
                  <span className="hidden sm:inline">Logout</span>
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* Message Alert */}
        <AnimatePresence>
          {message.text && (
            <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="px-4 sm:px-6 lg:px-8 pt-4">
              <div className={`p-4 rounded-xl flex items-center justify-between backdrop-blur-sm ${message.type === 'success' ? 'bg-green-500/10 border border-green-500/20 text-green-600 dark:text-green-400' : 'bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-400'}`}>
                <div className="flex items-center gap-2">
                  {message.type === 'success' && <Check size={18} />}
                  {message.text}
                </div>
                <button onClick={() => setMessage({ type: '', text: '' })} className="p-1 rounded-lg hover:bg-black/10">
                  <X size={16} />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <main className="px-4 sm:px-6 lg:px-8 py-6">
          {/* Dashboard Tab */}
          {activeTab === 'dashboard' && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-6 sm:mb-8">
                {[
                  { label: 'Total Clients', value: stats.totalClients, icon: <Users size={24} />, color: 'blue', change: '+12%' },
                  { label: 'Active Clients', value: stats.activeClients, icon: <UserCheck size={24} />, color: 'green', change: '+8%' },
                  { label: 'Pending Clients', value: stats.pendingClients, icon: <Clock size={24} />, color: 'yellow', change: '-3%' },
                  { label: 'Total Revenue', value: `₹${stats.totalRevenue.toLocaleString()}`, icon: <DollarSign size={24} />, color: 'purple', change: '+23%' },
                ].map((stat, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    whileHover={{ y: -5 }}
                    className={`relative overflow-hidden rounded-2xl backdrop-blur-xl ${darkMode ? 'bg-gray-800/50 border-gray-700/50' : 'bg-white/80 border-gray-200/50'} border shadow-lg`}
                  >
                    <div className="p-4 sm:p-6">
                      <div className="flex justify-between items-start mb-3 sm:mb-4">
                        <div className={`p-2 sm:p-3 rounded-xl bg-gradient-to-br from-${stat.color}-500 to-${stat.color}-600 shadow-lg`}>
                          {stat.icon}
                        </div>
                        <span className={`text-xs sm:text-sm font-medium ${stat.change.startsWith('+') ? 'text-green-500' : 'text-red-500'}`}>
                          {stat.change}
                        </span>
                      </div>
                      <p className={`text-xl sm:text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-800'}`}>{stat.value}</p>
                      <p className={`text-xs sm:text-sm mt-1 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>{stat.label}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className={`rounded-2xl backdrop-blur-xl ${darkMode ? 'bg-gray-800/50 border-gray-700/50' : 'bg-white/80 border-gray-200/50'} border shadow-lg p-4 sm:p-6`}
                  >
                    <div className="flex justify-between items-center mb-4 sm:mb-6">
                      <h3 className={`text-base sm:text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-800'}`}>Recent Clients</h3>
                      <button onClick={() => setActiveTab('clients')} className="text-xs sm:text-sm text-blue-500 hover:text-blue-600">View All →</button>
                    </div>
                    <div className="space-y-3 sm:space-y-4">
                      {clients.slice(0, 5).map((client, idx) => (
                        <motion.div
                          key={client._id}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: idx * 0.1 }}
                          className={`flex items-center justify-between p-3 sm:p-4 rounded-xl transition-all duration-300 ${darkMode ? 'hover:bg-gray-700/50' : 'hover:bg-gray-50'} border ${darkMode ? 'border-gray-700/50' : 'border-gray-100'}`}
                        >
                          <div className="flex items-center gap-2 sm:gap-3">
                            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-r from-blue-100 to-indigo-100 dark:from-blue-900/30 dark:to-indigo-900/30 flex items-center justify-center">
                              <Users className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600 dark:text-blue-400" />
                            </div>
                            <div>
                              <p className={`text-sm sm:text-base font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>{client.name}</p>
                              <p className={`text-xs sm:text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>{client.email}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2 sm:gap-3">
                            <span className={`px-2 sm:px-3 py-1 rounded-full text-[10px] sm:text-xs font-medium ${
                              client.status === 'active' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' :
                              client.status === 'pending' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400' :
                              'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
                            }`}>
                              {client.status}
                            </span>
                            <button onClick={() => handleViewClient(client)} className="p-1 sm:p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-all">
                              <Eye size={14} className="sm:w-4 sm:h-4" />
                            </button>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                </div>

                <div>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className={`rounded-2xl backdrop-blur-xl ${darkMode ? 'bg-gray-800/50 border-gray-700/50' : 'bg-white/80 border-gray-200/50'} border shadow-lg p-4 sm:p-6`}
                  >
                    <h3 className={`text-base sm:text-lg font-semibold mb-3 sm:mb-4 ${darkMode ? 'text-white' : 'text-gray-800'}`}>Quick Actions</h3>
                    <div className="space-y-2 sm:space-y-3">
                      <button onClick={() => { setActiveTab('clients'); setShowClientForm(true); }} className={`w-full flex items-center justify-between p-3 sm:p-4 rounded-xl transition-all duration-300 ${darkMode ? 'bg-blue-900/20 hover:bg-blue-900/30 border border-blue-500/20' : 'bg-gradient-to-r from-blue-50 to-indigo-50 hover:from-blue-100 hover:to-indigo-100'}`}>
                        <div className="flex items-center gap-2 sm:gap-3"><UserPlus size={16} className="sm:w-5 sm:h-5 text-blue-600 dark:text-blue-400" /><span className={`text-sm ${darkMode ? 'text-white' : 'text-gray-800'}`}>Add New Client</span></div><Plus size={14} className="sm:w-4 sm:h-4 text-blue-600 dark:text-blue-400" />
                      </button>
                      <button onClick={() => { setActiveTab('products'); setShowProductForm(true); }} className={`w-full flex items-center justify-between p-3 sm:p-4 rounded-xl transition-all duration-300 ${darkMode ? 'bg-purple-900/20 hover:bg-purple-900/30 border border-purple-500/20' : 'bg-gradient-to-r from-purple-50 to-pink-50 hover:from-purple-100 hover:to-pink-100'}`}>
                        <div className="flex items-center gap-2 sm:gap-3"><Package size={16} className="sm:w-5 sm:h-5 text-purple-600 dark:text-purple-400" /><span className={`text-sm ${darkMode ? 'text-white' : 'text-gray-800'}`}>Add New Product</span></div><Plus size={14} className="sm:w-4 sm:h-4 text-purple-600 dark:text-purple-400" />
                      </button>
                      <button onClick={() => { setActiveTab('coupons'); setShowCouponForm(true); }} className={`w-full flex items-center justify-between p-3 sm:p-4 rounded-xl transition-all duration-300 ${darkMode ? 'bg-pink-900/20 hover:bg-pink-900/30 border border-pink-500/20' : 'bg-gradient-to-r from-pink-50 to-rose-50 hover:from-pink-100 hover:to-rose-100'}`}>
                        <div className="flex items-center gap-2 sm:gap-3"><Ticket size={16} className="sm:w-5 sm:h-5 text-pink-600 dark:text-pink-400" /><span className={`text-sm ${darkMode ? 'text-white' : 'text-gray-800'}`}>Create New Coupon</span></div><Plus size={14} className="sm:w-4 sm:h-4 text-pink-600 dark:text-pink-400" />
                      </button>
                    </div>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    className={`mt-4 sm:mt-6 rounded-2xl backdrop-blur-xl ${darkMode ? 'bg-gray-800/50 border-gray-700/50' : 'bg-white/80 border-gray-200/50'} border shadow-lg p-4 sm:p-6`}
                  >
                    <h3 className={`text-base sm:text-lg font-semibold mb-3 sm:mb-4 ${darkMode ? 'text-white' : 'text-gray-800'}`}>Platform Stats</h3>
                    <div className="space-y-2 sm:space-y-3">
                      <div className="flex justify-between items-center">
                        <span className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Total Products</span>
                        <span className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-800'}`}>{stats.totalProducts}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Active Coupons</span>
                        <span className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-800'}`}>{stats.activeCoupons}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Total Employees</span>
                        <span className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-800'}`}>{stats.totalEmployees}</span>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </div>
            </>
          )}

          {/* Clients Tab */}
          {activeTab === 'clients' && (
            <div className="space-y-4 sm:space-y-6">
              <div className={`rounded-2xl backdrop-blur-xl ${darkMode ? 'bg-gray-800/50 border-gray-700/50' : 'bg-white/80 border-gray-200/50'} border shadow-lg p-4 sm:p-6`}>
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div>
                    <h3 className={`text-base sm:text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-800'}`}>Manage Clients</h3>
                    <p className={`text-xs sm:text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Create, edit, and manage client accounts</p>
                  </div>
                  <button onClick={() => setShowClientForm(true)} className="flex items-center gap-2 px-3 sm:px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-500/25 hover:shadow-xl transition-all text-sm sm:text-base">
                    <UserPlus size={16} /> Add Client
                  </button>
                </div>
                <div className="mt-4 sm:mt-6 flex flex-col sm:flex-row gap-3 sm:gap-4">
                  <div className="flex-1 relative">
                    <Search size={16} className="sm:w-5 sm:h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    <input type="text" placeholder="Search clients..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className={`w-full pl-9 sm:pl-10 pr-3 sm:pr-4 py-2 rounded-xl border transition-all duration-300 focus:ring-2 focus:ring-blue-500 text-sm ${darkMode ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' : 'bg-white border-gray-200 text-gray-800'}`} />
                  </div>
                  <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} className={`px-3 sm:px-4 py-2 rounded-xl border transition-all duration-300 focus:ring-2 focus:ring-blue-500 text-sm ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-200 text-gray-800'}`}>
                    <option value="all">All Status</option>
                    <option value="active">Active</option>
                    <option value="pending">Pending</option>
                    <option value="inactive">Inactive</option>
                  </select>
                </div>
              </div>

              <div className={`rounded-2xl backdrop-blur-xl ${darkMode ? 'bg-gray-800/50 border-gray-700/50' : 'bg-white/80 border-gray-200/50'} border shadow-lg overflow-hidden`}>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[600px]">
                    <thead className={darkMode ? 'bg-gray-900/50' : 'bg-gray-50'}>
                      <tr>
                        <th className="px-4 sm:px-6 py-3 sm:py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400">Client</th>
                        <th className="px-4 sm:px-6 py-3 sm:py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400">Client ID</th>
                        <th className="px-4 sm:px-6 py-3 sm:py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400">Contact</th>
                        <th className="px-4 sm:px-6 py-3 sm:py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400">Status</th>
                        <th className="px-4 sm:px-6 py-3 sm:py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                      {filteredClients.map((client, idx) => (
                        <motion.tr key={client._id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: idx * 0.05 }} className={`transition-all duration-300 ${darkMode ? 'hover:bg-gray-700/50' : 'hover:bg-gray-50'}`}>
                          <td className="px-4 sm:px-6 py-3 sm:py-4">
                            <div className={`font-medium text-sm sm:text-base ${darkMode ? 'text-white' : 'text-gray-900'}`}>{client.name}</div>
                            <div className={`text-xs sm:text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>{client.email}</div>
                          </td>
                          <td className="px-4 sm:px-6 py-3 sm:py-4">
                            <div className="flex items-center gap-2">
                              <span className={`text-xs sm:text-sm font-mono ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>{client.clientId || 'N/A'}</span>
                              {client.clientId && (
                                <button onClick={() => copyClientId(client.clientId)} className="p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-700 transition-all">
                                  {copiedClientId ? <Check size={10} className="sm:w-3 sm:h-3 text-green-500" /> : <Copy size={10} className="sm:w-3 sm:h-3" />}
                                </button>
                              )}
                            </div>
                           </td>
                          <td className="px-4 sm:px-6 py-3 sm:py-4">
                            <div className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>{client.mobile}</div>
                            <div className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>{client.companyName}</div>
                           </td>
                          <td className="px-4 sm:px-6 py-3 sm:py-4">
                            <span className={`px-2 sm:px-3 py-1 rounded-full text-[10px] sm:text-xs font-medium ${
                              client.status === 'active' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' :
                              client.status === 'pending' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400' :
                              'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
                            }`}>
                              {client.status}
                            </span>
                           </td>
                          <td className="px-4 sm:px-6 py-3 sm:py-4">
                            <div className="flex gap-1 sm:gap-2">
                              <button onClick={() => handleViewClient(client)} className="p-1 sm:p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-all" title="View Details">
                                <Eye size={14} className="sm:w-4 sm:h-4" />
                              </button>
                              <button onClick={() => handleEditClient(client)} className="p-1 sm:p-2 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-all" title="Edit">
                                <Edit size={14} className="sm:w-4 sm:h-4 text-blue-600 dark:text-blue-400" />
                              </button>
                              <button onClick={() => handleDeleteClick(client)} className="p-1 sm:p-2 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/30 transition-all" title="Delete">
                                <Trash2 size={14} className="sm:w-4 sm:h-4 text-red-600 dark:text-red-400" />
                              </button>
                            </div>
                           </td>
                        </motion.tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Products Tab */}
          {activeTab === 'products' && (
            <div className="space-y-4 sm:space-y-6">
              <div className={`rounded-2xl backdrop-blur-xl ${darkMode ? 'bg-gray-800/50 border-gray-700/50' : 'bg-white/80 border-gray-200/50'} border shadow-lg p-4 sm:p-6`}>
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div>
                    <h3 className={`text-base sm:text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-800'}`}>Product Management</h3>
                    <p className={`text-xs sm:text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Manage available products and features</p>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
                    <div className="relative flex-1 sm:flex-initial">
                      <Search size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                      <input type="text" placeholder="Search products..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className={`w-full sm:w-64 pl-9 pr-3 sm:pr-4 py-2 rounded-xl border transition-all duration-300 focus:ring-2 focus:ring-purple-500 text-sm ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-200 text-gray-800'}`} />
                    </div>
                    <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} className={`px-3 sm:px-4 py-2 rounded-xl border transition-all duration-300 focus:ring-2 focus:ring-purple-500 text-sm ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-200 text-gray-800'}`}>
                      <option value="all">All Status</option>
                      <option value="active">Active</option>
                      <option value="inactive">Inactive</option>
                    </select>
                    <button onClick={() => setShowProductForm(true)} className="flex items-center gap-2 px-3 sm:px-4 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg shadow-purple-500/25 hover:shadow-xl transition-all text-sm sm:text-base">
                      <Plus size={16} /> Add Product
                    </button>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                {filteredProducts.map((product, idx) => (
                  <motion.div
                    key={product._id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: idx * 0.1 }}
                    whileHover={{ y: -5 }}
                    className={`rounded-2xl backdrop-blur-xl ${darkMode ? 'bg-gray-800/50 border-gray-700/50' : 'bg-white/80 border-gray-200/50'} border shadow-lg overflow-hidden`}
                  >
                    <div className="p-4 sm:p-6">
                      <div className="flex justify-between items-start mb-3 sm:mb-4">
                        <div className="p-2 sm:p-3 rounded-xl bg-gradient-to-r from-purple-100 to-pink-100 dark:from-purple-900/30 dark:to-pink-900/30">
                          <Package size={20} className="sm:w-6 sm:h-6 text-purple-600 dark:text-purple-400" />
                        </div>
                        <span className={`px-2 sm:px-3 py-1 rounded-full text-[10px] sm:text-xs font-medium ${product.status === 'active' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' : 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-400'}`}>
                          {product.status}
                        </span>
                      </div>
                      <h4 className={`text-base sm:text-lg font-semibold mb-1 ${darkMode ? 'text-white' : 'text-gray-800'}`}>{product.name}</h4>
                      <p className={`text-xs sm:text-sm mb-2 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Code: {product.code}</p>
                      <p className={`text-xs sm:text-sm mb-3 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>{product.description || 'No description'}</p>
                      <div className="flex justify-between items-center pt-3 sm:pt-4 border-t border-gray-200 dark:border-gray-700">
                        <span className={`text-xl sm:text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-800'}`}>₹{product.price}</span>
                        <div className="flex gap-1 sm:gap-2">
                          <button onClick={() => handleViewProduct(product)} className="p-1 sm:p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"><Eye size={14} className="sm:w-4 sm:h-4" /></button>
                          <button onClick={() => handleEditProduct(product)} className="p-1 sm:p-2 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-all"><Edit size={14} className="sm:w-4 sm:h-4 text-blue-600 dark:text-blue-400" /></button>
                          <button onClick={() => handleDeleteProductClick(product)} className="p-1 sm:p-2 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/30 transition-all"><Trash2 size={14} className="sm:w-4 sm:h-4 text-red-600 dark:text-red-400" /></button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {/* Coupons Tab */}
          {activeTab === 'coupons' && (
            <div className="space-y-4 sm:space-y-6">
              <div className={`rounded-2xl backdrop-blur-xl ${darkMode ? 'bg-gray-800/50 border-gray-700/50' : 'bg-white/80 border-gray-200/50'} border shadow-lg p-4 sm:p-6`}>
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div>
                    <h3 className={`text-base sm:text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-800'}`}>Coupon Management</h3>
                    <p className={`text-xs sm:text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Create and manage discount coupons</p>
                  </div>
                  <button onClick={() => setShowCouponForm(true)} className="flex items-center gap-2 px-3 sm:px-4 py-2 rounded-xl bg-gradient-to-r from-pink-600 to-rose-600 text-white shadow-lg shadow-pink-500/25 hover:shadow-xl transition-all text-sm sm:text-base">
                    <Plus size={16} /> Create Coupon
                  </button>
                </div>
                <div className="mt-4 sm:mt-6 flex flex-col sm:flex-row gap-3 sm:gap-4">
                  <div className="flex-1 relative">
                    <Search size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    <input type="text" placeholder="Search coupons..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className={`w-full pl-9 sm:pl-10 pr-3 sm:pr-4 py-2 rounded-xl border transition-all duration-300 focus:ring-2 focus:ring-pink-500 text-sm ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-200 text-gray-800'}`} />
                  </div>
                  <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} className={`px-3 sm:px-4 py-2 rounded-xl border transition-all duration-300 focus:ring-2 focus:ring-pink-500 text-sm ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-200 text-gray-800'}`}>
                    <option value="all">All Status</option>
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                {filteredCoupons.map((coupon, idx) => (
                  <motion.div
                    key={coupon._id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: idx * 0.1 }}
                    whileHover={{ y: -5 }}
                    className={`rounded-2xl backdrop-blur-xl ${darkMode ? 'bg-gray-800/50 border-gray-700/50' : 'bg-white/80 border-gray-200/50'} border shadow-lg overflow-hidden`}
                  >
                    <div className="p-4 sm:p-6">
                      <div className="flex justify-between items-start mb-3 sm:mb-4">
                        <div className="p-2 sm:p-3 rounded-xl bg-gradient-to-r from-pink-100 to-rose-100 dark:from-pink-900/30 dark:to-rose-900/30">
                          <Ticket size={20} className="sm:w-6 sm:h-6 text-pink-600 dark:text-pink-400" />
                        </div>
                        <span className={`px-2 sm:px-3 py-1 rounded-full text-[10px] sm:text-xs font-medium ${coupon.status === 'active' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' : 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-400'}`}>
                          {coupon.status}
                        </span>
                      </div>
                      <h4 className={`text-lg sm:text-xl font-bold mb-1 ${darkMode ? 'text-white' : 'text-gray-800'}`}>{coupon.code}</h4>
                      <p className={`text-xs sm:text-sm mb-3 sm:mb-4 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>{coupon.description}</p>
                      <div className="space-y-1 sm:space-y-2">
                        <div className="flex items-center gap-2">
                          <Percent size={12} className="sm:w-4 sm:h-4 text-pink-600 dark:text-pink-400" />
                          <span className={`text-xs sm:text-sm ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>{coupon.discountType === 'percentage' ? `${coupon.discountValue}% off` : `₹${coupon.discountValue} off`}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <CalendarRange size={12} className="sm:w-4 sm:h-4 text-pink-600 dark:text-pink-400" />
                          <span className={`text-[10px] sm:text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>{new Date(coupon.startDate).toLocaleDateString()} - {new Date(coupon.endDate).toLocaleDateString()}</span>
                        </div>
                      </div>
                      <div className="flex justify-between items-center pt-3 sm:pt-4 mt-3 sm:mt-4 border-t border-gray-200 dark:border-gray-700">
                        <div className="flex gap-1 sm:gap-2">
                          <button onClick={() => handleViewCoupon(coupon)} className="p-1 sm:p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"><Eye size={14} className="sm:w-4 sm:h-4" /></button>
                          <button onClick={() => handleEditCoupon(coupon)} className="p-1 sm:p-2 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-all"><Edit size={14} className="sm:w-4 sm:h-4 text-blue-600 dark:text-blue-400" /></button>
                          <button onClick={() => handleDeleteCouponClick(coupon)} className="p-1 sm:p-2 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/30 transition-all"><Trash2 size={14} className="sm:w-4 sm:h-4 text-red-600 dark:text-red-400" /></button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {/* Settings Tab */}
          {activeTab === 'settings' && (
            <div className="space-y-4 sm:space-y-6">
              <div className={`rounded-2xl backdrop-blur-xl ${darkMode ? 'bg-gray-800/50 border-gray-700/50' : 'bg-white/80 border-gray-200/50'} border shadow-lg p-4 sm:p-6`}>
                <h3 className={`text-base sm:text-lg font-semibold mb-1 sm:mb-2 ${darkMode ? 'text-white' : 'text-gray-800'}`}>Platform Settings</h3>
                <p className={`text-xs sm:text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Configure platform preferences and system settings</p>
              </div>
              <div className={`rounded-2xl backdrop-blur-xl ${darkMode ? 'bg-gray-800/50 border-gray-700/50' : 'bg-white/80 border-gray-200/50'} border shadow-lg p-4 sm:p-6`}>
                <div className="space-y-4 sm:space-y-6">
                  {[
                    { label: 'Platform Name', value: 'AdminPanel', type: 'text', desc: 'The name of your platform' },
                    { label: 'Contact Email', value: 'support@adminpanel.com', type: 'email', desc: 'Support and notification email' },
                    { label: 'Timezone', value: 'Asia/Kolkata', type: 'select', options: ['UTC+00:00', 'UTC+05:30', 'UTC-05:00', 'UTC+08:00'], desc: 'Default timezone for the platform' },
                    { label: 'Date Format', value: 'DD/MM/YYYY', type: 'select', options: ['DD/MM/YYYY', 'MM/DD/YYYY', 'YYYY-MM-DD'], desc: 'Date display format' }
                  ].map((setting, idx) => (
                    <div key={idx} className="flex flex-col md:flex-row md:items-center justify-between gap-3 sm:gap-4 p-3 sm:p-4 rounded-xl transition-all duration-300 hover:bg-gray-50 dark:hover:bg-gray-700/50">
                      <div>
                        <label className={`text-sm sm:text-base font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>{setting.label}</label>
                        <p className={`text-xs sm:text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>{setting.desc}</p>
                      </div>
                      <div className="md:w-80">
                        {setting.type === 'select' ? (
                          <select className={`w-full px-3 sm:px-4 py-2 rounded-xl border transition-all duration-300 focus:ring-2 focus:ring-blue-500 text-sm ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-200 text-gray-800'}`}>
                            {setting.options?.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                          </select>
                        ) : (
                          <input type={setting.type} defaultValue={setting.value} className={`w-full px-3 sm:px-4 py-2 rounded-xl border transition-all duration-300 focus:ring-2 focus:ring-blue-500 text-sm ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-200 text-gray-800'}`} />
                        )}
                      </div>
                    </div>
                  ))}
                  <div className="pt-3 sm:pt-4 border-t border-gray-200 dark:border-gray-700">
                    <button className="px-4 sm:px-6 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-500/25 hover:shadow-xl transition-all text-sm sm:text-base">
                      Save Changes
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Client Form Modal */}
      {showClientForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className={`rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
            <div className={`sticky top-0 px-4 sm:px-6 py-3 sm:py-4 border-b flex justify-between items-center ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
              <h3 className={`text-lg sm:text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>{editingClient ? 'Edit Client' : 'Register New Client'}</h3>
              <button onClick={() => { setShowClientForm(false); setEditingClient(null); }} className={`p-2 rounded ${darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'}`}><X className="w-5 h-5" /></button>
            </div>
            <form onSubmit={handleClientSubmit} className="p-4 sm:p-6 space-y-4 sm:space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                <div><label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Full Name *</label><input type="text" name="name" value={clientData.name} onChange={handleClientChange} required className={`w-full px-3 sm:px-4 py-2 rounded-lg border transition-all duration-300 focus:ring-2 focus:ring-blue-500 text-sm ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-200 text-gray-800'}`} placeholder="John Doe" /></div>
                <div><label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Email *</label><input type="email" name="email" value={clientData.email} onChange={handleClientChange} required className={`w-full px-3 sm:px-4 py-2 rounded-lg border transition-all duration-300 focus:ring-2 focus:ring-blue-500 text-sm ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-200 text-gray-800'}`} placeholder="john@example.com" /></div>
                <div><label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Mobile Number *</label><input type="tel" name="mobile" value={clientData.mobile} onChange={handleClientChange} required className={`w-full px-3 sm:px-4 py-2 rounded-lg border transition-all duration-300 focus:ring-2 focus:ring-blue-500 text-sm ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-200 text-gray-800'}`} placeholder="9876543210" /></div>
                {!editingClient && <div><label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Password *</label><input type="password" name="password" value={clientData.password} onChange={handleClientChange} required className={`w-full px-3 sm:px-4 py-2 rounded-lg border transition-all duration-300 focus:ring-2 focus:ring-blue-500 text-sm ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-200 text-gray-800'}`} placeholder="••••••••" /></div>}
                <div><label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Company Name</label><input type="text" name="companyName" value={clientData.companyName} onChange={handleClientChange} className={`w-full px-3 sm:px-4 py-2 rounded-lg border transition-all duration-300 focus:ring-2 focus:ring-blue-500 text-sm ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-200 text-gray-800'}`} placeholder="Company Name" /></div>
                <div><label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Number of Employees</label><input type="number" name="noOfEmployees" value={clientData.noOfEmployees} onChange={handleClientChange} className={`w-full px-3 sm:px-4 py-2 rounded-lg border transition-all duration-300 focus:ring-2 focus:ring-blue-500 text-sm ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-200 text-gray-800'}`} placeholder="50" /></div>
                <div><label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Location</label><input type="text" name="location" value={clientData.location} onChange={handleClientChange} className={`w-full px-3 sm:px-4 py-2 rounded-lg border transition-all duration-300 focus:ring-2 focus:ring-blue-500 text-sm ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-200 text-gray-800'}`} placeholder="City, Country" /></div>
                <div><label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Status</label><select name="status" value={clientData.status} onChange={handleClientChange} className={`w-full px-3 sm:px-4 py-2 rounded-lg border transition-all duration-300 focus:ring-2 focus:ring-blue-500 text-sm ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-200 text-gray-800'}`}><option value="active">Active</option><option value="pending">Pending</option><option value="inactive">Inactive</option></select></div>
                <div className="md:col-span-2"><label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Aadhaar Card</label><input type="file" name="aadhaarCard" onChange={handleFileChange} accept=".jpg,.jpeg,.png,.pdf" className={`w-full px-3 sm:px-4 py-2 rounded-lg border text-sm ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-200 text-gray-800'}`} /></div>
                <div className="md:col-span-2"><label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>PAN Card</label><input type="file" name="panCard" onChange={handleFileChange} accept=".jpg,.jpeg,.png,.pdf" className={`w-full px-3 sm:px-4 py-2 rounded-lg border text-sm ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-200 text-gray-800'}`} /></div>
              </div>
              <div><label className={`block text-sm font-medium mb-3 sm:mb-4 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Product Access Allocation</label><div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">{products.map((product) => (<label key={product._id} className={`p-3 sm:p-4 border-2 rounded-xl cursor-pointer transition-all duration-300 ${clientData.accessibleProducts.includes(product._id) ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-900/30' : darkMode ? 'border-gray-700 bg-gray-800' : 'border-gray-200'}`}><input type="checkbox" className="hidden" checked={clientData.accessibleProducts.includes(product._id)} onChange={() => handleProductToggle(product._id)} /><div className="flex items-center gap-2 sm:gap-3"><div className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700"><Package className="w-4 h-4" /></div><div><p className={`text-sm font-medium ${darkMode ? 'text-white' : 'text-gray-800'}`}>{product.name}</p><p className="text-xs text-gray-500">₹{product.price}/month</p></div></div></label>))}</div></div>
              <div className="flex gap-3 pt-3 sm:pt-4 border-t border-gray-200 dark:border-gray-700"><button type="button" onClick={() => setShowClientForm(false)} className={`flex-1 px-4 sm:px-6 py-2 sm:py-3 rounded-lg border transition-all duration-300 text-sm ${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-200 text-gray-700 hover:bg-gray-50'}`}>Cancel</button><button type="submit" disabled={loading} className="flex-1 px-4 sm:px-6 py-2 sm:py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg shadow-lg hover:shadow-xl transition-all disabled:opacity-50 text-sm">{loading ? 'Processing...' : editingClient ? 'Update Client' : 'Create Client Account'}</button></div>
            </form>
          </motion.div>
        </div>
      )}

      {/* Product Form Modal */}
      {showProductForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className={`rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
            <div className={`sticky top-0 px-4 sm:px-6 py-3 sm:py-4 border-b flex justify-between items-center ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
              <h3 className={`text-lg sm:text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>{editingProduct ? 'Edit Product' : 'Add New Product'}</h3>
              <button onClick={() => { setShowProductForm(false); setEditingProduct(null); }} className={`p-2 rounded ${darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'}`}><X className="w-5 h-5" /></button>
            </div>
            <form onSubmit={handleProductSubmit} className="p-4 sm:p-6 space-y-4 sm:space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                <div><label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Product Name *</label><input type="text" name="name" value={productData.name} onChange={handleProductChange} required className={`w-full px-3 sm:px-4 py-2 rounded-lg border transition-all duration-300 focus:ring-2 focus:ring-purple-500 text-sm ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-200 text-gray-800'}`} /></div>
                <div><label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Product Code *</label><input type="text" name="code" value={productData.code} onChange={handleProductChange} required className={`w-full px-3 sm:px-4 py-2 rounded-lg border transition-all duration-300 focus:ring-2 focus:ring-purple-500 text-sm ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-200 text-gray-800'}`} /></div>
                <div className="md:col-span-2"><label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Description</label><textarea name="description" value={productData.description} onChange={handleProductChange} rows="3" className={`w-full px-3 sm:px-4 py-2 rounded-lg border transition-all duration-300 focus:ring-2 focus:ring-purple-500 text-sm ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-200 text-gray-800'}`}></textarea></div>
                <div><label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Price (₹/month) *</label><input type="number" name="price" value={productData.price} onChange={handleProductChange} required min="0" step="0.01" className={`w-full px-3 sm:px-4 py-2 rounded-lg border transition-all duration-300 focus:ring-2 focus:ring-purple-500 text-sm ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-200 text-gray-800'}`} /></div>
                <div><label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Category *</label><select name="category" value={productData.category} onChange={handleProductChange} className={`w-full px-3 sm:px-4 py-2 rounded-lg border transition-all duration-300 focus:ring-2 focus:ring-purple-500 text-sm ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-200 text-gray-800'}`}><option value="software">Software</option><option value="service">Service</option><option value="hardware">Hardware</option></select></div>
                <div><label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Status</label><select name="status" value={productData.status} onChange={handleProductChange} className={`w-full px-3 sm:px-4 py-2 rounded-lg border transition-all duration-300 focus:ring-2 focus:ring-purple-500 text-sm ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-200 text-gray-800'}`}><option value="active">Active</option><option value="inactive">Inactive</option></select></div>
                <div><label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Added By</label><input type="text" name="addedBy" value={productData.addedBy || user?.name || ''} onChange={handleProductChange} className={`w-full px-3 sm:px-4 py-2 rounded-lg border transition-all duration-300 focus:ring-2 focus:ring-purple-500 text-sm ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-200 text-gray-800 bg-gray-50'}`} readOnly /></div>
                <div className="md:col-span-2"><label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Features</label><div className="flex flex-wrap gap-2 mb-3">{productData.features.map((feature, idx) => (<span key={idx} className="px-2 sm:px-3 py-1 bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400 rounded-full text-xs sm:text-sm flex items-center gap-2">{feature}<button type="button" onClick={() => handleFeatureRemove(feature)}><X className="w-3 h-3" /></button></span>))}</div><button type="button" onClick={handleFeatureAdd} className="flex items-center gap-2 px-3 sm:px-4 py-2 border border-purple-300 rounded-lg text-purple-600 dark:border-purple-600 dark:text-purple-400 text-sm"> <Plus className="w-4 h-4" /> Add Feature</button></div>
              </div>
              <div className="flex gap-3 pt-3 sm:pt-4 border-t border-gray-200 dark:border-gray-700"><button type="button" onClick={() => setShowProductForm(false)} className={`flex-1 px-4 sm:px-6 py-2 sm:py-3 rounded-lg border transition-all duration-300 text-sm ${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-200 text-gray-700 hover:bg-gray-50'}`}>Cancel</button><button type="submit" disabled={loading} className="flex-1 px-4 sm:px-6 py-2 sm:py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg shadow-lg hover:shadow-xl transition-all disabled:opacity-50 text-sm">{loading ? 'Processing...' : editingProduct ? 'Update Product' : 'Add Product'}</button></div>
            </form>
          </motion.div>
        </div>
      )}

      {/* Coupon Form Modal */}
      {showCouponForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className={`rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
            <div className={`sticky top-0 px-4 sm:px-6 py-3 sm:py-4 border-b flex justify-between items-center ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
              <h3 className={`text-lg sm:text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>{editingCoupon ? 'Edit Coupon' : 'Create New Coupon'}</h3>
              <button onClick={() => { setShowCouponForm(false); setEditingCoupon(null); }} className={`p-2 rounded ${darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'}`}><X className="w-5 h-5" /></button>
            </div>
            <form onSubmit={handleCouponSubmit} className="p-4 sm:p-6 space-y-4 sm:space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                <div><label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Coupon Code *</label><input type="text" name="code" value={couponData.code} onChange={handleCouponChange} required className={`w-full px-3 sm:px-4 py-2 rounded-lg border transition-all duration-300 focus:ring-2 focus:ring-pink-500 text-sm ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-200 text-gray-800'}`} placeholder="SUMMER20" /></div>
                <div><label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Description *</label><input type="text" name="description" value={couponData.description} onChange={handleCouponChange} required className={`w-full px-3 sm:px-4 py-2 rounded-lg border transition-all duration-300 focus:ring-2 focus:ring-pink-500 text-sm ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-200 text-gray-800'}`} placeholder="20% off on summer special" /></div>
                <div><label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Discount Type</label><select name="discountType" value={couponData.discountType} onChange={handleCouponChange} className={`w-full px-3 sm:px-4 py-2 rounded-lg border transition-all duration-300 focus:ring-2 focus:ring-pink-500 text-sm ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-200 text-gray-800'}`}><option value="percentage">Percentage (%)</option><option value="fixed">Fixed Amount (₹)</option></select></div>
                <div><label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>{couponData.discountType === 'percentage' ? 'Discount Percentage *' : 'Discount Amount *'}</label><input type="number" name="discountValue" value={couponData.discountValue} onChange={handleCouponChange} required min="0" step={couponData.discountType === 'percentage' ? "1" : "0.01"} className={`w-full px-3 sm:px-4 py-2 rounded-lg border transition-all duration-300 focus:ring-2 focus:ring-pink-500 text-sm ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-200 text-gray-800'}`} /></div>
                <div><label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Minimum Purchase (₹)</label><input type="number" name="minPurchase" value={couponData.minPurchase} onChange={handleCouponChange} min="0" step="0.01" className={`w-full px-3 sm:px-4 py-2 rounded-lg border transition-all duration-300 focus:ring-2 focus:ring-pink-500 text-sm ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-200 text-gray-800'}`} /></div>
                <div><label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Maximum Discount (₹)</label><input type="number" name="maxDiscount" value={couponData.maxDiscount} onChange={handleCouponChange} min="0" step="0.01" className={`w-full px-3 sm:px-4 py-2 rounded-lg border transition-all duration-300 focus:ring-2 focus:ring-pink-500 text-sm ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-200 text-gray-800'}`} /></div>
                <div><label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Start Date *</label><input type="date" name="startDate" value={couponData.startDate} onChange={handleCouponChange} required className={`w-full px-3 sm:px-4 py-2 rounded-lg border transition-all duration-300 focus:ring-2 focus:ring-pink-500 text-sm ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-200 text-gray-800'}`} /></div>
                <div><label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>End Date *</label><input type="date" name="endDate" value={couponData.endDate} onChange={handleCouponChange} required className={`w-full px-3 sm:px-4 py-2 rounded-lg border transition-all duration-300 focus:ring-2 focus:ring-pink-500 text-sm ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-200 text-gray-800'}`} /></div>
                <div><label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Usage Limit (0 = unlimited)</label><input type="number" name="usageLimit" value={couponData.usageLimit} onChange={handleCouponChange} min="0" className={`w-full px-3 sm:px-4 py-2 rounded-lg border transition-all duration-300 focus:ring-2 focus:ring-pink-500 text-sm ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-200 text-gray-800'}`} /></div>
                <div><label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Status</label><select name="status" value={couponData.status} onChange={handleCouponChange} className={`w-full px-3 sm:px-4 py-2 rounded-lg border transition-all duration-300 focus:ring-2 focus:ring-pink-500 text-sm ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-200 text-gray-800'}`}><option value="active">Active</option><option value="inactive">Inactive</option></select></div>
                <div><label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Added By</label><input type="text" name="addedBy" value={couponData.addedBy || user?.name || ''} onChange={handleCouponChange} className={`w-full px-3 sm:px-4 py-2 rounded-lg border transition-all duration-300 focus:ring-2 focus:ring-pink-500 text-sm ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-200 text-gray-800 bg-gray-50'}`} readOnly /></div>
              </div>
              <div><label className={`block text-sm font-medium mb-3 sm:mb-4 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Applicable Products (Leave empty for all)</label><div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">{products.map((product) => (<label key={product._id} className={`p-3 sm:p-4 border-2 rounded-xl cursor-pointer transition-all duration-300 ${couponData.applicableProducts.includes(product._id) ? 'border-pink-600 bg-pink-50 dark:bg-pink-900/30' : darkMode ? 'border-gray-700 bg-gray-800' : 'border-gray-200'}`}><input type="checkbox" className="hidden" checked={couponData.applicableProducts.includes(product._id)} onChange={() => handleCouponProductToggle(product._id)} /><div className="flex items-center gap-2 sm:gap-3"><div className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700"><Package className="w-4 h-4" /></div><div><p className={`text-sm font-medium ${darkMode ? 'text-white' : 'text-gray-800'}`}>{product.name}</p><p className="text-xs text-gray-500">₹{product.price}/month</p></div></div></label>))}</div></div>
              <div className="flex gap-3 pt-3 sm:pt-4 border-t border-gray-200 dark:border-gray-700"><button type="button" onClick={() => setShowCouponForm(false)} className={`flex-1 px-4 sm:px-6 py-2 sm:py-3 rounded-lg border transition-all duration-300 text-sm ${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-200 text-gray-700 hover:bg-gray-50'}`}>Cancel</button><button type="submit" disabled={loading} className="flex-1 px-4 sm:px-6 py-2 sm:py-3 bg-gradient-to-r from-pink-600 to-rose-600 text-white rounded-lg shadow-lg hover:shadow-xl transition-all disabled:opacity-50 text-sm">{loading ? 'Processing...' : editingCoupon ? 'Update Coupon' : 'Create Coupon'}</button></div>
            </form>
          </motion.div>
        </div>
      )}

      {/* View Modal */}
      {showViewModal && (viewingClient || viewingProduct || viewingCoupon) && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className={`rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
            <div className={`sticky top-0 px-4 sm:px-6 py-3 sm:py-4 border-b flex justify-between items-center ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
              <h3 className={`text-lg sm:text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                {viewingClient && 'Client Details'}
                {viewingProduct && 'Product Details'}
                {viewingCoupon && 'Coupon Details'}
              </h3>
              <button onClick={() => { setShowViewModal(false); setViewingClient(null); setViewingProduct(null); setViewingCoupon(null); }} className={`p-2 rounded ${darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'}`}>
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-4 sm:p-6 space-y-4 sm:space-y-6">
              {viewingClient && (
                <>
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                    <div className="flex items-center gap-3 sm:gap-4">
                      <div className={`w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center ${darkMode ? 'bg-gray-700' : 'bg-gradient-to-r from-blue-100 to-indigo-100'}`}>
                        <Users className={`w-8 h-8 sm:w-10 sm:h-10 ${darkMode ? 'text-gray-400' : 'text-blue-600'}`} />
                      </div>
                      <div>
                        <h4 className={`text-xl sm:text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>{viewingClient.name}</h4>
                        <div className="flex items-center gap-2 mt-1">
                          <Phone className={`w-3 h-3 sm:w-4 sm:h-4 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`} />
                          <span className={`text-xs sm:text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>{viewingClient.mobile}</span>
                        </div>
                        <div className="flex items-center gap-2 mt-1">
                          <span className={`text-xs sm:text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>{viewingClient.email}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <span className={`px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-medium ${
                        viewingClient.status === 'active' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' : 
                        viewingClient.status === 'pending' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400' : 
                        'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
                      }`}>
                        {viewingClient.status}
                      </span>
                      <button onClick={() => openStatusModal(viewingClient)} className="flex items-center gap-1 sm:gap-2 px-2 sm:px-4 py-1 sm:py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:opacity-90 text-xs sm:text-sm">
                        <RefreshCw className="w-3 h-3 sm:w-4 sm:h-4" /> Change Status
                      </button>
                    </div>
                  </div>

                  {viewingClient.clientId && (
                    <div className={`rounded-lg p-3 sm:p-4 ${darkMode ? 'bg-gray-700/50' : 'bg-gray-50'}`}>
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <Hash className={`w-4 h-4 sm:w-5 sm:h-5 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`} />
                          <span className={`text-xs sm:text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Client ID:</span>
                          <span className={`text-xs sm:text-sm font-mono ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>{viewingClient.clientId}</span>
                        </div>
                        <button onClick={() => copyClientId(viewingClient.clientId)} className={`flex items-center gap-1 px-2 sm:px-3 py-1 rounded-lg border transition-all duration-300 text-xs sm:text-sm ${darkMode ? 'bg-gray-800 border-gray-600 hover:bg-gray-700' : 'bg-white border-gray-200 hover:bg-gray-50'}`}>
                          {copiedClientId ? <><CheckCircle className="w-3 h-3 sm:w-4 sm:h-4 text-green-500" /><span>Copied!</span></> : <><Copy className="w-3 h-3 sm:w-4 sm:h-4" /><span>Copy</span></>}
                        </button>
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                    <div className="space-y-3 sm:space-y-4">
                      <h5 className={`text-sm sm:text-base font-semibold flex items-center gap-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}><Briefcase className="w-4 h-4" /> Business Information</h5>
                      <div className="space-y-2 sm:space-y-3">
                        <div><p className={`text-xs sm:text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Company Name</p><p className={`text-sm sm:text-base font-medium ${darkMode ? 'text-gray-300' : 'text-gray-800'}`}>{viewingClient.companyName || 'N/A'}</p></div>
                        <div><p className={`text-xs sm:text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Employees Count</p><p className={`text-sm sm:text-base font-medium ${darkMode ? 'text-gray-300' : 'text-gray-800'}`}>{viewingClient.employeesCount || '0'} employees</p></div>
                        <div><p className={`text-xs sm:text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Total Paid Amount</p><p className="text-sm sm:text-base font-medium text-green-600 dark:text-green-400">₹{viewingClient.totalPaidAmount || 0}</p></div>
                        <div><p className={`text-xs sm:text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Registration Date</p><p className={`text-sm sm:text-base font-medium ${darkMode ? 'text-gray-300' : 'text-gray-800'}`}>{new Date(viewingClient.createdAt).toLocaleString()}</p></div>
                      </div>
                    </div>

                    <div className="space-y-3 sm:space-y-4">
                      <h5 className={`text-sm sm:text-base font-semibold flex items-center gap-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}><MapPin className="w-4 h-4" /> Location Details</h5>
                      <div className="space-y-2 sm:space-y-3">
                        {(() => {
                          const location = parseLocation(viewingClient.location);
                          if (location) {
                            return (
                              <>
                                <div><p className={`text-xs sm:text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Address</p><p className={`text-sm sm:text-base font-medium ${darkMode ? 'text-gray-300' : 'text-gray-800'}`}>{location.address || viewingClient.location}</p></div>
                                {location.city && <div><p className={`text-xs sm:text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>City</p><p className={`text-sm sm:text-base font-medium ${darkMode ? 'text-gray-300' : 'text-gray-800'}`}>{location.city}</p></div>}
                                {location.state && <div><p className={`text-xs sm:text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>State</p><p className={`text-sm sm:text-base font-medium ${darkMode ? 'text-gray-300' : 'text-gray-800'}`}>{location.state}</p></div>}
                                {location.pincode && <div><p className={`text-xs sm:text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Pincode</p><p className={`text-sm sm:text-base font-medium ${darkMode ? 'text-gray-300' : 'text-gray-800'}`}>{location.pincode}</p></div>}
                                {location.country && <div><p className={`text-xs sm:text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Country</p><p className={`text-sm sm:text-base font-medium ${darkMode ? 'text-gray-300' : 'text-gray-800'}`}>{location.country}</p></div>}
                              </>
                            );
                          }
                          return <div><p className="text-sm font-medium text-gray-500">Location not provided</p></div>;
                        })()}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 pt-3 sm:pt-4 border-t border-gray-200 dark:border-gray-700">
                    <button onClick={() => { setShowViewModal(false); handleEditClient(viewingClient); }} className="flex-1 px-4 sm:px-6 py-2 sm:py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg shadow-lg hover:shadow-xl transition-all text-sm sm:text-base"><Edit className="w-4 h-4 inline mr-2" /> Edit Client</button>
                    <button onClick={() => { setShowViewModal(false); handleDeleteClick(viewingClient); }} className="flex-1 px-4 sm:px-6 py-2 sm:py-3 bg-red-600 text-white rounded-lg shadow-lg hover:shadow-xl transition-all text-sm sm:text-base"><Trash2 className="w-4 h-4 inline mr-2" /> Delete Client</button>
                  </div>
                </>
              )}

              {viewingProduct && (
                <>
                  <div className="flex items-center gap-3 sm:gap-4">
                    <div className={`w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center ${darkMode ? 'bg-gray-700' : 'bg-gradient-to-r from-purple-100 to-pink-100'}`}>
                      <Package className={`w-8 h-8 sm:w-10 sm:h-10 ${darkMode ? 'text-gray-400' : 'text-purple-600'}`} />
                    </div>
                    <div>
                      <h4 className={`text-xl sm:text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>{viewingProduct.name}</h4>
                      <p className={`text-xs sm:text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Code: {viewingProduct.code}</p>
                      <p className={`text-xs sm:text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>₹{viewingProduct.price}/month</p>
                    </div>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-3 pt-3 sm:pt-4 border-t border-gray-200 dark:border-gray-700">
                    <button onClick={() => { setShowViewModal(false); handleEditProduct(viewingProduct); }} className="flex-1 px-4 sm:px-6 py-2 sm:py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg shadow-lg hover:shadow-xl transition-all text-sm sm:text-base">Edit Product</button>
                    <button onClick={() => { setShowViewModal(false); handleDeleteProductClick(viewingProduct); }} className="flex-1 px-4 sm:px-6 py-2 sm:py-3 bg-red-600 text-white rounded-lg shadow-lg hover:shadow-xl transition-all text-sm sm:text-base">Delete Product</button>
                  </div>
                </>
              )}

              {viewingCoupon && (
                <>
                  <div className="flex items-center gap-3 sm:gap-4">
                    <div className={`w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center ${darkMode ? 'bg-gray-700' : 'bg-gradient-to-r from-pink-100 to-rose-100'}`}>
                      <Ticket className={`w-8 h-8 sm:w-10 sm:h-10 ${darkMode ? 'text-gray-400' : 'text-pink-600'}`} />
                    </div>
                    <div>
                      <h4 className={`text-xl sm:text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>{viewingCoupon.code}</h4>
                      <p className={`text-xs sm:text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>{viewingCoupon.description}</p>
                    </div>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-3 pt-3 sm:pt-4 border-t border-gray-200 dark:border-gray-700">
                    <button onClick={() => { setShowViewModal(false); handleEditCoupon(viewingCoupon); }} className="flex-1 px-4 sm:px-6 py-2 sm:py-3 bg-gradient-to-r from-pink-600 to-rose-600 text-white rounded-lg shadow-lg hover:shadow-xl transition-all text-sm sm:text-base">Edit Coupon</button>
                    <button onClick={() => { setShowViewModal(false); handleDeleteCouponClick(viewingCoupon); }} className="flex-1 px-4 sm:px-6 py-2 sm:py-3 bg-red-600 text-white rounded-lg shadow-lg hover:shadow-xl transition-all text-sm sm:text-base">Delete Coupon</button>
                  </div>
                </>
              )}
            </div>
          </motion.div>
        </div>
      )}

      {/* Status Change Modal */}
      {showStatusModal && selectedClient && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className={`rounded-2xl shadow-2xl w-full max-w-md ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
            <div className="p-4 sm:p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className={`text-lg sm:text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>Change Client Status</h3>
                <button onClick={() => setShowStatusModal(false)} className={`p-2 rounded ${darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'}`}><X className="w-5 h-5" /></button>
              </div>
              <div className="mb-4 sm:mb-6">
                <p className={`text-sm sm:text-base ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Client: <span className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>{selectedClient.name}</span></p>
                <p className={`text-sm sm:text-base mb-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Current Status: 
                  <span className={`ml-2 px-2 py-1 rounded-full text-xs font-medium ${
                    selectedClient.status === 'active' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' : 
                    selectedClient.status === 'pending' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400' : 
                    'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
                  }`}>
                    {selectedClient.status}
                  </span>
                </p>
                <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Select New Status</label>
                <select value={selectedStatus} onChange={(e) => setSelectedStatus(e.target.value)} className={`w-full px-3 sm:px-4 py-2 rounded-lg border transition-all duration-300 focus:ring-2 focus:ring-blue-500 text-sm ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-200 text-gray-800'}`}>
                  <option value="active">Active</option>
                  <option value="pending">Pending</option>
                  <option value="inactive">Inactive</option>
                </select>
              </div>
              <div className="flex gap-3">
                <button onClick={() => setShowStatusModal(false)} className={`flex-1 px-4 sm:px-6 py-2 sm:py-3 rounded-lg border transition-all duration-300 text-sm ${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-200 text-gray-700 hover:bg-gray-50'}`}>Cancel</button>
                <button onClick={updateClientStatus} disabled={loading} className="flex-1 px-4 sm:px-6 py-2 sm:py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg shadow-lg hover:shadow-xl transition-all disabled:opacity-50 text-sm">{loading ? 'Updating...' : 'Update Status'}</button>
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className={`rounded-2xl shadow-2xl w-full max-w-md ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
            <div className="p-4 sm:p-6">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                <Trash2 className="w-5 h-5 sm:w-6 sm:h-6 text-red-600 dark:text-red-400" />
              </div>
              <h3 className={`text-base sm:text-lg font-bold text-center mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Delete {clientToDelete ? 'Client' : productToDelete ? 'Product' : 'Coupon'}</h3>
              <p className={`text-sm text-center mb-4 sm:mb-6 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Are you sure you want to delete {clientToDelete?.name || productToDelete?.name || couponToDelete?.code}? This action cannot be undone.</p>
              <div className="flex gap-3">
                <button onClick={() => setShowDeleteModal(false)} className={`flex-1 px-4 sm:px-6 py-2 sm:py-3 rounded-lg border transition-all duration-300 text-sm ${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-200 text-gray-700 hover:bg-gray-50'}`}>Cancel</button>
                <button onClick={confirmDelete} className="flex-1 px-4 sm:px-6 py-2 sm:py-3 bg-red-600 text-white rounded-lg shadow-lg hover:shadow-xl transition-all text-sm">Delete</button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;