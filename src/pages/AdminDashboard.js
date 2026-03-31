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
  X,
  Building,
  Phone,
  MapPin,
  Users as UsersIcon,
  Upload,
  EyeOff,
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
  RefreshCw
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const AdminDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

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

  // API Base URL
  const API_BASE_URL = 'http://localhost:5001/api';

  // Fetch all data on component mount
  useEffect(() => {
    if (user && user.token) {
      fetchClients();
      fetchProducts();
      fetchCoupons();
    }
  }, [user]);

  // Fetch Clients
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

  // Fetch Products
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

  // Fetch Coupons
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

  // Handle Logout
  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  // Client Form Handlers
  const handleClientChange = (e) => {
    setClientData({ ...clientData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    const { name, files } = e.target;
    setClientData(prev => ({
      ...prev,
      [name]: files[0]
    }));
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
    
    if (clientData.aadhaarCard) {
      formData.append('aadhaarCard', clientData.aadhaarCard);
    }
    if (clientData.panCard) {
      formData.append('panCard', clientData.panCard);
    }

    try {
      if (editingClient) {
        await axios.put(
          `${API_BASE_URL}/clients/updateclient/${editingClient._id}`,
          formData,
          {
            headers: { 
              Authorization: `Bearer ${user.token}`,
              'Content-Type': 'multipart/form-data'
            }
          }
        );
        setMessage({ type: 'success', text: 'Client updated successfully!' });
      } else {
        await axios.post(
          `${API_BASE_URL}/clients/addclient`,
          formData,
          {
            headers: { 
              Authorization: `Bearer ${user.token}`,
              'Content-Type': 'multipart/form-data'
            }
          }
        );
        setMessage({ type: 'success', text: 'Client created successfully!' });
      }

      setShowClientForm(false);
      setClientData({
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
      setEditingClient(null);
      fetchClients();
      setTimeout(() => setMessage({ type: '', text: '' }), 3000);
    } catch (error) {
      setMessage({ 
        type: 'error', 
        text: error.response?.data?.message || 'Error processing request' 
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

  const handleFeatureRemove = (featureToRemove) => {
    setProductData(prev => ({
      ...prev,
      features: prev.features.filter(feature => feature !== featureToRemove)
    }));
  };

  const handleProductSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ type: '', text: '' });

    const productToSave = {
      ...productData,
      addedBy: user?.name || 'Admin',
      features: productData.features
    };

    try {
      if (editingProduct) {
        await axios.put(
          `${API_BASE_URL}/clients/updateproduct/${editingProduct._id}`,
          productToSave,
          {
            headers: { Authorization: `Bearer ${user.token}` }
          }
        );
        setMessage({ type: 'success', text: 'Product updated successfully!' });
      } else {
        await axios.post(
          `${API_BASE_URL}/clients/createproduct`,
          productToSave,
          {
            headers: { Authorization: `Bearer ${user.token}` }
          }
        );
        setMessage({ type: 'success', text: 'Product added successfully!' });
      }

      setShowProductForm(false);
      setProductData({
        name: '',
        code: '',
        description: '',
        price: 0,
        category: 'software',
        status: 'active',
        features: [],
        addedBy: ''
      });
      setEditingProduct(null);
      fetchProducts();
      setTimeout(() => setMessage({ type: '', text: '' }), 3000);
    } catch (error) {
      setMessage({ 
        type: 'error', 
        text: error.response?.data?.message || 'Error processing product request' 
      });
    } finally {
      setLoading(false);
    }
  };

  // Product Actions
  const handleViewProduct = (product) => {
    setViewingProduct(product);
    setShowViewModal(true);
  };

  const handleEditProduct = (product) => {
    setEditingProduct(product);
    setProductData({
      name: product.name,
      code: product.code,
      description: product.description || '',
      price: product.price,
      category: product.category,
      status: product.status,
      features: product.features || [],
      addedBy: product.addedBy || ''
    });
    setShowProductForm(true);
  };

  const handleDeleteProductClick = (product) => {
    setProductToDelete(product);
    setShowDeleteModal(true);
  };

  const handleProductStatusToggle = async (product) => {
    try {
      const newStatus = product.status === 'active' ? 'inactive' : 'active';
      await axios.put(
        `${API_BASE_URL}/products/${product._id}/status`,
        { status: newStatus },
        { headers: { Authorization: `Bearer ${user.token}` } }
      );
      setMessage({ type: 'success', text: `Product ${newStatus === 'active' ? 'activated' : 'deactivated'} successfully!` });
      fetchProducts();
      setTimeout(() => setMessage({ type: '', text: '' }), 3000);
    } catch (error) {
      setMessage({ type: 'error', text: 'Error updating product status' });
    }
  };

  // Coupon Form Handlers
  const handleCouponChange = (e) => {
    const { name, value } = e.target;
    setCouponData(prev => ({
      ...prev,
      [name]: value
    }));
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

    const couponToSave = {
      ...couponData,
      addedBy: user?.name || 'Admin'
    };

    try {
      if (editingCoupon) {
        await axios.put(
          `${API_BASE_URL}/coupons/update/${editingCoupon._id}`,
          couponToSave,
          {
            headers: { Authorization: `Bearer ${user.token}` }
          }
        );
        setMessage({ type: 'success', text: 'Coupon updated successfully!' });
      } else {
        await axios.post(
          `${API_BASE_URL}/coupons/createcoupon`,
          couponToSave,
          {
            headers: { Authorization: `Bearer ${user.token}` }
          }
        );
        setMessage({ type: 'success', text: 'Coupon created successfully!' });
      }

      setShowCouponForm(false);
      setCouponData({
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
      setEditingCoupon(null);
      fetchCoupons();
      setTimeout(() => setMessage({ type: '', text: '' }), 3000);
    } catch (error) {
      setMessage({ 
        type: 'error', 
        text: error.response?.data?.message || 'Error processing coupon request' 
      });
    } finally {
      setLoading(false);
    }
  };

  // Client Actions
  const handleViewClient = (client) => {
    setViewingClient(client);
    setShowViewModal(true);
  };

  const handleEditClient = (client) => {
    setEditingClient(client);
    setClientData({
      name: client.name,
      email: client.email,
      mobile: client.mobile,
      password: '',
      companyName: client.companyName || '',
      noOfEmployees: client.employeesCount || '',
      location: client.location || '',
      accessibleProducts: client.accessibleProducts?.map(p => p.productId || p) || [],
      status: client.status || 'active',
      aadhaarCard: null,
      panCard: null
    });
    setShowClientForm(true);
  };

  const handleDeleteClick = (client) => {
    setClientToDelete(client);
    setShowDeleteModal(true);
  };

  // New function to open status change modal
  const openStatusModal = (client) => {
    setSelectedClient(client);
    setSelectedStatus(client.status);
    setShowStatusModal(true);
  };

  // Update client status
  const updateClientStatus = async () => {
    if (!selectedClient || !selectedStatus) return;
    
    try {
      setLoading(true);
      const response = await axios.put(
        `${API_BASE_URL}/clients/updateclientsstatus/${selectedClient._id}`,
        { status: selectedStatus },
        { headers: { Authorization: `Bearer ${user.token}` } }
      );
      
      setMessage({ 
        type: 'success', 
        text: `Client ${selectedClient.name} has been ${selectedStatus === 'active' ? 'activated' : selectedStatus === 'pending' ? 'marked as pending' : 'deactivated'} successfully!` 
      });
      
      fetchClients();
      setShowStatusModal(false);
      setSelectedClient(null);
      setSelectedStatus('');
      
      // If viewing modal is open, update the viewing client
      if (viewingClient && viewingClient._id === selectedClient._id) {
        setViewingClient({ ...viewingClient, status: selectedStatus });
      }
      
      setTimeout(() => setMessage({ type: '', text: '' }), 3000);
    } catch (error) {
      setMessage({ 
        type: 'error', 
        text: error.response?.data?.message || 'Error updating client status' 
      });
    } finally {
      setLoading(false);
    }
  };

  const handleStatusToggle = async (client) => {
    try {
      const newStatus = client.status === 'active' ? 'inactive' : 'active';
      await axios.put(
        `${API_BASE_URL}/clients/updateclientsstatus/${client._id}/status`,
        { status: newStatus },
        { headers: { Authorization: `Bearer ${user.token}` } }
      );
      
      setMessage({ type: 'success', text: `Client ${newStatus === 'active' ? 'activated' : 'deactivated'} successfully!` });
      fetchClients();
      setTimeout(() => setMessage({ type: '', text: '' }), 3000);
    } catch (error) {
      setMessage({ type: 'error', text: 'Error updating status' });
    }
  };

  // Coupon Actions
  const handleViewCoupon = (coupon) => {
    setViewingCoupon(coupon);
    setShowViewModal(true);
  };

  const handleEditCoupon = (coupon) => {
    setEditingCoupon(coupon);
    setCouponData({
      code: coupon.code,
      description: coupon.description,
      discountType: coupon.discountType,
      discountValue: coupon.discountValue,
      minPurchase: coupon.minPurchase,
      maxDiscount: coupon.maxDiscount,
      startDate: coupon.startDate?.split('T')[0] || '',
      endDate: coupon.endDate?.split('T')[0] || '',
      usageLimit: coupon.usageLimit,
      usedCount: coupon.usedCount,
      applicableProducts: coupon.applicableProducts || [],
      status: coupon.status,
      addedBy: coupon.addedBy || ''
    });
    setShowCouponForm(true);
  };

  const handleDeleteCouponClick = (coupon) => {
    setCouponToDelete(coupon);
    setShowDeleteModal(true);
  };

  const handleCouponStatusToggle = async (coupon) => {
    try {
      const newStatus = coupon.status === 'active' ? 'inactive' : 'active';
      await axios.put(
        `${API_BASE_URL}/coupons/${coupon._id}/status`,
        { status: newStatus },
        { headers: { Authorization: `Bearer ${user.token}` } }
      );
      
      setMessage({ type: 'success', text: `Coupon ${newStatus === 'active' ? 'activated' : 'deactivated'} successfully!` });
      fetchCoupons();
      setTimeout(() => setMessage({ type: '', text: '' }), 3000);
    } catch (error) {
      setMessage({ type: 'error', text: 'Error updating coupon status' });
    }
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

  // Copy functions
  const copyClientId = (clientId) => {
    navigator.clipboard.writeText(clientId);
    setCopiedClientId(true);
    setTimeout(() => setCopiedClientId(false), 2000);
  };

  const copyCouponCode = (code) => {
    navigator.clipboard.writeText(code);
    setCopiedCouponCode(true);
    setTimeout(() => setCopiedCouponCode(false), 2000);
  };

  // Parse location if it's a string
  const parseLocation = (location) => {
    if (!location) return null;
    if (typeof location === 'object') return location;
    try {
      return JSON.parse(location);
    } catch (e) {
      return { address: location };
    }
  };

  // Filter clients
  const filteredClients = clients.filter(client => {
    const matchesSearch = 
      client.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      client.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (client.mobile && client.mobile.includes(searchTerm)) ||
      (client.companyName && client.companyName.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (client.clientId && client.clientId.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesStatus = filterStatus === 'all' || client.status === filterStatus;
    
    return matchesSearch && matchesStatus;
  });

  // Filter products
  const filteredProducts = products.filter(product => {
    const matchesSearch = 
      product.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (product.code && product.code.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (product.description && product.description.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesStatus = filterStatus === 'all' || product.status === filterStatus;
    
    return matchesSearch && matchesStatus;
  });

  // Filter coupons
  const filteredCoupons = coupons.filter(coupon => {
    const matchesSearch = 
      coupon.code?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      coupon.description?.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = filterStatus === 'all' || coupon.status === filterStatus;
    
    return matchesSearch && matchesStatus;
  });

  // Dashboard Stats
  const stats = {
    totalClients: clients.length,
    activeClients: clients.filter(c => c.status === 'active').length,
    pendingClients: clients.filter(c => c.status === 'pending').length,
    totalProducts: products.length,
    totalCoupons: coupons.length,
    activeCoupons: coupons.filter(c => c.status === 'active').length,
    totalEmployees: clients.reduce((sum, client) => sum + (parseInt(client.employeesCount) || 0), 0),
    totalRevenue: clients.reduce((sum, client) => {
      return sum + (client.totalPaidAmount || 0);
    }, 0)
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <div className="w-64 bg-gradient-to-b from-gray-900 to-gray-800 text-white fixed h-full hidden lg:block">
        <div className="p-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center">
              <LayoutDashboard className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold">AdminPanel</h1>
              <p className="text-xs text-gray-400">Enterprise Edition</p>
            </div>
          </div>
          <div className="mt-6 text-sm text-gray-300">
            <p>Welcome back,</p>
            <p className="font-semibold">{user?.name}</p>
          </div>
        </div>

        <nav className="mt-8 px-4">
          <div className="space-y-1">
            <button onClick={() => setActiveTab('dashboard')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${activeTab === 'dashboard' ? 'bg-gray-700 text-white' : 'hover:bg-gray-700/50 text-gray-300'}`}>
              <LayoutDashboard className="w-5 h-5" /> Dashboard
            </button>
            <button onClick={() => setActiveTab('clients')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${activeTab === 'clients' ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white' : 'hover:bg-gray-700/50 text-gray-300'}`}>
              <Users className="w-5 h-5" /> Client Management
            </button>
            <button onClick={() => setActiveTab('products')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${activeTab === 'products' ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white' : 'hover:bg-gray-700/50 text-gray-300'}`}>
              <Package className="w-5 h-5" /> Products
            </button>
            <button onClick={() => setActiveTab('coupons')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${activeTab === 'coupons' ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white' : 'hover:bg-gray-700/50 text-gray-300'}`}>
              <Ticket className="w-5 h-5" /> Coupons
            </button>
            <button onClick={() => setActiveTab('security')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${activeTab === 'security' ? 'bg-gray-700 text-white' : 'hover:bg-gray-700/50 text-gray-300'}`}>
              <Shield className="w-5 h-5" /> Security
            </button>
            <button onClick={() => setActiveTab('settings')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${activeTab === 'settings' ? 'bg-gray-700 text-white' : 'hover:bg-gray-700/50 text-gray-300'}`}>
              <Settings className="w-5 h-5" /> Settings
            </button>
          </div>

          <div className="mt-12 px-4">
            <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-700">
              <p className="text-sm text-gray-300">Need help?</p>
              <p className="text-xs text-gray-500 mt-1">Contact our support team</p>
              <button className="mt-3 w-full text-sm bg-gray-700 hover:bg-gray-600 py-2 rounded-lg">Get Help</button>
            </div>
          </div>
        </nav>
      </div>

      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-gray-900 to-gray-800 text-white p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center">
              <LayoutDashboard className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-lg font-bold">AdminPanel</h1>
              <p className="text-xs text-gray-400">Enterprise Edition</p>
            </div>
          </div>
          <button className="p-2"><MoreVertical className="w-6 h-6" /></button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 lg:ml-64">
        {/* Header */}
        <header className="bg-white border-b shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div>
                <h2 className="text-2xl font-bold text-gray-800 capitalize">
                  {activeTab === 'dashboard' ? 'Dashboard Overview' : 
                   activeTab === 'clients' ? 'Client Management' :
                   activeTab === 'products' ? 'Product Management' :
                   activeTab === 'coupons' ? 'Coupon Management' : activeTab.replace('-', ' ')}
                </h2>
                <p className="text-gray-600 text-sm">
                  {activeTab === 'dashboard' ? 'Monitor your platform activity' :
                   activeTab === 'clients' ? 'Manage client accounts and permissions' :
                   activeTab === 'products' ? 'Manage available products and features' :
                   activeTab === 'coupons' ? 'Create and manage discount coupons' :
                   'Manage platform settings'}
                </p>
              </div>

              <div className="flex items-center gap-4">
                <button className="p-2 hover:bg-gray-100 rounded-full relative">
                  <Bell className="w-5 h-5 text-gray-600" />
                  <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                </button>
                <button className="p-2 hover:bg-gray-100 rounded-full"><Mail className="w-5 h-5 text-gray-600" /></button>
                <div className="h-8 w-px bg-gray-300"></div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white font-semibold">
                    {user?.name?.charAt(0)}
                  </div>
                  <div className="hidden md:block">
                    <p className="font-medium text-gray-800">{user?.name}</p>
                    <p className="text-xs text-gray-500">Administrator</p>
                  </div>
                  <ChevronDown className="w-4 h-4 text-gray-500" />
                </div>
                <button onClick={handleLogout} className="flex items-center gap-2 px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100">
                  <LogOut className="w-4 h-4" />
                  <span className="hidden md:inline">Logout</span>
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* Message Alert */}
        {message.text && (
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-4">
            <div className={`p-4 rounded-lg flex items-center justify-between ${message.type === 'success' ? 'bg-green-50 text-green-700 border border-green-200' : 'bg-red-50 text-red-700 border border-red-200'}`}>
              <div className="flex items-center gap-2">{message.type === 'success' && <Check className="w-5 h-5" />}{message.text}</div>
              <button onClick={() => setMessage({ type: '', text: '' })}><X className="w-4 h-4" /></button>
            </div>
          </motion.div>
        )}

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          {/* Dashboard Tab */}
          {activeTab === 'dashboard' && (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <motion.div className="bg-white rounded-xl shadow-sm border p-6">
                  <div className="flex items-center justify-between">
                    <div><p className="text-sm text-gray-600">Total Clients</p><p className="text-2xl font-bold mt-2">{stats.totalClients}</p></div>
                    <div className="p-3 rounded-lg bg-blue-50"><Users className="w-6 h-6 text-blue-600" /></div>
                  </div>
                </motion.div>
                <motion.div className="bg-white rounded-xl shadow-sm border p-6">
                  <div className="flex items-center justify-between">
                    <div><p className="text-sm text-gray-600">Active Clients</p><p className="text-2xl font-bold mt-2">{stats.activeClients}</p></div>
                    <div className="p-3 rounded-lg bg-green-50"><UserCheck className="w-6 h-6 text-green-600" /></div>
                  </div>
                </motion.div>
                <motion.div className="bg-white rounded-xl shadow-sm border p-6">
                  <div className="flex items-center justify-between">
                    <div><p className="text-sm text-gray-600">Pending Clients</p><p className="text-2xl font-bold mt-2">{stats.pendingClients}</p></div>
                    <div className="p-3 rounded-lg bg-yellow-50"><Clock className="w-6 h-6 text-yellow-600" /></div>
                  </div>
                </motion.div>
                <motion.div className="bg-white rounded-xl shadow-sm border p-6">
                  <div className="flex items-center justify-between">
                    <div><p className="text-sm text-gray-600">Total Revenue</p><p className="text-2xl font-bold mt-2">₹{stats.totalRevenue}</p></div>
                    <div className="p-3 rounded-lg bg-indigo-50"><DollarSign className="w-6 h-6 text-indigo-600" /></div>
                  </div>
                </motion.div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                  <div className="bg-white rounded-xl shadow-sm border p-6">
                    <div className="flex justify-between items-center mb-6"><h3 className="text-lg font-semibold">Recent Clients</h3><button onClick={() => setActiveTab('clients')} className="text-blue-600 text-sm">View All →</button></div>
                    <div className="space-y-4">
                      {clients.slice(0, 5).map((client) => (
                        <div key={client._id} className="flex items-center justify-between p-4 hover:bg-gray-50 rounded-lg border border-gray-100">
                          <div className="flex items-center gap-3">
                            <div className="w-12 h-12 bg-gradient-to-r from-blue-100 to-indigo-100 rounded-full flex items-center justify-center"><Users className="w-6 h-6 text-blue-600" /></div>
                            <div><p className="font-medium text-gray-900">{client.name}</p><p className="text-sm text-gray-500">{client.email}</p></div>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className={`px-3 py-1 rounded-full text-xs font-medium ${client.status === 'active' ? 'bg-green-100 text-green-800' : client.status === 'pending' ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'}`}>{client.status}</span>
                            <button onClick={() => handleViewClient(client)} className="p-1 hover:bg-gray-100 rounded"><Eye className="w-4 h-4 text-gray-500" /></button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                <div>
                  <div className="bg-white rounded-xl shadow-sm border p-6">
                    <h3 className="text-lg font-semibold mb-6">Quick Actions</h3>
                    <div className="space-y-3">
                      <button onClick={() => { setActiveTab('clients'); setShowClientForm(true); }} className="w-full flex items-center justify-between p-4 bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-100 rounded-lg">
                        <div className="flex items-center gap-3"><UserPlus className="w-5 h-5 text-blue-600" /><span>Add New Client</span></div><Plus className="w-4 h-4 text-blue-600" />
                      </button>
                      <button onClick={() => { setActiveTab('products'); setShowProductForm(true); }} className="w-full flex items-center justify-between p-4 bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-100 rounded-lg">
                        <div className="flex items-center gap-3"><Package className="w-5 h-5 text-purple-600" /><span>Add New Product</span></div><Plus className="w-4 h-4 text-purple-600" />
                      </button>
                      <button onClick={() => { setActiveTab('coupons'); setShowCouponForm(true); }} className="w-full flex items-center justify-between p-4 bg-gradient-to-r from-green-50 to-emerald-50 border border-green-100 rounded-lg">
                        <div className="flex items-center gap-3"><Ticket className="w-5 h-5 text-green-600" /><span>Create New Coupon</span></div><Plus className="w-4 h-4 text-green-600" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}

          {/* Clients Tab */}
          {activeTab === 'clients' && (
            <div className="space-y-6">
              <div className="bg-white rounded-xl shadow-sm border p-6">
                <div className="flex justify-between items-center"><div><h3 className="text-lg font-semibold">Manage Clients</h3><p className="text-gray-600">Create, edit, and manage client accounts</p></div><button onClick={() => setShowClientForm(true)} className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg"><UserPlus className="w-4 h-4" /> Add Client</button></div>
                <div className="mt-6"><div className="flex gap-4"><div className="flex-1 relative"><Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" /><input type="text" placeholder="Search clients..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full pl-10 pr-4 py-2 border rounded-lg" /></div><select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} className="px-4 py-2 border rounded-lg"><option value="all">All Status</option><option value="active">Active</option><option value="pending">Pending</option><option value="inactive">Inactive</option></select></div></div>
              </div>
              <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500">Client</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500">Client ID</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500">Contact</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500">Status</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredClients.map((client) => (
                        <tr key={client._id} className="hover:bg-gray-50 border-b">
                          <td className="px-6 py-4">
                            <div className="font-medium">{client.name}</div>
                            <div className="text-sm text-gray-500">{client.email}</div>
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-2">
                              <span className="text-sm font-mono">{client.clientId || 'N/A'}</span>
                              {client.clientId && (
                                <button onClick={() => copyClientId(client.clientId)} className="p-1 hover:bg-gray-100 rounded">
                                  {copiedClientId ? <Check className="w-3 h-3 text-green-500" /> : <Copy className="w-3 h-3 text-gray-400" />}
                                </button>
                              )}
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <div>{client.mobile}</div>
                            <div className="text-xs text-gray-500">{client.companyName}</div>
                          </td>
                          <td className="px-6 py-4">
                            <span className={`px-3 py-1 rounded-full text-xs font-medium ${client.status === 'active' ? 'bg-green-100 text-green-800' : client.status === 'pending' ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'}`}>
                              {client.status}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex gap-2">
                              <button onClick={() => handleViewClient(client)} className="p-2 hover:bg-gray-100 rounded" title="View Details">
                                <Eye className="w-4 h-4" />
                              </button>
                              <button onClick={() => handleEditClient(client)} className="p-2 hover:bg-blue-50 rounded" title="Edit">
                                <Edit className="w-4 h-4 text-blue-600" />
                              </button>
                              <button onClick={() => handleDeleteClick(client)} className="p-2 hover:bg-red-50 rounded" title="Delete">
                                <Trash2 className="w-4 h-4 text-red-600" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Products Tab */}
          {activeTab === 'products' && (
            <div className="space-y-6">
              <div className="bg-white rounded-xl shadow-sm border p-6">
                <div className="flex justify-between items-center"><div><h3 className="text-lg font-semibold">Product Management</h3><p className="text-gray-600">Manage available products and features</p></div><div className="flex gap-3"><div className="relative"><Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" /><input type="text" placeholder="Search products..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-64 pl-10 pr-4 py-2 border rounded-lg" /></div><select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} className="px-4 py-2 border rounded-lg"><option value="all">All Status</option><option value="active">Active</option><option value="inactive">Inactive</option></select><button onClick={() => setShowProductForm(true)} className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg"><Plus className="w-4 h-4" /> Add Product</button></div></div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <div key={product._id} className="bg-white rounded-xl shadow-sm border p-6">
                    <div className="flex justify-between items-start mb-4"><div className="p-3 bg-purple-50 rounded-lg"><Package className="w-6 h-6 text-purple-600" /></div><span className={`px-3 py-1 rounded-full text-xs font-medium ${product.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>{product.status}</span></div>
                    <h4 className="text-lg font-semibold">{product.name}</h4>
                    <p className="text-sm text-gray-500 mb-2">Code: {product.code}</p>
                    <p className="text-gray-600 text-sm mb-3">{product.description || 'No description'}</p>
                    <div className="flex justify-between items-center pt-4 border-t"><span className="text-2xl font-bold">₹{product.price}</span><div className="flex gap-2"><button onClick={() => handleViewProduct(product)} className="p-2 hover:bg-gray-100 rounded"><Eye className="w-4 h-4" /></button><button onClick={() => handleEditProduct(product)} className="p-2 hover:bg-blue-50 rounded"><Edit className="w-4 h-4 text-blue-600" /></button><button onClick={() => handleDeleteProductClick(product)} className="p-2 hover:bg-red-50 rounded"><Trash2 className="w-4 h-4 text-red-600" /></button></div></div>
                    <div className="mt-3 pt-3 border-t text-xs text-gray-400">Added by: {product.addedBy || 'Admin'}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Coupons Tab */}
          {activeTab === 'coupons' && (
            <div className="space-y-6">
              <div className="bg-white rounded-xl shadow-sm border p-6">
                <div className="flex justify-between items-center"><div><h3 className="text-lg font-semibold">Coupon Management</h3><p className="text-gray-600">Create and manage discount coupons</p></div><button onClick={() => setShowCouponForm(true)} className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg"><Plus className="w-4 h-4" /> Create Coupon</button></div>
                <div className="mt-6"><div className="flex gap-4"><div className="flex-1 relative"><Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" /><input type="text" placeholder="Search coupons..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full pl-10 pr-4 py-2 border rounded-lg" /></div><select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} className="px-4 py-2 border rounded-lg"><option value="all">All Status</option><option value="active">Active</option><option value="inactive">Inactive</option></select></div></div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredCoupons.map((coupon) => (
                  <div key={coupon._id} className="bg-white rounded-xl shadow-sm border p-6">
                    <div className="flex justify-between items-start mb-4"><div className="p-3 bg-purple-50 rounded-lg"><Ticket className="w-6 h-6 text-purple-600" /></div><span className={`px-3 py-1 rounded-full text-xs font-medium ${coupon.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>{coupon.status}</span></div>
                    <h4 className="text-xl font-bold">{coupon.code}</h4>
                    <p className="text-gray-600 text-sm mb-4">{coupon.description}</p>
                    <div className="space-y-2"><div className="flex items-center gap-2"><Percent className="w-4 h-4 text-purple-600" /><span>{coupon.discountType === 'percentage' ? `${coupon.discountValue}% off` : `₹${coupon.discountValue} off`}</span></div><div className="flex items-center gap-2"><CalendarRange className="w-4 h-4 text-purple-600" /><span>{new Date(coupon.startDate).toLocaleDateString()} - {new Date(coupon.endDate).toLocaleDateString()}</span></div></div>
                    <div className="flex justify-between items-center pt-4 border-t mt-4"><div className="flex gap-2"><button onClick={() => handleViewCoupon(coupon)} className="p-2 hover:bg-gray-100 rounded"><Eye className="w-4 h-4" /></button><button onClick={() => handleEditCoupon(coupon)} className="p-2 hover:bg-blue-50 rounded"><Edit className="w-4 h-4 text-blue-600" /></button><button onClick={() => handleDeleteCouponClick(coupon)} className="p-2 hover:bg-red-50 rounded"><Trash2 className="w-4 h-4 text-red-600" /></button></div></div>
                    <div className="mt-3 pt-3 border-t text-xs text-gray-400">Added by: {coupon.addedBy || 'Admin'}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Security Tab */}
          {activeTab === 'security' && (
            <div className="space-y-6">
              <div className="bg-white rounded-xl shadow-sm border p-6"><h3 className="text-lg font-semibold">Security Settings</h3><p className="text-gray-600">Manage platform security and access controls</p></div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[{ title: 'Two-Factor Authentication', icon: Shield, desc: 'Add extra security layer', enabled: true },{ title: 'Session Management', icon: Lock, desc: 'Manage active sessions', enabled: false },{ title: 'IP Whitelisting', icon: Globe, desc: 'Restrict access by IP', enabled: true },{ title: 'Audit Logs', icon: FileText, desc: 'View security logs', enabled: true }].map((item, idx) => (
                  <div key={idx} className="bg-white rounded-xl shadow-sm border p-6"><div className="flex items-start justify-between mb-4"><div className="p-3 bg-blue-50 rounded-lg"><item.icon className="w-6 h-6 text-blue-600" /></div><label className="relative inline-flex items-center cursor-pointer"><input type="checkbox" className="sr-only peer" defaultChecked={item.enabled} /><div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div></label></div><h4 className="font-semibold mb-2">{item.title}</h4><p className="text-gray-600 text-sm">{item.desc}</p></div>
                ))}
              </div>
            </div>
          )}

          {/* Settings Tab */}
          {activeTab === 'settings' && (
            <div className="space-y-6">
              <div className="bg-white rounded-xl shadow-sm border p-6"><h3 className="text-lg font-semibold">Platform Settings</h3><p className="text-gray-600">Configure platform preferences</p></div>
              <div className="bg-white rounded-xl shadow-sm border p-6"><div className="space-y-6">{[{ label: 'Platform Name', value: 'AdminPanel', type: 'text' },{ label: 'Contact Email', value: 'support@adminpanel.com', type: 'email' },{ label: 'Timezone', value: 'UTC+05:30', type: 'select' },{ label: 'DateFormat', value: 'DD/MM/YYYY', type: 'select' }].map((setting, idx) => (<div key={idx} className="flex flex-col md:flex-row md:items-center justify-between gap-4"><div><label className="font-medium text-gray-900">{setting.label}</label><p className="text-sm text-gray-500">Configure {setting.label.toLowerCase()}</p></div><div className="md:w-64">{setting.type === 'select' ? (<select className="w-full px-4 py-2 border rounded-lg"><option>{setting.value}</option></select>) : (<input type={setting.type} defaultValue={setting.value} className="w-full px-4 py-2 border rounded-lg" />)}</div></div>))}</div></div>
            </div>
          )}
        </main>
      </div>

      {/* Client Form Modal */}
      {showClientForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white px-6 py-4 border-b flex justify-between items-center"><h3 className="text-xl font-bold">{editingClient ? 'Edit Client' : 'Register New Client'}</h3><button onClick={() => { setShowClientForm(false); setEditingClient(null); }} className="p-2 hover:bg-gray-100 rounded"><X className="w-5 h-5" /></button></div>
            <form onSubmit={handleClientSubmit} className="p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div><label className="block text-sm font-medium mb-2">Full Name *</label><input type="text" name="name" value={clientData.name} onChange={handleClientChange} required className="w-full px-4 py-2 border rounded-lg" placeholder="John Doe" /></div>
                <div><label className="block text-sm font-medium mb-2">Email *</label><input type="email" name="email" value={clientData.email} onChange={handleClientChange} required className="w-full px-4 py-2 border rounded-lg" placeholder="john@example.com" /></div>
                <div><label className="block text-sm font-medium mb-2">Mobile Number *</label><input type="tel" name="mobile" value={clientData.mobile} onChange={handleClientChange} required className="w-full px-4 py-2 border rounded-lg" placeholder="9876543210" /></div>
                {!editingClient && <div><label className="block text-sm font-medium mb-2">Password *</label><input type="password" name="password" value={clientData.password} onChange={handleClientChange} required className="w-full px-4 py-2 border rounded-lg" placeholder="••••••••" /></div>}
                <div><label className="block text-sm font-medium mb-2">Company Name</label><input type="text" name="companyName" value={clientData.companyName} onChange={handleClientChange} className="w-full px-4 py-2 border rounded-lg" placeholder="Company Name" /></div>
                <div><label className="block text-sm font-medium mb-2">Number of Employees</label><input type="number" name="noOfEmployees" value={clientData.noOfEmployees} onChange={handleClientChange} className="w-full px-4 py-2 border rounded-lg" placeholder="50" /></div>
                <div><label className="block text-sm font-medium mb-2">Location</label><input type="text" name="location" value={clientData.location} onChange={handleClientChange} className="w-full px-4 py-2 border rounded-lg" placeholder="City, Country" /></div>
                <div><label className="block text-sm font-medium mb-2">Status</label><select name="status" value={clientData.status} onChange={handleClientChange} className="w-full px-4 py-2 border rounded-lg"><option value="active">Active</option><option value="pending">Pending</option><option value="inactive">Inactive</option></select></div>
                <div className="md:col-span-2"><label className="block text-sm font-medium mb-2">Aadhaar Card</label><input type="file" name="aadhaarCard" onChange={handleFileChange} accept=".jpg,.jpeg,.png,.pdf" className="w-full px-4 py-2 border rounded-lg" /></div>
                <div className="md:col-span-2"><label className="block text-sm font-medium mb-2">PAN Card</label><input type="file" name="panCard" onChange={handleFileChange} accept=".jpg,.jpeg,.png,.pdf" className="w-full px-4 py-2 border rounded-lg" /></div>
              </div>
              <div><label className="block text-sm font-medium mb-4">Product Access Allocation</label><div className="grid grid-cols-1 sm:grid-cols-3 gap-4">{products.map((product) => (<label key={product._id} className={`p-4 border-2 rounded-xl cursor-pointer ${clientData.accessibleProducts.includes(product._id) ? 'border-indigo-600 bg-indigo-50' : 'border-gray-200'}`}><input type="checkbox" className="hidden" checked={clientData.accessibleProducts.includes(product._id)} onChange={() => handleProductToggle(product._id)} /><div className="flex items-center gap-3"><div className="p-2 rounded-lg bg-gray-100"><Package className="w-4 h-4" /></div><div><p className="font-medium">{product.name}</p><p className="text-sm text-gray-500">₹{product.price}/month</p></div></div></label>))}</div></div>
              <div className="flex gap-3 pt-4 border-t"><button type="button" onClick={() => setShowClientForm(false)} className="px-6 py-3 border rounded-lg">Cancel</button><button type="submit" disabled={loading} className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg">{loading ? 'Processing...' : editingClient ? 'Update Client' : 'Create Client Account'}</button></div>
            </form>
          </motion.div>
        </div>
      )}

      {/* Product Form Modal */}
      {showProductForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white px-6 py-4 border-b flex justify-between items-center"><h3 className="text-xl font-bold">{editingProduct ? 'Edit Product' : 'Add New Product'}</h3><button onClick={() => { setShowProductForm(false); setEditingProduct(null); }} className="p-2 hover:bg-gray-100 rounded"><X className="w-5 h-5" /></button></div>
            <form onSubmit={handleProductSubmit} className="p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div><label className="block text-sm font-medium mb-2">Product Name *</label><input type="text" name="name" value={productData.name} onChange={handleProductChange} required className="w-full px-4 py-2 border rounded-lg" /></div>
                <div><label className="block text-sm font-medium mb-2">Product Code *</label><input type="text" name="code" value={productData.code} onChange={handleProductChange} required className="w-full px-4 py-2 border rounded-lg" /></div>
                <div className="md:col-span-2"><label className="block text-sm font-medium mb-2">Description</label><textarea name="description" value={productData.description} onChange={handleProductChange} rows="3" className="w-full px-4 py-2 border rounded-lg"></textarea></div>
                <div><label className="block text-sm font-medium mb-2">Price (₹/month) *</label><input type="number" name="price" value={productData.price} onChange={handleProductChange} required min="0" step="0.01" className="w-full px-4 py-2 border rounded-lg" /></div>
                <div><label className="block text-sm font-medium mb-2">Category *</label><select name="category" value={productData.category} onChange={handleProductChange} className="w-full px-4 py-2 border rounded-lg"><option value="software">Software</option><option value="service">Service</option><option value="hardware">Hardware</option></select></div>
                <div><label className="block text-sm font-medium mb-2">Status</label><select name="status" value={productData.status} onChange={handleProductChange} className="w-full px-4 py-2 border rounded-lg"><option value="active">Active</option><option value="inactive">Inactive</option></select></div>
                <div><label className="block text-sm font-medium mb-2">Added By</label><input type="text" name="addedBy" value={productData.addedBy || user?.name || ''} onChange={handleProductChange} className="w-full px-4 py-2 border rounded-lg bg-gray-50" readOnly /></div>
                <div className="md:col-span-2"><label className="block text-sm font-medium mb-2">Features</label><div className="flex flex-wrap gap-2 mb-3">{productData.features.map((feature, idx) => (<span key={idx} className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm flex items-center gap-2">{feature}<button type="button" onClick={() => handleFeatureRemove(feature)}><X className="w-3 h-3" /></button></span>))}</div><button type="button" onClick={handleFeatureAdd} className="flex items-center gap-2 px-4 py-2 border border-purple-300 rounded-lg text-purple-600"><Plus className="w-4 h-4" /> Add Feature</button></div>
              </div>
              <div className="flex gap-3 pt-4 border-t"><button type="button" onClick={() => setShowProductForm(false)} className="px-6 py-3 border rounded-lg">Cancel</button><button type="submit" disabled={loading} className="flex-1 px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg">{loading ? 'Processing...' : editingProduct ? 'Update Product' : 'Add Product'}</button></div>
            </form>
          </motion.div>
        </div>
      )}

      {/* Coupon Form Modal */}
      {showCouponForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white px-6 py-4 border-b flex justify-between items-center"><h3 className="text-xl font-bold">{editingCoupon ? 'Edit Coupon' : 'Create New Coupon'}</h3><button onClick={() => { setShowCouponForm(false); setEditingCoupon(null); }} className="p-2 hover:bg-gray-100 rounded"><X className="w-5 h-5" /></button></div>
            <form onSubmit={handleCouponSubmit} className="p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div><label className="block text-sm font-medium mb-2">Coupon Code *</label><input type="text" name="code" value={couponData.code} onChange={handleCouponChange} required className="w-full px-4 py-2 border rounded-lg" placeholder="SUMMER20" /></div>
                <div><label className="block text-sm font-medium mb-2">Description *</label><input type="text" name="description" value={couponData.description} onChange={handleCouponChange} required className="w-full px-4 py-2 border rounded-lg" placeholder="20% off on summer special" /></div>
                <div><label className="block text-sm font-medium mb-2">Discount Type</label><select name="discountType" value={couponData.discountType} onChange={handleCouponChange} className="w-full px-4 py-2 border rounded-lg"><option value="percentage">Percentage (%)</option><option value="fixed">Fixed Amount (₹)</option></select></div>
                <div><label className="block text-sm font-medium mb-2">{couponData.discountType === 'percentage' ? 'Discount Percentage *' : 'Discount Amount *'}</label><input type="number" name="discountValue" value={couponData.discountValue} onChange={handleCouponChange} required min="0" step={couponData.discountType === 'percentage' ? "1" : "0.01"} className="w-full px-4 py-2 border rounded-lg" /></div>
                <div><label className="block text-sm font-medium mb-2">Minimum Purchase (₹)</label><input type="number" name="minPurchase" value={couponData.minPurchase} onChange={handleCouponChange} min="0" step="0.01" className="w-full px-4 py-2 border rounded-lg" /></div>
                <div><label className="block text-sm font-medium mb-2">Maximum Discount (₹)</label><input type="number" name="maxDiscount" value={couponData.maxDiscount} onChange={handleCouponChange} min="0" step="0.01" className="w-full px-4 py-2 border rounded-lg" /></div>
                <div><label className="block text-sm font-medium mb-2">Start Date *</label><input type="date" name="startDate" value={couponData.startDate} onChange={handleCouponChange} required className="w-full px-4 py-2 border rounded-lg" /></div>
                <div><label className="block text-sm font-medium mb-2">End Date *</label><input type="date" name="endDate" value={couponData.endDate} onChange={handleCouponChange} required className="w-full px-4 py-2 border rounded-lg" /></div>
                <div><label className="block text-sm font-medium mb-2">Usage Limit (0 = unlimited)</label><input type="number" name="usageLimit" value={couponData.usageLimit} onChange={handleCouponChange} min="0" className="w-full px-4 py-2 border rounded-lg" /></div>
                <div><label className="block text-sm font-medium mb-2">Status</label><select name="status" value={couponData.status} onChange={handleCouponChange} className="w-full px-4 py-2 border rounded-lg"><option value="active">Active</option><option value="inactive">Inactive</option></select></div>
                <div><label className="block text-sm font-medium mb-2">Added By</label><input type="text" name="addedBy" value={couponData.addedBy || user?.name || ''} onChange={handleCouponChange} className="w-full px-4 py-2 border rounded-lg bg-gray-50" readOnly /></div>
              </div>
              <div><label className="block text-sm font-medium mb-4">Applicable Products (Leave empty for all)</label><div className="grid grid-cols-1 sm:grid-cols-3 gap-4">{products.map((product) => (<label key={product._id} className={`p-4 border-2 rounded-xl cursor-pointer ${couponData.applicableProducts.includes(product._id) ? 'border-purple-600 bg-purple-50' : 'border-gray-200'}`}><input type="checkbox" className="hidden" checked={couponData.applicableProducts.includes(product._id)} onChange={() => handleCouponProductToggle(product._id)} /><div className="flex items-center gap-3"><div className="p-2 rounded-lg bg-gray-100"><Package className="w-4 h-4" /></div><div><p className="font-medium">{product.name}</p><p className="text-sm text-gray-500">₹{product.price}/month</p></div></div></label>))}</div></div>
              <div className="flex gap-3 pt-4 border-t"><button type="button" onClick={() => setShowCouponForm(false)} className="px-6 py-3 border rounded-lg">Cancel</button><button type="submit" disabled={loading} className="flex-1 px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg">{loading ? 'Processing...' : editingCoupon ? 'Update Coupon' : 'Create Coupon'}</button></div>
            </form>
          </motion.div>
        </div>
      )}

      {/* View Modal - Enhanced with complete client details and approve button */}
      {showViewModal && (viewingClient || viewingProduct || viewingCoupon) && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white px-6 py-4 border-b flex justify-between items-center">
              <h3 className="text-xl font-bold">
                {viewingClient && 'Client Details'}
                {viewingProduct && 'Product Details'}
                {viewingCoupon && 'Coupon Details'}
              </h3>
              <button onClick={() => { setShowViewModal(false); setViewingClient(null); setViewingProduct(null); setViewingCoupon(null); }} className="p-2 hover:bg-gray-100 rounded">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-6">
              {/* Client Details View */}
              {viewingClient && (
                <>
                  {/* Header Section */}
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-20 h-20 bg-gradient-to-r from-blue-100 to-indigo-100 rounded-full flex items-center justify-center">
                        <Users className="w-10 h-10 text-blue-600" />
                      </div>
                      <div>
                        <h4 className="text-2xl font-bold">{viewingClient.name}</h4>
                        <div className="flex items-center gap-2 mt-1">
                          <Mail className="w-4 h-4 text-gray-400" />
                          <span className="text-gray-600">{viewingClient.email}</span>
                        </div>
                        <div className="flex items-center gap-2 mt-1">
                          <Phone className="w-4 h-4 text-gray-400" />
                          <span className="text-gray-600">{viewingClient.mobile}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                        viewingClient.status === 'active' ? 'bg-green-100 text-green-800' : 
                        viewingClient.status === 'pending' ? 'bg-yellow-100 text-yellow-800' : 
                        'bg-red-100 text-red-800'
                      }`}>
                        {viewingClient.status}
                      </span>
                      {/* Approve/Status Change Button */}
                      <button 
                        onClick={() => openStatusModal(viewingClient)}
                        className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:opacity-90"
                      >
                        <RefreshCw className="w-4 h-4" />
                        Change Status
                      </button>
                    </div>
                  </div>

                  {/* Client ID Section */}
                  {viewingClient.clientId && (
                    <div className="bg-gray-50 rounded-lg p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Hash className="w-5 h-5 text-gray-500" />
                          <span className="text-sm font-medium text-gray-700">Client ID:</span>
                          <span className="font-mono text-sm">{viewingClient.clientId}</span>
                        </div>
                        <button 
                          onClick={() => copyClientId(viewingClient.clientId)} 
                          className="flex items-center gap-1 px-3 py-1 bg-white rounded-lg border hover:bg-gray-50"
                        >
                          {copiedClientId ? (
                            <><CheckCircle className="w-4 h-4 text-green-500" /><span className="text-sm">Copied!</span></>
                          ) : (
                            <><Copy className="w-4 h-4" /><span className="text-sm">Copy</span></>
                          )}
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Company & Business Info */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <h5 className="font-semibold text-gray-900 flex items-center gap-2">
                        <Briefcase className="w-4 h-4" /> Business Information
                      </h5>
                      <div className="space-y-3">
                        <div>
                          <p className="text-sm text-gray-500">Company Name</p>
                          <p className="font-medium">{viewingClient.companyName || 'N/A'}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-500">Employees Count</p>
                          <p className="font-medium">{viewingClient.employeesCount || '0'} employees</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-500">Total Paid Amount</p>
                          <p className="font-medium text-green-600">₹{viewingClient.totalPaidAmount || 0}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-500">Registration Date</p>
                          <p className="font-medium">{new Date(viewingClient.createdAt).toLocaleString()}</p>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h5 className="font-semibold text-gray-900 flex items-center gap-2">
                        <MapPin className="w-4 h-4" /> Location Details
                      </h5>
                      <div className="space-y-3">
                        {(() => {
                          const location = parseLocation(viewingClient.location);
                          if (location) {
                            return (
                              <>
                                <div>
                                  <p className="text-sm text-gray-500">Address</p>
                                  <p className="font-medium">{location.address || viewingClient.location}</p>
                                </div>
                                {location.city && (
                                  <div>
                                    <p className="text-sm text-gray-500">City</p>
                                    <p className="font-medium">{location.city}</p>
                                  </div>
                                )}
                                {location.state && (
                                  <div>
                                    <p className="text-sm text-gray-500">State</p>
                                    <p className="font-medium">{location.state}</p>
                                  </div>
                                )}
                                {location.pincode && (
                                  <div>
                                    <p className="text-sm text-gray-500">Pincode</p>
                                    <p className="font-medium">{location.pincode}</p>
                                  </div>
                                )}
                                {location.country && (
                                  <div>
                                    <p className="text-sm text-gray-500">Country</p>
                                    <p className="font-medium">{location.country}</p>
                                  </div>
                                )}
                              </>
                            );
                          }
                          return (
                            <div>
                              <p className="font-medium text-gray-500">Location not provided</p>
                            </div>
                          );
                        })()}
                      </div>
                    </div>
                  </div>

                  {/* Documents Section */}
                  {(viewingClient.aadhaarCardUrl || viewingClient.panCardUrl) && (
                    <div className="border-t pt-4">
                      <h5 className="font-semibold text-gray-900 flex items-center gap-2 mb-4">
                        <File className="w-4 h-4" /> Documents
                      </h5>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {viewingClient.aadhaarCardUrl && (
                          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                            <div className="flex items-center gap-2">
                              <File className="w-5 h-5 text-blue-500" />
                              <span className="text-sm">Aadhaar Card</span>
                            </div>
                            <a 
                              href={`${API_BASE_URL}${viewingClient.aadhaarCardUrl}`} 
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="flex items-center gap-1 px-3 py-1 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100"
                            >
                              <Eye className="w-4 h-4" /> View
                            </a>
                          </div>
                        )}
                        {viewingClient.panCardUrl && (
                          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                            <div className="flex items-center gap-2">
                              <File className="w-5 h-5 text-purple-500" />
                              <span className="text-sm">PAN Card</span>
                            </div>
                            <a 
                              href={`${API_BASE_URL}${viewingClient.panCardUrl}`} 
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="flex items-center gap-1 px-3 py-1 bg-purple-50 text-purple-600 rounded-lg hover:bg-purple-100"
                            >
                              <Eye className="w-4 h-4" /> View
                            </a>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Payment Details */}
                  {viewingClient.paymentDetails && (
                    <div className="border-t pt-4">
                      <h5 className="font-semibold text-gray-900 flex items-center gap-2 mb-4">
                        <PaymentIcon className="w-4 h-4" /> Payment Details
                      </h5>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="p-3 bg-gray-50 rounded-lg">
                          <p className="text-sm text-gray-500">Payment ID</p>
                          <p className="font-mono text-sm">{viewingClient.paymentDetails.razorpayPaymentId}</p>
                        </div>
                        <div className="p-3 bg-gray-50 rounded-lg">
                          <p className="text-sm text-gray-500">Amount</p>
                          <p className="font-medium">₹{viewingClient.paymentDetails.amount}</p>
                        </div>
                        <div className="p-3 bg-gray-50 rounded-lg">
                          <p className="text-sm text-gray-500">Currency</p>
                          <p className="font-medium">{viewingClient.paymentDetails.currency}</p>
                        </div>
                        <div className="p-3 bg-gray-50 rounded-lg">
                          <p className="text-sm text-gray-500">Status</p>
                          <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
                            viewingClient.paymentDetails.status === 'captured' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                          }`}>
                            {viewingClient.paymentDetails.status === 'captured' && <CheckCircle2 className="w-3 h-3" />}
                            {viewingClient.paymentDetails.status}
                          </span>
                        </div>
                        <div className="p-3 bg-gray-50 rounded-lg">
                          <p className="text-sm text-gray-500">Captured At</p>
                          <p className="font-medium">{new Date(viewingClient.paymentDetails.capturedAt).toLocaleString()}</p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Products Section */}
                  {viewingClient.accessibleProducts && viewingClient.accessibleProducts.length > 0 && (
                    <div className="border-t pt-4">
                      <h5 className="font-semibold text-gray-900 flex items-center gap-2 mb-4">
                        <Package className="w-4 h-4" /> Purchased Products ({viewingClient.accessibleProducts.length})
                      </h5>
                      <div className="space-y-3">
                        {viewingClient.accessibleProducts.map((product, index) => (
                          <div key={index} className="p-4 border rounded-lg">
                            <div className="flex justify-between items-start mb-2">
                              <div>
                                <h6 className="font-medium">{product.name}</h6>
                                <p className="text-sm text-gray-500">Code: {product.code}</p>
                              </div>
                              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                product.paymentStatus === 'captured' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                              }`}>
                                {product.isPaid ? 'Paid' : 'Free'}
                              </span>
                            </div>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm mt-2">
                              <div>
                                <p className="text-gray-500">Price</p>
                                <p className="font-medium">₹{product.price}</p>
                              </div>
                              <div>
                                <p className="text-gray-500">Category</p>
                                <p className="font-medium capitalize">{product.category}</p>
                              </div>
                              {product.transactionId && (
                                <div>
                                  <p className="text-gray-500">Transaction ID</p>
                                  <p className="font-mono text-xs">{product.transactionId}</p>
                                </div>
                              )}
                              {product.purchaseDate && (
                                <div>
                                  <p className="text-gray-500">Purchase Date</p>
                                  <p className="text-xs">{new Date(product.purchaseDate).toLocaleDateString()}</p>
                                </div>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Action Buttons */}
                  <div className="flex gap-3 pt-4 border-t">
                    <button 
                      onClick={() => { 
                        setShowViewModal(false); 
                        handleEditClient(viewingClient); 
                      }} 
                      className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:opacity-90"
                    >
                      <Edit className="w-4 h-4 inline mr-2" /> Edit Client
                    </button>
                    <button 
                      onClick={() => { 
                        setShowViewModal(false); 
                        handleDeleteClick(viewingClient); 
                      }} 
                      className="flex-1 px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700"
                    >
                      <Trash2 className="w-4 h-4 inline mr-2" /> Delete Client
                    </button>
                  </div>
                </>
              )}

              {/* Product Details View */}
              {viewingProduct && (
                <>
                  <div className="flex items-center gap-4">
                    <div className="w-20 h-20 bg-gradient-to-r from-purple-100 to-pink-100 rounded-full flex items-center justify-center">
                      <Package className="w-10 h-10 text-purple-600" />
                    </div>
                    <div>
                      <h4 className="text-2xl font-bold">{viewingProduct.name}</h4>
                      <p className="text-gray-600">Code: {viewingProduct.code}</p>
                      <p className="text-gray-500">₹{viewingProduct.price}/month</p>
                    </div>
                  </div>

                  <div>
                    <p className="text-sm text-gray-600">Description</p>
                    <p>{viewingProduct.description || 'No description'}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-gray-600">Category</p>
                      <p className="font-medium capitalize">{viewingProduct.category}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Status</p>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${viewingProduct.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                        {viewingProduct.status}
                      </span>
                    </div>
                  </div>

                  {viewingProduct.features && viewingProduct.features.length > 0 && (
                    <div>
                      <p className="text-sm text-gray-600 mb-2">Features</p>
                      <div className="flex flex-wrap gap-2">
                        {viewingProduct.features.map((feature, idx) => (
                          <span key={idx} className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm">
                            {feature}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="flex gap-3 pt-4 border-t">
                    <button onClick={() => { setShowViewModal(false); handleEditProduct(viewingProduct); }} className="flex-1 px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg">
                      Edit Product
                    </button>
                    <button onClick={() => { setShowViewModal(false); handleDeleteProductClick(viewingProduct); }} className="flex-1 px-6 py-3 bg-red-600 text-white rounded-lg">
                      Delete Product
                    </button>
                  </div>
                </>
              )}

              {/* Coupon Details View */}
              {viewingCoupon && (
                <>
                  <div className="flex items-center gap-4">
                    <div className="w-20 h-20 bg-gradient-to-r from-purple-100 to-pink-100 rounded-full flex items-center justify-center">
                      <Ticket className="w-10 h-10 text-purple-600" />
                    </div>
                    <div>
                      <h4 className="text-2xl font-bold">{viewingCoupon.code}</h4>
                      <p className="text-gray-600">{viewingCoupon.description}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-gray-600">Discount</p>
                      <p className="font-medium">{viewingCoupon.discountType === 'percentage' ? `${viewingCoupon.discountValue}%` : `₹${viewingCoupon.discountValue}`}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Min Purchase</p>
                      <p className="font-medium">₹{viewingCoupon.minPurchase || 0}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Max Discount</p>
                      <p className="font-medium">₹{viewingCoupon.maxDiscount || 'Unlimited'}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Usage</p>
                      <p className="font-medium">{viewingCoupon.usedCount || 0} / {viewingCoupon.usageLimit || '∞'}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Valid From</p>
                      <p className="font-medium">{new Date(viewingCoupon.startDate).toLocaleDateString()}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Valid Until</p>
                      <p className="font-medium">{new Date(viewingCoupon.endDate).toLocaleDateString()}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Status</p>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${viewingCoupon.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                        {viewingCoupon.status}
                      </span>
                    </div>
                  </div>

                  <div className="flex gap-3 pt-4 border-t">
                    <button onClick={() => { setShowViewModal(false); handleEditCoupon(viewingCoupon); }} className="flex-1 px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg">
                      Edit Coupon
                    </button>
                    <button onClick={() => { setShowViewModal(false); handleDeleteCouponClick(viewingCoupon); }} className="flex-1 px-6 py-3 bg-red-600 text-white rounded-lg">
                      Delete Coupon
                    </button>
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
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-white rounded-2xl shadow-2xl w-full max-w-md">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold">Change Client Status</h3>
                <button onClick={() => setShowStatusModal(false)} className="p-2 hover:bg-gray-100 rounded">
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <div className="mb-6">
                <p className="text-gray-600 mb-2">Client: <span className="font-semibold">{selectedClient.name}</span></p>
                <p className="text-gray-600 mb-4">Current Status: 
                  <span className={`ml-2 px-2 py-1 rounded-full text-xs font-medium ${
                    selectedClient.status === 'active' ? 'bg-green-100 text-green-800' : 
                    selectedClient.status === 'pending' ? 'bg-yellow-100 text-yellow-800' : 
                    'bg-red-100 text-red-800'
                  }`}>
                    {selectedClient.status}
                  </span>
                </p>
                
                <label className="block text-sm font-medium mb-2">Select New Status</label>
                <select 
                  value={selectedStatus} 
                  onChange={(e) => setSelectedStatus(e.target.value)}
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="active">Active</option>
                  <option value="pending">Pending</option>
                  <option value="inactive">Inactive</option>
                </select>
              </div>

              <div className="flex gap-3">
                <button 
                  onClick={() => setShowStatusModal(false)} 
                  className="flex-1 px-6 py-3 border rounded-lg hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button 
                  onClick={updateClientStatus} 
                  disabled={loading}
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:opacity-90 disabled:opacity-50"
                >
                  {loading ? 'Updating...' : 'Update Status'}
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-white rounded-2xl shadow-2xl w-full max-w-md">
            <div className="p-6">
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Trash2 className="w-6 h-6 text-red-600" />
              </div>
              <h3 className="text-lg font-bold text-center mb-2">
                Delete {clientToDelete ? 'Client' : productToDelete ? 'Product' : 'Coupon'}
              </h3>
              <p className="text-gray-600 text-center mb-6">
                Are you sure you want to delete {clientToDelete?.name || productToDelete?.name || couponToDelete?.code}? This action cannot be undone.
              </p>
              <div className="flex gap-3">
                <button onClick={() => setShowDeleteModal(false)} className="flex-1 px-6 py-3 border rounded-lg hover:bg-gray-50">
                  Cancel
                </button>
                <button onClick={confirmDelete} className="flex-1 px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700">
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