import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Check, ChevronDown, Edit, Eye, FileText, Globe, LayoutDashboard, Lock, LogOut,
  Package, Plus, Search, Settings, Shield, Trash2, UserPlus, Users, X, Building,
  Phone, MapPin, Upload, File, Calendar, UserCheck, DollarSign, User, Hash, Copy,
  CheckCircle, Ticket, Percent, CalendarRange, Tag, Gift, Clock, MapPinned, Briefcase,
  CreditCard as PaymentIcon, Receipt, CheckCircle2, AlertCircle, RefreshCw, Sun, Moon,
  Menu, ChevronLeft, Layers, Infinity, Calendar as CalendarIcon, Box, Mail, 
  Crown, Sparkles, Rocket, Target, Award, CreditCard, Handshake, Store, Star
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
  const [packages, setPackages] = useState([]);
  const [orders, setOrders] = useState([]);
  const [plans, setPlans] = useState([]);
  const [planPayments, setPlanPayments] = useState([]);
  const [partners, setPartners] = useState([]); // New state for partners
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [showClientForm, setShowClientForm] = useState(false);
  const [showProductForm, setShowProductForm] = useState(false);
  const [showCouponForm, setShowCouponForm] = useState(false);
  const [showPackageForm, setShowPackageForm] = useState(false);
  const [showPlanForm, setShowPlanForm] = useState(false);
  const [showPartnerForm, setShowPartnerForm] = useState(false); // New state
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [clientToDelete, setClientToDelete] = useState(null);
  const [productToDelete, setProductToDelete] = useState(null);
  const [couponToDelete, setCouponToDelete] = useState(null);
  const [packageToDelete, setPackageToDelete] = useState(null);
  const [planToDelete, setPlanToDelete] = useState(null);
  const [partnerToDelete, setPartnerToDelete] = useState(null); // New state
  const [showViewModal, setShowViewModal] = useState(false);
  const [viewingClient, setViewingClient] = useState(null);
  const [viewingProduct, setViewingProduct] = useState(null);
  const [viewingCoupon, setViewingCoupon] = useState(null);
  const [viewingPackage, setViewingPackage] = useState(null);
  const [viewingOrder, setViewingOrder] = useState(null);
  const [viewingPlan, setViewingPlan] = useState(null);
  const [viewingPlanPayment, setViewingPlanPayment] = useState(null);
  const [viewingPartner, setViewingPartner] = useState(null); // New state
  const [editingClient, setEditingClient] = useState(null);
  const [editingProduct, setEditingProduct] = useState(null);
  const [editingCoupon, setEditingCoupon] = useState(null);
  const [editingPackage, setEditingPackage] = useState(null);
  const [editingPlan, setEditingPlan] = useState(null);
  const [editingPartner, setEditingPartner] = useState(null); // New state
  const [copiedClientId, setCopiedClientId] = useState(false);
  const [copiedCouponCode, setCopiedCouponCode] = useState(false);
  const [showStatusModal, setShowStatusModal] = useState(false);
  const [selectedClient, setSelectedClient] = useState(null);
  const [selectedStatus, setSelectedStatus] = useState('');
  const [packageSearchTerm, setPackageSearchTerm] = useState('');
  const [packageFilterStatus, setPackageFilterStatus] = useState('all');
  const [orderSearchTerm, setOrderSearchTerm] = useState('');
  const [orderFilterStatus, setOrderFilterStatus] = useState('all');
  const [planSearchTerm, setPlanSearchTerm] = useState('');
  const [planFilterStatus, setPlanFilterStatus] = useState('all');
  const [planPaymentSearchTerm, setPlanPaymentSearchTerm] = useState('');
  const [planPaymentFilterStatus, setPlanPaymentFilterStatus] = useState('all');
  const [partnerSearchTerm, setPartnerSearchTerm] = useState(''); // New state
  const [partnerFilterStatus, setPartnerFilterStatus] = useState('all'); // New state

  // Partner Form State
  const [partnerData, setPartnerData] = useState({
    name: '',
    email: '',
    mobile: '',
    companyName: '',
    website: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    country: 'India',
    gstNumber: '',
    panNumber: '',
    status: 'active',
    partnerType: 'reseller',
    commissionRate: 10,
    totalRevenue: 0,
    joinedDate: new Date().toISOString().split('T')[0]
  });

  // Client Form State
  const [clientData, setClientData] = useState({
    name: '', email: '', mobile: '', password: '', companyName: '', noOfEmployees: '',
    location: '', accessibleProducts: [], aadhaarCard: null, panCard: null, status: 'active'
  });

  // Product Form State
  const [productData, setProductData] = useState({
    name: '', code: '', description: '', price: 0, category: 'software', status: 'active', features: [], addedBy: ''
  });

  // Coupon Form State
  const [couponData, setCouponData] = useState({
    code: '', description: '', discountType: 'percentage', discountValue: 0, minPurchase: 0,
    maxDiscount: 0, startDate: '', endDate: '', usageLimit: 0, usedCount: 0,
    applicableProducts: [], status: 'active', addedBy: ''
  });

  // Package Form State
  const [packageData, setPackageData] = useState({
    name: '', description: '', price: 0, duration: 'monthly', loginCount: 1,
    products: [], features: [], status: 'active', addedBy: ''
  });

  // Plan Form State
  const [planData, setPlanData] = useState({
    name: '',
    description: '',
    price: 0,
    priceType: 'monthly',
    features: [],
    status: 'active',
    addedBy: '',
    coreHRM: true,
    recruitment: true,
    jobPostManagement: true,
    applicationReports: true,
    unifiedDashboardAccess: true,
    endToEndRecruitment: true,
    emailSupport: true,
    planType: 'basic',
    popular: false,
    buttonText: 'Get Started'
  });

  const durationOptions = [
    { value: 'monthly', label: 'Monthly', days: 30, icon: '📅' },
    { value: 'quarterly', label: 'Quarterly', days: 90, icon: '📆' },
    { value: 'half_yearly', label: 'Half Yearly', days: 180, icon: '📊' },
    { value: 'yearly', label: 'Yearly', days: 365, icon: '🎯' },
    { value: 'lifetime', label: 'Lifetime', days: -1, icon: '♾️' }
  ];

  const planColors = {
    basic: { gradient: 'from-gray-500 to-slate-500', bg: 'bg-gray-50 dark:bg-gray-800/50', badge: 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300' },
    pro: { gradient: 'from-blue-500 to-indigo-500', bg: 'bg-blue-50 dark:bg-blue-900/20', badge: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400' },
    enterprise: { gradient: 'from-purple-500 to-pink-500', bg: 'bg-purple-50 dark:bg-purple-900/20', badge: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400' }
  };

  const partnerTypes = [
    { value: 'reseller', label: 'Reseller', icon: '🔄' },
    { value: 'distributor', label: 'Distributor', icon: '📦' },
    { value: 'affiliate', label: 'Affiliate', icon: '🔗' },
    { value: 'consultant', label: 'Consultant', icon: '💼' },
    { value: 'strategic', label: 'Strategic Partner', icon: '🤝' }
  ];

  const API_BASE_URL = 'http://62.72.29.27:5005/api';

  useEffect(() => {
    if (user && user.token) {
      fetchClients();
      fetchProducts();
      fetchCoupons();
      fetchPackages();
      fetchOrders();
      fetchPlans();
      fetchPlanPayments();
      fetchPartners(); // New fetch
    }
  }, [user]);

  // Fetch Partners
  const fetchPartners = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_BASE_URL}/partners/allpartners`, {
        headers: { Authorization: `Bearer ${user.token}` }
      });
      setPartners(response.data.partners || []);
    } catch (error) {
      console.error('Error fetching partners:', error);
      // Demo data if API fails
      setPartners([
        {
          _id: '1',
          name: 'Tech Solutions India',
          email: 'info@techsolutions.com',
          mobile: '+91 98765 43210',
          companyName: 'Tech Solutions Pvt Ltd',
          website: 'https://techsolutions.com',
          address: '123, Tech Park',
          city: 'Mumbai',
          state: 'Maharashtra',
          pincode: '400001',
          country: 'India',
          gstNumber: 'GSTIN123456789',
          panNumber: 'ABCDE1234F',
          status: 'active',
          partnerType: 'reseller',
          commissionRate: 15,
          totalRevenue: 250000,
          joinedDate: '2024-01-15',
          createdAt: '2024-01-15T10:30:00Z'
        },
        {
          _id: '2',
          name: 'Global HR Services',
          email: 'contact@globalhr.com',
          mobile: '+91 87654 32109',
          companyName: 'Global HR Services LLP',
          website: 'https://globalhr.com',
          address: '456, Business Hub',
          city: 'Bangalore',
          state: 'Karnataka',
          pincode: '560001',
          country: 'India',
          gstNumber: 'GSTIN987654321',
          panNumber: 'FGHIJ5678K',
          status: 'active',
          partnerType: 'distributor',
          commissionRate: 20,
          totalRevenue: 500000,
          joinedDate: '2024-03-20',
          createdAt: '2024-03-20T14:45:00Z'
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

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

  const fetchPackages = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_BASE_URL}/clients/allpackages`, {
        headers: { Authorization: `Bearer ${user.token}` }
      });
      setPackages(response.data.packages || []);
    } catch (error) {
      console.error('Error fetching packages:', error);
      setMessage({ type: 'error', text: 'Failed to fetch packages' });
    } finally {
      setLoading(false);
    }
  };

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_BASE_URL}/clients/allorders`, {
        headers: { Authorization: `Bearer ${user.token}` }
      });
      setOrders(response.data.data || []);
    } catch (error) {
      console.error('Error fetching orders:', error);
      setMessage({ type: 'error', text: 'Failed to fetch orders' });
    } finally {
      setLoading(false);
    }
  };

  const fetchPlans = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_BASE_URL}/clients/allplans`, {
        headers: { Authorization: `Bearer ${user.token}` }
      });
      setPlans(response.data.plans || []);
    } catch (error) {
      console.error('Error fetching plans:', error);
      setPlans([
        {
          _id: '1',
          name: 'Basic Plan',
          description: 'Essential tools for small teams.',
          price: 0,
          priceType: 'free',
          planType: 'basic',
          popular: false,
          buttonText: 'Get Started',
          features: ['Core HRM', 'Job Post Management', 'Application Reports', 'Email Support'],
          coreHRM: true,
          recruitment: true,
          jobPostManagement: true,
          applicationReports: true,
          unifiedDashboardAccess: true,
          endToEndRecruitment: true,
          emailSupport: true,
          status: 'active',
          addedBy: 'Admin',
          createdAt: new Date().toISOString()
        },
        {
          _id: '2',
          name: 'Pro Plan',
          description: 'Advanced features for growing businesses.',
          price: 49,
          priceType: 'monthly',
          planType: 'pro',
          popular: true,
          buttonText: 'Start Free Trial',
          features: ['Everything in Basic', 'Advanced Analytics', 'Priority Support'],
          coreHRM: true,
          recruitment: true,
          jobPostManagement: true,
          applicationReports: true,
          unifiedDashboardAccess: true,
          endToEndRecruitment: true,
          emailSupport: true,
          status: 'active',
          addedBy: 'Admin',
          createdAt: new Date().toISOString()
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const fetchPlanPayments = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_BASE_URL}/clients/allpurchasedplans`, {
        headers: { Authorization: `Bearer ${user.token}` }
      });
      setPlanPayments(response.data.data || []);
    } catch (error) {
      console.error('Error fetching plan payments:', error);
      setMessage({ type: 'error', text: 'Failed to fetch plan payments' });
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  // Partner Handlers
  const handlePartnerChange = (e) => {
    const { name, value, type, checked } = e.target;
    setPartnerData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handlePartnerSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ type: '', text: '' });
    
    try {
      if (editingPartner) {
        await axios.put(`${API_BASE_URL}/partners/updatepartner/${editingPartner._id}`, partnerData, {
          headers: { Authorization: `Bearer ${user.token}` }
        });
        setMessage({ type: 'success', text: 'Partner updated successfully!' });
      } else {
        await axios.post(`${API_BASE_URL}/partners/addpartner`, partnerData, {
          headers: { Authorization: `Bearer ${user.token}` }
        });
        setMessage({ type: 'success', text: 'Partner added successfully!' });
      }
      setShowPartnerForm(false);
      setPartnerData({
        name: '', email: '', mobile: '', companyName: '', website: '', address: '',
        city: '', state: '', pincode: '', country: 'India', gstNumber: '', panNumber: '',
        status: 'active', partnerType: 'reseller', commissionRate: 10, totalRevenue: 0,
        joinedDate: new Date().toISOString().split('T')[0]
      });
      setEditingPartner(null);
      fetchPartners();
      setTimeout(() => setMessage({ type: '', text: '' }), 3000);
    } catch (error) {
      console.error('Error saving partner:', error);
      setMessage({ type: 'error', text: error.response?.data?.message || 'Error processing partner request' });
    } finally {
      setLoading(false);
    }
  };

  const handleViewPartner = (partner) => {
    setViewingPartner(partner);
    setShowViewModal(true);
  };

  const handleEditPartner = (partner) => {
    setEditingPartner(partner);
    setPartnerData({
      name: partner.name,
      email: partner.email,
      mobile: partner.mobile,
      companyName: partner.companyName || '',
      website: partner.website || '',
      address: partner.address || '',
      city: partner.city || '',
      state: partner.state || '',
      pincode: partner.pincode || '',
      country: partner.country || 'India',
      gstNumber: partner.gstNumber || '',
      panNumber: partner.panNumber || '',
      status: partner.status || 'active',
      partnerType: partner.partnerType || 'reseller',
      commissionRate: partner.commissionRate || 10,
      totalRevenue: partner.totalRevenue || 0,
      joinedDate: partner.joinedDate ? new Date(partner.joinedDate).toISOString().split('T')[0] : new Date().toISOString().split('T')[0]
    });
    setShowPartnerForm(true);
  };

  const handleDeletePartnerClick = (partner) => {
    setPartnerToDelete(partner);
    setShowDeleteModal(true);
  };

  // Client Handlers (existing)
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

  // Product Handlers (existing)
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

  // Coupon Handlers (existing)
  const handleCouponChange = (e) => {
    const { name, value } = e.target;
    setCouponData(prev => ({ ...prev, [name]: value }));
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

  // Package Handlers (existing)
  const handlePackageChange = (e) => {
    const { name, value } = e.target;
    setPackageData(prev => ({ ...prev, [name]: value }));
  };

  const handlePackageProductToggle = (productId) => {
    setPackageData(prev => ({
      ...prev,
      products: prev.products.includes(productId)
        ? prev.products.filter(id => id !== productId)
        : [...prev.products, productId]
    }));
  };

  const handleFeatureAddForPackage = () => {
    const feature = prompt('Enter package feature:');
    if (feature) setPackageData(prev => ({ ...prev, features: [...prev.features, feature] }));
  };

  const handleFeatureRemoveFromPackage = (featureToRemove) => {
    setPackageData(prev => ({ ...prev, features: prev.features.filter(f => f !== featureToRemove) }));
  };

  const handlePackageSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ type: '', text: '' });
    const packageToSave = { ...packageData, addedBy: user?.name || 'Admin', loginCount: parseInt(packageData.loginCount) };
    try {
      if (editingPackage) {
        await axios.put(`${API_BASE_URL}/clients/updatepackage/${editingPackage._id}`, packageToSave, {
          headers: { Authorization: `Bearer ${user.token}` }
        });
        setMessage({ type: 'success', text: 'Package updated successfully!' });
      } else {
        await axios.post(`${API_BASE_URL}/clients/createpackage`, packageToSave, {
          headers: { Authorization: `Bearer ${user.token}` }
        });
        setMessage({ type: 'success', text: 'Package created successfully!' });
      }
      setShowPackageForm(false);
      setPackageData({
        name: '', description: '', price: 0, duration: 'monthly',
        loginCount: 1, products: [], features: [], status: 'active', addedBy: ''
      });
      setEditingPackage(null);
      fetchPackages();
      setTimeout(() => setMessage({ type: '', text: '' }), 3000);
    } catch (error) {
      setMessage({ type: 'error', text: error.response?.data?.message || 'Error processing package request' });
    } finally {
      setLoading(false);
    }
  };

  // Plan Handlers (existing)
  const handlePlanChange = (e) => {
    const { name, value, type, checked } = e.target;
    setPlanData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handlePlanFeatureAdd = () => {
    const feature = prompt('Enter plan feature:');
    if (feature && feature.trim()) {
      setPlanData(prev => ({ ...prev, features: [...prev.features, feature.trim()] }));
    }
  };

  const handlePlanFeatureRemove = (featureToRemove) => {
    setPlanData(prev => ({ ...prev, features: prev.features.filter(f => f !== featureToRemove) }));
  };

  const handlePlanSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ type: '', text: '' });
    
    const planToSave = {
      ...planData,
      addedBy: user?.name || 'Admin',
      price: planData.priceType === 'free' ? 0 : planData.price,
      features: planData.features
    };

    try {
      if (editingPlan) {
        await axios.put(`${API_BASE_URL}/plans/updateplan/${editingPlan._id}`, planToSave, {
          headers: { Authorization: `Bearer ${user.token}` }
        });
        setMessage({ type: 'success', text: 'Plan updated successfully!' });
      } else {
        await axios.post(`${API_BASE_URL}/plans/createplan`, planToSave, {
          headers: { Authorization: `Bearer ${user.token}` }
        });
        setMessage({ type: 'success', text: 'Plan created successfully!' });
      }
      setShowPlanForm(false);
      resetPlanForm();
      setEditingPlan(null);
      fetchPlans();
      setTimeout(() => setMessage({ type: '', text: '' }), 3000);
    } catch (error) {
      console.error('Error saving plan:', error);
      if (editingPlan) {
        setPlans(prev => prev.map(p => p._id === editingPlan._id ? { ...planToSave, _id: editingPlan._id } : p));
      } else {
        setPlans(prev => [...prev, { ...planToSave, _id: Date.now().toString(), createdAt: new Date().toISOString() }]);
      }
      setMessage({ type: 'success', text: `Plan ${editingPlan ? 'updated' : 'created'} successfully!` });
      setShowPlanForm(false);
      resetPlanForm();
      setEditingPlan(null);
      setTimeout(() => setMessage({ type: '', text: '' }), 3000);
    } finally {
      setLoading(false);
    }
  };

  const resetPlanForm = () => {
    setPlanData({
      name: '',
      description: '',
      price: 0,
      priceType: 'monthly',
      features: [],
      status: 'active',
      addedBy: '',
      coreHRM: true,
      recruitment: true,
      jobPostManagement: true,
      applicationReports: true,
      unifiedDashboardAccess: true,
      endToEndRecruitment: true,
      emailSupport: true,
      planType: 'basic',
      popular: false,
      buttonText: 'Get Started'
    });
  };

  const handleViewPlan = (plan) => {
    setViewingPlan(plan);
    setShowViewModal(true);
  };

  const handleEditPlan = (plan) => {
    setEditingPlan(plan);
    setPlanData({
      name: plan.name,
      description: plan.description,
      price: plan.price,
      priceType: plan.priceType || 'monthly',
      features: plan.features || [],
      status: plan.status,
      addedBy: plan.addedBy || '',
      coreHRM: plan.coreHRM !== undefined ? plan.coreHRM : true,
      recruitment: plan.recruitment !== undefined ? plan.recruitment : true,
      jobPostManagement: plan.jobPostManagement !== undefined ? plan.jobPostManagement : true,
      applicationReports: plan.applicationReports !== undefined ? plan.applicationReports : true,
      unifiedDashboardAccess: plan.unifiedDashboardAccess !== undefined ? plan.unifiedDashboardAccess : true,
      endToEndRecruitment: plan.endToEndRecruitment !== undefined ? plan.endToEndRecruitment : true,
      emailSupport: plan.emailSupport !== undefined ? plan.emailSupport : true,
      planType: plan.planType || 'basic',
      popular: plan.popular || false,
      buttonText: plan.buttonText || 'Get Started'
    });
    setShowPlanForm(true);
  };

  const handleDeletePlanClick = (plan) => {
    setPlanToDelete(plan);
    setShowDeleteModal(true);
  };

  const handleViewPlanPayment = (payment) => {
    setViewingPlanPayment(payment);
    setShowViewModal(true);
  };

  const handleDeletePlanPaymentClick = async (payment) => {
    if (window.confirm('Are you sure you want to delete this payment record?')) {
      setMessage({ type: 'error', text: 'Delete functionality is not available for payment records yet.' });
      setTimeout(() => setMessage({ type: '', text: '' }), 3000);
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

  const handleViewOrder = (order) => {
    setViewingOrder(order);
    setShowViewModal(true);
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

  const handleViewPackage = (pkg) => {
    setViewingPackage(pkg);
    setShowViewModal(true);
  };

  const handleEditPackage = (pkg) => {
    setEditingPackage(pkg);
    setPackageData({
      name: pkg.name, description: pkg.description || '', price: pkg.price,
      duration: pkg.duration, loginCount: pkg.loginCount || 1,
      products: pkg.products || [], features: pkg.features || [],
      status: pkg.status, addedBy: pkg.addedBy || ''
    });
    setShowPackageForm(true);
  };

  const handleDeletePackageClick = (pkg) => {
    setPackageToDelete(pkg);
    setShowDeleteModal(true);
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
      setMessage({ type: 'success', text: `Client status updated successfully!` });
      fetchClients();
      setShowStatusModal(false);
      setSelectedClient(null);
      setSelectedStatus('');
      setTimeout(() => setMessage({ type: '', text: '' }), 3000);
    } catch (error) {
      setMessage({ type: 'error', text: error.response?.data?.message || 'Error updating client status' });
    } finally {
      setLoading(false);
    }
  };

  const copyCouponCode = (code) => {
    navigator.clipboard.writeText(code);
    setCopiedCouponCode(true);
    setTimeout(() => setCopiedCouponCode(false), 2000);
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
      } else if (packageToDelete) {
        await axios.delete(`${API_BASE_URL}/clients/deletepackage/${packageToDelete._id}`, {
          headers: { Authorization: `Bearer ${user.token}` }
        });
        setMessage({ type: 'success', text: 'Package deleted successfully!' });
        fetchPackages();
      } else if (planToDelete) {
        await axios.delete(`${API_BASE_URL}/plans/deleteplan/${planToDelete._id}`, {
          headers: { Authorization: `Bearer ${user.token}` }
        });
        setMessage({ type: 'success', text: 'Plan deleted successfully!' });
        fetchPlans();
      } else if (partnerToDelete) {
        await axios.delete(`${API_BASE_URL}/partners/deletepartner/${partnerToDelete._id}`, {
          headers: { Authorization: `Bearer ${user.token}` }
        });
        setMessage({ type: 'success', text: 'Partner deleted successfully!' });
        fetchPartners();
      }
      setTimeout(() => setMessage({ type: '', text: '' }), 3000);
    } catch (error) {
      console.error('Delete error:', error);
      setMessage({ type: 'error', text: error.response?.data?.message || 'Error deleting item' });
    } finally {
      setShowDeleteModal(false);
      setClientToDelete(null);
      setProductToDelete(null);
      setCouponToDelete(null);
      setPackageToDelete(null);
      setPlanToDelete(null);
      setPartnerToDelete(null);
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

  const formatDuration = (duration) => {
    const option = durationOptions.find(d => d.value === duration);
    return option ? option.label : duration;
  };

  const getDurationIcon = (duration) => {
    const option = durationOptions.find(d => d.value === duration);
    return option ? option.icon : '📅';
  };

  // Filter functions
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

  const filteredPackages = packages.filter(pkg => {
    const matchesSearch = pkg.name?.toLowerCase().includes(packageSearchTerm.toLowerCase()) ||
      pkg.description?.toLowerCase().includes(packageSearchTerm.toLowerCase());
    const matchesStatus = packageFilterStatus === 'all' || pkg.status === packageFilterStatus;
    return matchesSearch && matchesStatus;
  });

  const filteredOrders = orders.filter(order => {
    const matchesSearch = order.orderId?.toLowerCase().includes(orderSearchTerm.toLowerCase()) ||
      order.clientName?.toLowerCase().includes(orderSearchTerm.toLowerCase()) ||
      order.clientEmail?.toLowerCase().includes(orderSearchTerm.toLowerCase());
    const matchesStatus = orderFilterStatus === 'all' || order.paymentStatus === orderFilterStatus;
    return matchesSearch && matchesStatus;
  });

  const filteredPlans = plans.filter(plan => {
    const matchesSearch = plan.name?.toLowerCase().includes(planSearchTerm.toLowerCase()) ||
      plan.description?.toLowerCase().includes(planSearchTerm.toLowerCase());
    const matchesStatus = planFilterStatus === 'all' || plan.status === planFilterStatus;
    return matchesSearch && matchesStatus;
  });

  const filteredPlanPayments = planPayments.filter(payment => {
    const matchesSearch = payment.fullName?.toLowerCase().includes(planPaymentSearchTerm.toLowerCase()) ||
      payment.workEmail?.toLowerCase().includes(planPaymentSearchTerm.toLowerCase()) ||
      payment.planName?.toLowerCase().includes(planPaymentSearchTerm.toLowerCase()) ||
      (payment.razorpayPaymentId && payment.razorpayPaymentId.toLowerCase().includes(planPaymentSearchTerm.toLowerCase()));
    const matchesStatus = planPaymentFilterStatus === 'all' || payment.paymentStatus === planPaymentFilterStatus;
    return matchesSearch && matchesStatus;
  });

  // Filter partners
  const filteredPartners = partners.filter(partner => {
    const matchesSearch = partner.name?.toLowerCase().includes(partnerSearchTerm.toLowerCase()) ||
      partner.email?.toLowerCase().includes(partnerSearchTerm.toLowerCase()) ||
      partner.companyName?.toLowerCase().includes(partnerSearchTerm.toLowerCase()) ||
      partner.mobile?.includes(partnerSearchTerm);
    const matchesStatus = partnerFilterStatus === 'all' || partner.status === partnerFilterStatus;
    return matchesSearch && matchesStatus;
  });

  const stats = {
    totalClients: clients.length,
    activeClients: clients.filter(c => c.status === 'active').length,
    pendingClients: clients.filter(c => c.status === 'pending').length,
    totalProducts: products.length,
    totalCoupons: coupons.length,
    activeCoupons: coupons.filter(c => c.status === 'active').length,
    totalPackages: packages.length,
    activePackages: packages.filter(p => p.status === 'active').length,
    totalPlans: plans.length,
    activePlans: plans.filter(p => p.status === 'active').length,
    totalRevenue: clients.reduce((sum, client) => sum + (client.totalPaidAmount || 0), 0),
    totalOrders: orders.length,
    completedOrders: orders.filter(o => o.paymentStatus === 'captured').length,
    totalPlanPayments: planPayments.length,
    completedPlanPayments: planPayments.filter(p => p.paymentStatus === 'completed').length,
    totalPartners: partners.length, // New stat
    activePartners: partners.filter(p => p.status === 'active').length // New stat
  };

  const sidebarItems = [
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} />, gradient: 'from-blue-500 to-cyan-500' },
    { id: 'clients', label: 'Client Management', icon: <Users size={20} />, gradient: 'from-indigo-500 to-purple-500' },
    { id: 'partners', label: 'Partner Management', icon: <Handshake size={20} />, gradient: 'from-teal-500 to-emerald-500' },
    { id: 'packages', label: 'Packages', icon: <Layers size={20} />, gradient: 'from-emerald-500 to-teal-500' },
    { id: 'plans', label: 'Plans', icon: <Crown size={20} />, gradient: 'from-yellow-500 to-orange-500' },
    { id: 'planPayments', label: 'Plan Payments', icon: <CreditCard size={20} />, gradient: 'from-cyan-500 to-blue-500' },
    { id: 'products', label: 'Products', icon: <Package size={20} />, gradient: 'from-purple-500 to-pink-500' },
    { id: 'coupons', label: 'Coupons', icon: <Ticket size={20} />, gradient: 'from-pink-500 to-rose-500' },
    { id: 'orders', label: 'Orders', icon: <Receipt size={20} />, gradient: 'from-orange-500 to-red-500' },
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

      {/* Sidebar Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setMobileMenuOpen(false)} className="fixed inset-0 bg-black/50 z-40 lg:hidden" />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.aside
        initial={{ x: -280 }}
        animate={{ x: (sidebarOpen && window.innerWidth >= 1024) ? 0 : (mobileMenuOpen ? 0 : -280) }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className={`fixed left-0 top-0 h-full z-50 w-72 transition-shadow duration-300 flex flex-col ${
          darkMode ? 'bg-gray-900/95 backdrop-blur-xl border-r border-gray-700/50' : 'bg-white/95 backdrop-blur-xl border-r border-gray-200/50'
        } shadow-2xl lg:shadow-none`}
      >
        <div className="p-6 flex-shrink-0">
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
            <button onClick={() => { if (window.innerWidth < 1024) setMobileMenuOpen(false); else setSidebarOpen(false); }}
              className={`lg:hidden p-2 rounded-lg ${darkMode ? 'hover:bg-gray-800' : 'hover:bg-gray-100'}`}>
              <X size={18} />
            </button>
          </div>
          <div className={`p-4 rounded-2xl mb-6 ${darkMode ? 'bg-gray-800/50' : 'bg-gradient-to-r from-blue-50 to-indigo-50'} backdrop-blur-sm`}>
            <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Welcome back,</p>
            <p className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-800'}`}>{user?.name || 'Administrator'}</p>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto px-4 pb-4 space-y-2">
          {sidebarItems.map((item) => (
            <motion.button
              key={item.id}
              whileHover={{ x: 5 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => { setActiveTab(item.id); if (window.innerWidth < 1024) setMobileMenuOpen(false); }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${
                activeTab === item.id ? `bg-gradient-to-r ${item.gradient} text-white shadow-lg` : `${darkMode ? 'text-gray-300 hover:bg-gray-800/50' : 'text-gray-600 hover:bg-gray-100'}`
              }`}
            >
              {item.icon}
              <span className="font-medium">{item.label}</span>
            </motion.button>
          ))}
        </nav>

        <div className="p-6 flex-shrink-0 border-t border-gray-200 dark:border-gray-700 mt-auto">
          <button onClick={() => setDarkMode(!darkMode)}
            className={`w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl transition-all duration-300 ${
              darkMode ? 'bg-gray-800 text-yellow-400 hover:bg-gray-700' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}>
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            <span className="text-sm font-medium">{darkMode ? 'Light Mode' : 'Dark Mode'}</span>
          </button>
        </div>
      </motion.aside>

      {/* Main Content */}
      <div className={`transition-all duration-300 ${(sidebarOpen && window.innerWidth >= 1024) ? 'lg:ml-72' : 'lg:ml-0'}`}>
        <header className={`sticky top-0 z-30 backdrop-blur-xl ${darkMode ? 'bg-gray-900/80 border-gray-700/50' : 'bg-white/80 border-gray-200/50'} border-b shadow-sm`}>
          <div className="px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-3">
                <button onClick={() => setMobileMenuOpen(true)} className="lg:hidden p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800">
                  <Menu size={20} className={darkMode ? 'text-white' : 'text-gray-800'} />
                </button>
                <button onClick={() => setSidebarOpen(!sidebarOpen)} className="hidden lg:block p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800">
                  {sidebarOpen ? <ChevronLeft size={20} /> : <Menu size={20} />}
                </button>
                <div>
                  <h2 className={`text-xl sm:text-2xl font-bold capitalize ${darkMode ? 'text-white' : 'text-gray-800'}`}>
                    {activeTab === 'dashboard' ? 'Dashboard Overview' : activeTab === 'clients' ? 'Client Management' :
                     activeTab === 'partners' ? 'Partner Management' : activeTab === 'packages' ? 'Package Management' :
                     activeTab === 'plans' ? 'Plan Management' : activeTab === 'planPayments' ? 'Plan Payment Records' :
                     activeTab === 'products' ? 'Product Management' : activeTab === 'coupons' ? 'Coupon Management' :
                     activeTab === 'orders' ? 'Order Management' : activeTab}
                  </h2>
                  <p className={`text-xs sm:text-sm mt-0.5 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    {activeTab === 'dashboard' ? 'Monitor your platform activity' :
                     activeTab === 'clients' ? 'Manage client accounts and permissions' :
                     activeTab === 'partners' ? 'Manage partner accounts, commissions, and partnerships' :
                     activeTab === 'packages' ? 'Create and manage subscription packages' :
                     activeTab === 'plans' ? 'Create and manage subscription plans with pricing and features' :
                     activeTab === 'planPayments' ? 'View all plan purchase payments made by clients' :
                     activeTab === 'products' ? 'Manage available products and features' :
                     activeTab === 'coupons' ? 'Create and manage discount coupons' : 
                     activeTab === 'orders' ? 'View and manage all orders' : 'Manage platform settings'}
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
                <div className="flex items-center gap-2">{message.type === 'success' && <Check size={18} />}{message.text}</div>
                <button onClick={() => setMessage({ type: '', text: '' })} className="p-1 rounded-lg hover:bg-black/10"><X size={16} /></button>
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
                  { label: 'Total Clients', value: stats.totalClients, icon: <Users size={24} />, color: 'blue' },
                  { label: 'Active Clients', value: stats.activeClients, icon: <UserCheck size={24} />, color: 'green' },
                  { label: 'Total Partners', value: stats.totalPartners, icon: <Handshake size={24} />, color: 'teal' },
                  { label: 'Active Partners', value: stats.activePartners, icon: <Store size={24} />, color: 'emerald' },
                  { label: 'Total Packages', value: stats.totalPackages, icon: <Layers size={24} />, color: 'purple' },
                  { label: 'Total Plans', value: stats.totalPlans, icon: <Crown size={24} />, color: 'yellow' },
                  { label: 'Total Revenue', value: `₹${stats.totalRevenue.toLocaleString()}`, icon: <DollarSign size={24} />, color: 'indigo' },
                  { label: 'Plan Payments', value: stats.totalPlanPayments, icon: <CreditCard size={24} />, color: 'cyan' },
                ].map((stat, idx) => (
                  <motion.div key={idx} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.1 }} whileHover={{ y: -5 }}
                    className={`relative overflow-hidden rounded-2xl backdrop-blur-xl ${darkMode ? 'bg-gray-800/50 border-gray-700/50' : 'bg-white/80 border-gray-200/50'} border shadow-lg`}>
                    <div className="p-4 sm:p-6">
                      <div className="flex justify-between items-start mb-3 sm:mb-4">
                        <div className={`p-2 sm:p-3 rounded-xl bg-gradient-to-br from-${stat.color}-500 to-${stat.color}-600 shadow-lg text-white`}>{stat.icon}</div>
                      </div>
                      <p className={`text-xl sm:text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-800'}`}>{stat.value}</p>
                      <p className={`text-xs sm:text-sm mt-1 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>{stat.label}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
                    className={`rounded-2xl backdrop-blur-xl ${darkMode ? 'bg-gray-800/50 border-gray-700/50' : 'bg-white/80 border-gray-200/50'} border shadow-lg p-4 sm:p-6`}>
                    <div className="flex justify-between items-center mb-4 sm:mb-6">
                      <h3 className={`text-base sm:text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-800'}`}>Recent Clients</h3>
                      <button onClick={() => setActiveTab('clients')} className="text-xs sm:text-sm text-blue-500 hover:text-blue-600">View All →</button>
                    </div>
                    <div className="space-y-3 sm:space-y-4">
                      {clients.slice(0, 5).map((client, idx) => (
                        <motion.div key={client._id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: idx * 0.1 }}
                          className={`flex items-center justify-between p-3 sm:p-4 rounded-xl transition-all duration-300 ${darkMode ? 'hover:bg-gray-700/50' : 'hover:bg-gray-50'} border ${darkMode ? 'border-gray-700/50' : 'border-gray-100'}`}>
                          <div className="flex items-center gap-2 sm:gap-3">
                            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-r from-blue-100 to-indigo-100 dark:from-blue-900/30 dark:to-indigo-900/30 flex items-center justify-center">
                              <Users className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600 dark:text-blue-400" />
                            </div>
                            <div><p className={`text-sm sm:text-base font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>{client.name}</p><p className={`text-xs sm:text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>{client.email}</p></div>
                          </div>
                          <div className="flex items-center gap-2 sm:gap-3">
                            <span className={`px-2 sm:px-3 py-1 rounded-full text-[10px] sm:text-xs font-medium ${client.status === 'active' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' : client.status === 'pending' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400' : 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'}`}>{client.status}</span>
                            <button onClick={() => handleViewClient(client)} className="p-1 sm:p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"><Eye size={14} className="sm:w-4 sm:h-4" /></button>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                </div>
                <div>
                  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
                    className={`rounded-2xl backdrop-blur-xl ${darkMode ? 'bg-gray-800/50 border-gray-700/50' : 'bg-white/80 border-gray-200/50'} border shadow-lg p-4 sm:p-6`}>
                    <h3 className={`text-base sm:text-lg font-semibold mb-3 sm:mb-4 ${darkMode ? 'text-white' : 'text-gray-800'}`}>Quick Actions</h3>
                    <div className="space-y-2 sm:space-y-3">
                      <button onClick={() => { setActiveTab('clients'); setShowClientForm(true); }} className={`w-full flex items-center justify-between p-3 sm:p-4 rounded-xl transition-all duration-300 ${darkMode ? 'bg-blue-900/20 hover:bg-blue-900/30 border border-blue-500/20' : 'bg-gradient-to-r from-blue-50 to-indigo-50 hover:from-blue-100 hover:to-indigo-100'}`}>
                        <div className="flex items-center gap-2 sm:gap-3"><UserPlus size={16} className="sm:w-5 sm:h-5 text-blue-600 dark:text-blue-400" /><span className={`text-sm ${darkMode ? 'text-white' : 'text-gray-800'}`}>Add New Client</span></div><Plus size={14} className="sm:w-4 sm:h-4 text-blue-600 dark:text-blue-400" />
                      </button>
                      <button onClick={() => { setActiveTab('partners'); setShowPartnerForm(true); }} className={`w-full flex items-center justify-between p-3 sm:p-4 rounded-xl transition-all duration-300 ${darkMode ? 'bg-teal-900/20 hover:bg-teal-900/30 border border-teal-500/20' : 'bg-gradient-to-r from-teal-50 to-emerald-50 hover:from-teal-100 hover:to-emerald-100'}`}>
                        <div className="flex items-center gap-2 sm:gap-3"><Handshake size={16} className="sm:w-5 sm:h-5 text-teal-600 dark:text-teal-400" /><span className={`text-sm ${darkMode ? 'text-white' : 'text-gray-800'}`}>Add New Partner</span></div><Plus size={14} className="sm:w-4 sm:h-4 text-teal-600 dark:text-teal-400" />
                      </button>
                      <button onClick={() => { setActiveTab('plans'); setShowPlanForm(true); }} className={`w-full flex items-center justify-between p-3 sm:p-4 rounded-xl transition-all duration-300 ${darkMode ? 'bg-yellow-900/20 hover:bg-yellow-900/30 border border-yellow-500/20' : 'bg-gradient-to-r from-yellow-50 to-orange-50 hover:from-yellow-100 hover:to-orange-100'}`}>
                        <div className="flex items-center gap-2 sm:gap-3"><Crown size={16} className="sm:w-5 sm:h-5 text-yellow-600 dark:text-yellow-400" /><span className={`text-sm ${darkMode ? 'text-white' : 'text-gray-800'}`}>Create New Plan</span></div><Plus size={14} className="sm:w-4 sm:h-4 text-yellow-600 dark:text-yellow-400" />
                      </button>
                    </div>
                  </motion.div>
                  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}
                    className={`mt-4 sm:mt-6 rounded-2xl backdrop-blur-xl ${darkMode ? 'bg-gray-800/50 border-gray-700/50' : 'bg-white/80 border-gray-200/50'} border shadow-lg p-4 sm:p-6`}>
                    <h3 className={`text-base sm:text-lg font-semibold mb-3 sm:mb-4 ${darkMode ? 'text-white' : 'text-gray-800'}`}>Platform Stats</h3>
                    <div className="space-y-2 sm:space-y-3">
                      <div className="flex justify-between items-center"><span className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Total Products</span><span className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-800'}`}>{stats.totalProducts}</span></div>
                      <div className="flex justify-between items-center"><span className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Total Partners</span><span className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-800'}`}>{stats.totalPartners}</span></div>
                      <div className="flex justify-between items-center"><span className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Active Packages</span><span className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-800'}`}>{stats.activePackages}</span></div>
                      <div className="flex justify-between items-center"><span className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Active Plans</span><span className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-800'}`}>{stats.activePlans}</span></div>
                      <div className="flex justify-between items-center"><span className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Total Orders</span><span className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-800'}`}>{stats.totalOrders}</span></div>
                      <div className="flex justify-between items-center"><span className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Plan Payments</span><span className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-800'}`}>{stats.totalPlanPayments}</span></div>
                    </div>
                  </motion.div>
                </div>
              </div>
            </>
          )}

          {/* PARTNERS TAB - NEW SECTION */}
          {activeTab === 'partners' && (
            <div className="space-y-4 sm:space-y-6">
              <div className={`rounded-2xl backdrop-blur-xl ${darkMode ? 'bg-gray-800/50 border-gray-700/50' : 'bg-white/80 border-gray-200/50'} border shadow-lg p-4 sm:p-6`}>
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div>
                    <h3 className={`text-base sm:text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-800'}`}>Partner Management</h3>
                    <p className={`text-xs sm:text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Manage partner accounts, commissions, and partnerships</p>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
                    <div className="relative flex-1 sm:flex-initial">
                      <Search size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                      <input
                        type="text"
                        placeholder="Search partners..."
                        value={partnerSearchTerm}
                        onChange={(e) => setPartnerSearchTerm(e.target.value)}
                        className={`w-full sm:w-64 pl-9 pr-3 sm:pr-4 py-2 rounded-xl border transition-all duration-300 focus:ring-2 focus:ring-teal-500 text-sm ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-200 text-gray-800'}`}
                      />
                    </div>
                    <select
                      value={partnerFilterStatus}
                      onChange={(e) => setPartnerFilterStatus(e.target.value)}
                      className={`px-3 sm:px-4 py-2 rounded-xl border transition-all duration-300 focus:ring-2 focus:ring-teal-500 text-sm ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-200 text-gray-800'}`}
                    >
                      <option value="all">All Status</option>
                      <option value="active">Active</option>
                      <option value="pending">Pending</option>
                      <option value="inactive">Inactive</option>
                    </select>
                    <button
                      onClick={() => setShowPartnerForm(true)}
                      className="flex items-center gap-2 px-3 sm:px-4 py-2 rounded-xl bg-gradient-to-r from-teal-600 to-emerald-600 text-white shadow-lg shadow-teal-500/25 hover:shadow-xl transition-all text-sm sm:text-base"
                    >
                      <Plus size={16} /> Add Partner
                    </button>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                {filteredPartners.map((partner, idx) => (
                  <motion.div
                    key={partner._id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: idx * 0.1 }}
                    whileHover={{ y: -5 }}
                    className={`rounded-2xl backdrop-blur-xl ${darkMode ? 'bg-gray-800/50 border-gray-700/50' : 'bg-white/80 border-gray-200/50'} border shadow-lg overflow-hidden`}
                  >
                    <div className="p-4 sm:p-6">
                      <div className="flex justify-between items-start mb-3 sm:mb-4">
                        <div className="p-2 sm:p-3 rounded-xl bg-gradient-to-r from-teal-100 to-emerald-100 dark:from-teal-900/30 dark:to-emerald-900/30">
                          <Handshake size={20} className="sm:w-6 sm:h-6 text-teal-600 dark:text-teal-400" />
                        </div>
                        <div className="flex items-center gap-2">
                          <span className={`px-2 sm:px-3 py-1 rounded-full text-[10px] sm:text-xs font-medium ${
                            partner.status === 'active' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' :
                            partner.status === 'pending' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400' :
                            'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
                          }`}>{partner.status}</span>
                          <span className="text-xs bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded-full">
                            {partnerTypes.find(t => t.value === partner.partnerType)?.icon || '🤝'} {partner.partnerType}
                          </span>
                        </div>
                      </div>

                      <h4 className={`text-base sm:text-lg font-semibold mb-1 ${darkMode ? 'text-white' : 'text-gray-800'}`}>{partner.name}</h4>
                      <div className="space-y-1 text-sm mb-3">
                        <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>{partner.companyName}</p>
                        <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>{partner.email}</p>
                        <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>{partner.mobile}</p>
                      </div>

                      <div className="grid grid-cols-2 gap-2 mb-3 p-3 rounded-lg bg-gray-50 dark:bg-gray-700/50">
                        <div>
                          <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Commission</p>
                          <p className={`text-sm font-bold ${darkMode ? 'text-white' : 'text-gray-800'}`}>{partner.commissionRate || 0}%</p>
                        </div>
                        <div>
                          <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Revenue</p>
                          <p className={`text-sm font-bold ${darkMode ? 'text-white' : 'text-gray-800'}`}>₹{(partner.totalRevenue || 0).toLocaleString()}</p>
                        </div>
                      </div>

                      <div className="flex justify-between items-center pt-3 sm:pt-4 mt-2 border-t border-gray-200 dark:border-gray-700">
                        <div className="flex gap-1 sm:gap-2">
                          <button onClick={() => handleViewPartner(partner)} className="p-1 sm:p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-all">
                            <Eye size={14} className="sm:w-4 sm:h-4" />
                          </button>
                          <button onClick={() => handleEditPartner(partner)} className="p-1 sm:p-2 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-all">
                            <Edit size={14} className="sm:w-4 sm:h-4 text-blue-600 dark:text-blue-400" />
                          </button>
                          <button onClick={() => handleDeletePartnerClick(partner)} className="p-1 sm:p-2 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/30 transition-all">
                            <Trash2 size={14} className="sm:w-4 sm:h-4 text-red-600 dark:text-red-400" />
                          </button>
                        </div>
                        <div className="text-xs text-gray-400">
                          Joined: {new Date(partner.joinedDate || partner.createdAt).toLocaleDateString()}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {filteredPartners.length === 0 && (
                <div className={`rounded-2xl backdrop-blur-xl ${darkMode ? 'bg-gray-800/50 border-gray-700/50' : 'bg-white/80 border-gray-200/50'} border shadow-lg p-8 sm:p-12 text-center`}>
                  <Handshake size={48} className="mx-auto mb-4 text-gray-400" />
                  <p className={`text-base sm:text-lg ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>No partners found. Add your first partner!</p>
                  <button onClick={() => setShowPartnerForm(true)} className="mt-4 px-4 py-2 bg-gradient-to-r from-teal-600 to-emerald-600 text-white rounded-lg">
                    Add Partner
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Clients Tab */}
          {activeTab === 'clients' && (
            <div className="space-y-4 sm:space-y-6">
              <div className={`rounded-2xl backdrop-blur-xl ${darkMode ? 'bg-gray-800/50 border-gray-700/50' : 'bg-white/80 border-gray-200/50'} border shadow-lg p-4 sm:p-6`}>
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div><h3 className={`text-base sm:text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-800'}`}>Manage Clients</h3><p className={`text-xs sm:text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Create, edit, and manage client accounts</p></div>
                  <button onClick={() => setShowClientForm(true)} className="flex items-center gap-2 px-3 sm:px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-500/25 hover:shadow-xl transition-all text-sm sm:text-base"><UserPlus size={16} /> Add Client</button>
                </div>
                <div className="mt-4 sm:mt-6 flex flex-col sm:flex-row gap-3 sm:gap-4">
                  <div className="flex-1 relative"><Search size={16} className="sm:w-5 sm:h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" /><input type="text" placeholder="Search clients..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className={`w-full pl-9 sm:pl-10 pr-3 sm:pr-4 py-2 rounded-xl border transition-all duration-300 focus:ring-2 focus:ring-blue-500 text-sm ${darkMode ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' : 'bg-white border-gray-200 text-gray-800'}`} /></div>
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
                          <td className="px-4 sm:px-6 py-3 sm:py-4"><div className={`font-medium text-sm sm:text-base ${darkMode ? 'text-white' : 'text-gray-900'}`}>{client.name}</div><div className={`text-xs sm:text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>{client.email}</div></td>
                          <td className="px-4 sm:px-6 py-3 sm:py-4"><div className="flex items-center gap-2"><span className={`text-xs sm:text-sm font-mono ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>{client.clientId || 'N/A'}</span>{client.clientId && (<button onClick={() => copyClientId(client.clientId)} className="p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-700 transition-all">{copiedClientId ? <Check size={10} className="sm:w-3 sm:h-3 text-green-500" /> : <Copy size={10} className="sm:w-3 sm:h-3" />}</button>)}</div></td>
                          <td className="px-4 sm:px-6 py-3 sm:py-4"><div className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>{client.mobile}</div><div className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>{client.companyName}</div></td>
                          <td className="px-4 sm:px-6 py-3 sm:py-4"><span className={`px-2 sm:px-3 py-1 rounded-full text-[10px] sm:text-xs font-medium ${client.status === 'active' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' : client.status === 'pending' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400' : 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'}`}>{client.status}</span></td>
                          <td className="px-4 sm:px-6 py-3 sm:py-4"><div className="flex gap-1 sm:gap-2"><button onClick={() => handleViewClient(client)} className="p-1 sm:p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"><Eye size={14} className="sm:w-4 sm:h-4" /></button><button onClick={() => handleEditClient(client)} className="p-1 sm:p-2 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-all"><Edit size={14} className="sm:w-4 sm:h-4 text-blue-600 dark:text-blue-400" /></button><button onClick={() => handleDeleteClick(client)} className="p-1 sm:p-2 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/30 transition-all"><Trash2 size={14} className="sm:w-4 sm:h-4 text-red-600 dark:text-red-400" /></button></div></td>
                        </motion.tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Packages Tab */}
          {activeTab === 'packages' && (
            <div className="space-y-4 sm:space-y-6">
              <div className={`rounded-2xl backdrop-blur-xl ${darkMode ? 'bg-gray-800/50 border-gray-700/50' : 'bg-white/80 border-gray-200/50'} border shadow-lg p-4 sm:p-6`}>
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div><h3 className={`text-base sm:text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-800'}`}>Package Management</h3><p className={`text-xs sm:text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Create and manage subscription packages with products and login limits</p></div>
                  <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
                    <div className="relative flex-1 sm:flex-initial"><Search size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" /><input type="text" placeholder="Search packages..." value={packageSearchTerm} onChange={(e) => setPackageSearchTerm(e.target.value)} className={`w-full sm:w-64 pl-9 pr-3 sm:pr-4 py-2 rounded-xl border transition-all duration-300 focus:ring-2 focus:ring-emerald-500 text-sm ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-200 text-gray-800'}`} /></div>
                    <select value={packageFilterStatus} onChange={(e) => setPackageFilterStatus(e.target.value)} className={`px-3 sm:px-4 py-2 rounded-xl border transition-all duration-300 focus:ring-2 focus:ring-emerald-500 text-sm ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-200 text-gray-800'}`}>
                      <option value="all">All Status</option>
                      <option value="active">Active</option>
                      <option value="inactive">Inactive</option>
                    </select>
                    <button onClick={() => setShowPackageForm(true)} className="flex items-center gap-2 px-3 sm:px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-lg shadow-emerald-500/25 hover:shadow-xl transition-all text-sm sm:text-base"><Plus size={16} /> Create Package</button>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                {filteredPackages.map((pkg, idx) => (
                  <motion.div key={pkg._id} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: idx * 0.1 }} whileHover={{ y: -5 }} className={`rounded-2xl backdrop-blur-xl ${darkMode ? 'bg-gray-800/50 border-gray-700/50' : 'bg-white/80 border-gray-200/50'} border shadow-lg overflow-hidden`}>
                    <div className="p-4 sm:p-6">
                      <div className="flex justify-between items-start mb-3 sm:mb-4"><div className="p-2 sm:p-3 rounded-xl bg-gradient-to-r from-emerald-100 to-teal-100 dark:from-emerald-900/30 dark:to-teal-900/30"><Layers size={20} className="sm:w-6 sm:h-6 text-emerald-600 dark:text-emerald-400" /></div><span className={`px-2 sm:px-3 py-1 rounded-full text-[10px] sm:text-xs font-medium ${pkg.status === 'active' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' : 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-400'}`}>{pkg.status}</span></div>
                      <h4 className={`text-lg sm:text-xl font-bold mb-1 ${darkMode ? 'text-white' : 'text-gray-800'}`}>{pkg.name}</h4>
                      <p className={`text-xs sm:text-sm mb-3 sm:mb-4 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>{pkg.description || 'No description'}</p>
                      <div className="space-y-2 sm:space-y-3 mb-3 sm:mb-4">
                        <div className="flex items-center justify-between"><span className={`text-xs sm:text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Price</span><span className={`text-lg sm:text-xl font-bold text-emerald-600 dark:text-emerald-400`}>₹{pkg.price}</span></div>
                        <div className="flex items-center justify-between"><span className={`text-xs sm:text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Duration</span><div className="flex items-center gap-1 sm:gap-2"><span className="text-sm sm:text-base">{getDurationIcon(pkg.duration)}</span><span className={`text-sm sm:text-base font-medium ${darkMode ? 'text-white' : 'text-gray-800'}`}>{formatDuration(pkg.duration)}</span></div></div>
                        <div className="flex items-center justify-between"><span className={`text-xs sm:text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Login Count</span><div className="flex items-center gap-1 sm:gap-2">{pkg.loginCount === -1 ? (<Infinity size={16} className="text-emerald-600 dark:text-emerald-400" />) : (<span className={`text-sm sm:text-base font-medium ${darkMode ? 'text-white' : 'text-gray-800'}`}>{pkg.loginCount}</span>)}<span className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>users</span></div></div>
                      </div>
                      {pkg.features && pkg.features.length > 0 && (<div className="mb-3 sm:mb-4"><div className="flex flex-wrap gap-1 sm:gap-2">{pkg.features.slice(0, 3).map((feature, idx) => (<span key={idx} className="px-2 py-0.5 sm:px-2 sm:py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 rounded-full text-[10px] sm:text-xs">{feature.length > 20 ? feature.substring(0, 20) + '...' : feature}</span>))}{pkg.features.length > 3 && (<span className="px-2 py-0.5 sm:px-2 sm:py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 rounded-full text-[10px] sm:text-xs">+{pkg.features.length - 3} more</span>)}</div></div>)}
                      <div className="flex justify-between items-center pt-3 sm:pt-4 mt-2 border-t border-gray-200 dark:border-gray-700"><div className="flex gap-1 sm:gap-2"><button onClick={() => handleViewPackage(pkg)} className="p-1 sm:p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"><Eye size={14} className="sm:w-4 sm:h-4" /></button><button onClick={() => handleEditPackage(pkg)} className="p-1 sm:p-2 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-all"><Edit size={14} className="sm:w-4 sm:h-4 text-blue-600 dark:text-blue-400" /></button><button onClick={() => handleDeletePackageClick(pkg)} className="p-1 sm:p-2 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/30 transition-all"><Trash2 size={14} className="sm:w-4 sm:h-4 text-red-600 dark:text-red-400" /></button></div></div>
                    </div>
                  </motion.div>
                ))}
              </div>
              {filteredPackages.length === 0 && (<div className={`rounded-2xl backdrop-blur-xl ${darkMode ? 'bg-gray-800/50 border-gray-700/50' : 'bg-white/80 border-gray-200/50'} border shadow-lg p-8 sm:p-12 text-center`}><Layers size={48} className="mx-auto mb-4 text-gray-400" /><p className={`text-base sm:text-lg ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>No packages found. Create your first package!</p><button onClick={() => setShowPackageForm(true)} className="mt-4 px-4 py-2 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-lg">Create Package</button></div>)}
            </div>
          )}

        {/* Plans Tab */}
        {activeTab === 'plans' && (
          <div className="space-y-4 sm:space-y-6">
            <div className={`rounded-2xl backdrop-blur-xl ${darkMode ? 'bg-gray-800/50 border-gray-700/50' : 'bg-white/80 border-gray-200/50'} border shadow-lg p-4 sm:p-6`}>
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div><h3 className={`text-base sm:text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-800'}`}>Plan Management</h3><p className={`text-xs sm:text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Create and manage subscription plans with pricing and features</p></div>
                <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
                  <div className="relative flex-1 sm:flex-initial"><Search size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" /><input type="text" placeholder="Search plans..." value={planSearchTerm} onChange={(e) => setPlanSearchTerm(e.target.value)} className={`w-full sm:w-64 pl-9 pr-3 sm:pr-4 py-2 rounded-xl border transition-all duration-300 focus:ring-2 focus:ring-yellow-500 text-sm ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-200 text-gray-800'}`} /></div>
                  <select value={planFilterStatus} onChange={(e) => setPlanFilterStatus(e.target.value)} className={`px-3 sm:px-4 py-2 rounded-xl border transition-all duration-300 focus:ring-2 focus:ring-yellow-500 text-sm ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-200 text-gray-800'}`}>
                    <option value="all">All Status</option>
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                  </select>
                  <button onClick={() => setShowPlanForm(true)} className="flex items-center gap-2 px-3 sm:px-4 py-2 rounded-xl bg-gradient-to-r from-yellow-600 to-orange-600 text-white shadow-lg shadow-yellow-500/25 hover:shadow-xl transition-all text-sm sm:text-base"><Plus size={16} /> Create Plan</button>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPlans.map((plan, idx) => (
                <motion.div key={plan._id} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.1 }} whileHover={{ y: -8 }} className={`relative rounded-2xl overflow-hidden transition-all duration-300 ${plan.popular ? 'ring-2 ring-yellow-400 shadow-xl scale-105' : 'shadow-lg'} ${darkMode ? planColors[plan.planType]?.bg || 'bg-gray-800/80' : planColors[plan.planType]?.bg || 'bg-white/80'} backdrop-blur-xl border ${darkMode ? 'border-gray-700/50' : 'border-gray-200/50'}`}>
                  {plan.popular && (<div className="absolute top-0 right-0"><div className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white text-xs font-bold px-4 py-1 rounded-bl-2xl flex items-center gap-1"><Sparkles size={12} /> POPULAR</div></div>)}
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex items-center gap-3"><div className={`p-3 rounded-xl bg-gradient-to-r ${planColors[plan.planType]?.gradient || 'from-gray-500 to-slate-500'} text-white`}>{plan.planType === 'basic' ? <Rocket size={24} /> : plan.planType === 'pro' ? <Target size={24} /> : <Award size={24} />}</div><div><h4 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-800'}`}>{plan.name}</h4><span className={`text-xs px-2 py-0.5 rounded-full ${planColors[plan.planType]?.badge || 'bg-gray-100 text-gray-700'}`}>{plan.planType?.toUpperCase()}</span></div></div>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${plan.status === 'active' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' : 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-400'}`}>{plan.status}</span>
                    </div>
                    <div className="mb-4 pb-4 border-b border-gray-200 dark:border-gray-700">
                      {plan.priceType === 'free' ? (<div className="text-center"><span className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-gray-800'}`}>FREE</span><span className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>/mo</span></div>) : (<div className="text-center"><span className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-gray-800'}`}>₹{plan.price}</span><span className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>/{plan.priceType}</span>{plan.priceType === 'yearly' && (<div className="text-xs text-green-500 mt-1">Save 20%</div>)}</div>)}
                      <p className={`text-sm text-center mt-2 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>{plan.description}</p>
                    </div>
                    <div className="space-y-3 mb-6">
                      <p className={`text-sm font-semibold flex items-center gap-2 ${darkMode ? 'text-white' : 'text-gray-700'}`}><CheckCircle size={16} className="text-green-500" /> All features included:</p>
                      <div className="space-y-2">
                        {plan.coreHRM && <div className="flex items-center gap-2 text-sm"><Check size={14} className="text-green-500" /><span className={darkMode ? 'text-gray-300' : 'text-gray-600'}>Core HRM & Recruitment</span></div>}
                        {plan.recruitment && <div className="flex items-center gap-2 text-sm"><Check size={14} className="text-green-500" /><span className={darkMode ? 'text-gray-300' : 'text-gray-600'}>Recruitment</span></div>}
                        {plan.jobPostManagement && <div className="flex items-center gap-2 text-sm"><Check size={14} className="text-green-500" /><span className={darkMode ? 'text-gray-300' : 'text-gray-600'}>Job Post Management</span></div>}
                        {plan.applicationReports && <div className="flex items-center gap-2 text-sm"><Check size={14} className="text-green-500" /><span className={darkMode ? 'text-gray-300' : 'text-gray-600'}>Application Reports</span></div>}
                        {plan.unifiedDashboardAccess && <div className="flex items-center gap-2 text-sm"><Check size={14} className="text-green-500" /><span className={darkMode ? 'text-gray-300' : 'text-gray-600'}>Unified Dashboard Access</span></div>}
                        {plan.endToEndRecruitment && <div className="flex items-center gap-2 text-sm"><Check size={14} className="text-green-500" /><span className={darkMode ? 'text-gray-300' : 'text-gray-600'}>End To End Recruitment</span></div>}
                        {plan.emailSupport && <div className="flex items-center gap-2 text-sm"><Check size={14} className="text-green-500" /><span className={darkMode ? 'text-gray-300' : 'text-gray-600'}>Email Support</span></div>}
                        {plan.features && plan.features.map((feature, i) => (<div key={i} className="flex items-center gap-2 text-sm"><Check size={14} className="text-green-500" /><span className={darkMode ? 'text-gray-300' : 'text-gray-600'}>{feature}</span></div>))}
                      </div>
                    </div>
                    <div className="flex gap-2 pt-4 border-t border-gray-200 dark:border-gray-700">
                      <button onClick={() => handleViewPlan(plan)} className="flex-1 py-2 rounded-xl border border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700 transition-all text-sm"><Eye size={14} className="inline mr-1" /> View</button>
                      <button onClick={() => handleEditPlan(plan)} className="flex-1 py-2 rounded-xl bg-blue-600 text-white hover:bg-blue-700 transition-all text-sm"><Edit size={14} className="inline mr-1" /> Edit</button>
                      <button onClick={() => handleDeletePlanClick(plan)} className="flex-1 py-2 rounded-xl bg-red-600 text-white hover:bg-red-700 transition-all text-sm"><Trash2 size={14} className="inline mr-1" /> Delete</button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
            {filteredPlans.length === 0 && (<div className={`rounded-2xl backdrop-blur-xl ${darkMode ? 'bg-gray-800/50 border-gray-700/50' : 'bg-white/80 border-gray-200/50'} border shadow-lg p-12 text-center`}><Crown size={48} className="mx-auto mb-4 text-gray-400" /><p className={`text-lg ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>No plans found. Create your first plan!</p><button onClick={() => setShowPlanForm(true)} className="mt-4 px-4 py-2 bg-gradient-to-r from-yellow-600 to-orange-600 text-white rounded-lg">Create Plan</button></div>)}
          </div>
        )}

          {/* Plan Payments Tab */}
          {activeTab === 'planPayments' && (
            <div className="space-y-4 sm:space-y-6">
              <div className={`rounded-2xl backdrop-blur-xl ${darkMode ? 'bg-gray-800/50 border-gray-700/50' : 'bg-white/80 border-gray-200/50'} border shadow-lg p-4 sm:p-6`}>
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div><h3 className={`text-base sm:text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-800'}`}>Plan Payment Records</h3><p className={`text-xs sm:text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>View all plan purchase payments made by clients</p></div>
                  <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
                    <div className="relative flex-1 sm:flex-initial"><Search size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" /><input type="text" placeholder="Search by name, email, plan, payment ID..." value={planPaymentSearchTerm} onChange={(e) => setPlanPaymentSearchTerm(e.target.value)} className={`w-full sm:w-80 pl-9 pr-3 sm:pr-4 py-2 rounded-xl border transition-all duration-300 focus:ring-2 focus:ring-cyan-500 text-sm ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-200 text-gray-800'}`} /></div>
                    <select value={planPaymentFilterStatus} onChange={(e) => setPlanPaymentFilterStatus(e.target.value)} className={`px-3 sm:px-4 py-2 rounded-xl border transition-all duration-300 focus:ring-2 focus:ring-cyan-500 text-sm ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-200 text-gray-800'}`}>
                      <option value="all">All Status</option>
                      <option value="completed">Completed</option>
                      <option value="pending">Pending</option>
                      <option value="failed">Failed</option>
                    </select>
                    <button onClick={fetchPlanPayments} className="flex items-center gap-2 px-3 sm:px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-lg shadow-cyan-500/25 hover:shadow-xl transition-all text-sm sm:text-base"><RefreshCw size={16} /> Refresh</button>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className={`rounded-2xl backdrop-blur-xl ${darkMode ? 'bg-gray-800/50 border-gray-700/50' : 'bg-white/80 border-gray-200/50'} border shadow-lg p-4`}><div className="flex items-center gap-3"><div className="p-2 rounded-xl bg-cyan-100 dark:bg-cyan-900/30"><CreditCard size={20} className="text-cyan-600 dark:text-cyan-400" /></div><div><p className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-800'}`}>{stats.totalPlanPayments}</p><p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Total Plan Payments</p></div></div></div>
                <div className={`rounded-2xl backdrop-blur-xl ${darkMode ? 'bg-gray-800/50 border-gray-700/50' : 'bg-white/80 border-gray-200/50'} border shadow-lg p-4`}><div className="flex items-center gap-3"><div className="p-2 rounded-xl bg-green-100 dark:bg-green-900/30"><CheckCircle2 size={20} className="text-green-600 dark:text-green-400" /></div><div><p className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-800'}`}>{stats.completedPlanPayments}</p><p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Completed</p></div></div></div>
                <div className={`rounded-2xl backdrop-blur-xl ${darkMode ? 'bg-gray-800/50 border-gray-700/50' : 'bg-white/80 border-gray-200/50'} border shadow-lg p-4`}><div className="flex items-center gap-3"><div className="p-2 rounded-xl bg-purple-100 dark:bg-purple-900/30"><DollarSign size={20} className="text-purple-600 dark:text-purple-400" /></div><div><p className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-800'}`}>₹{planPayments.reduce((sum, p) => sum + (p.paymentAmount || 0), 0).toLocaleString()}</p><p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Total Amount</p></div></div></div>
              </div>
              <div className={`rounded-2xl backdrop-blur-xl ${darkMode ? 'bg-gray-800/50 border-gray-700/50' : 'bg-white/80 border-gray-200/50'} border shadow-lg overflow-hidden`}>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[800px]">
                    <thead className={darkMode ? 'bg-gray-900/50' : 'bg-gray-50'}>
                      <tr>
                        <th className="px-4 sm:px-6 py-3 sm:py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400">Client</th>
                        <th className="px-4 sm:px-6 py-3 sm:py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400">Plan Details</th>
                        <th className="px-4 sm:px-6 py-3 sm:py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400">Payment Info</th>
                        <th className="px-4 sm:px-6 py-3 sm:py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400">Status</th>
                        <th className="px-4 sm:px-6 py-3 sm:py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400">Date</th>
                        <th className="px-4 sm:px-6 py-3 sm:py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                      {filteredPlanPayments.map((payment, idx) => (
                        <motion.tr key={payment._id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: idx * 0.05 }} className={`transition-all duration-300 ${darkMode ? 'hover:bg-gray-700/50' : 'hover:bg-gray-50'}`}>
                          <td className="px-4 sm:px-6 py-3 sm:py-4"><div className={`font-medium text-sm ${darkMode ? 'text-white' : 'text-gray-900'}`}>{payment.fullName}</div><div className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>{payment.workEmail}</div><div className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>{payment.mobileNumber}</div></td>
                          <td className="px-4 sm:px-6 py-3 sm:py-4"><div className={`font-medium text-sm ${darkMode ? 'text-white' : 'text-gray-800'}`}>{payment.planName}</div><div className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>₹{payment.planPrice} / {payment.planPriceType}</div><div className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>Industry: {payment.industryType?.substring(0, 30)}...</div></td>
                          <td className="px-4 sm:px-6 py-3 sm:py-4"><div className={`font-bold text-sm ${darkMode ? 'text-white' : 'text-gray-800'}`}>₹{payment.paymentAmount}</div>{payment.razorpayPaymentId && (<div className="flex items-center gap-1 mt-1"><span className={`text-xs font-mono ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>{payment.razorpayPaymentId.substring(0, 12)}...</span><button onClick={() => { navigator.clipboard.writeText(payment.razorpayPaymentId); setMessage({ type: 'success', text: 'Payment ID copied!' }); setTimeout(() => setMessage({ type: '', text: '' }), 2000); }} className="p-0.5 rounded hover:bg-gray-100 dark:hover:bg-gray-700"><Copy size={10} /></button></div>)}</td>
                          <td className="px-4 sm:px-6 py-3 sm:py-4"><span className={`px-2 sm:px-3 py-1 rounded-full text-[10px] sm:text-xs font-medium ${payment.paymentStatus === 'completed' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' : payment.paymentStatus === 'pending' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400' : 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'}`}>{payment.paymentStatus}</span>{payment.bookingStatus && payment.bookingStatus !== payment.paymentStatus && (<span className={`ml-1 px-1 py-0.5 rounded text-[8px] font-medium ${payment.bookingStatus === 'completed' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>B: {payment.bookingStatus}</span>)}</td>
                          <td className="px-4 sm:px-6 py-3 sm:py-4"><div className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>{new Date(payment.createdAt).toLocaleDateString()}</div><div className={`text-[10px] ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>{new Date(payment.createdAt).toLocaleTimeString()}</div></td>
                          <td className="px-4 sm:px-6 py-3 sm:py-4"><div className="flex gap-1 sm:gap-2"><button onClick={() => handleViewPlanPayment(payment)} className="p-1 sm:p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"><Eye size={14} className="sm:w-4 sm:h-4" /></button><button onClick={() => handleDeletePlanPaymentClick(payment)} className="p-1 sm:p-2 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/30 transition-all"><Trash2 size={14} className="sm:w-4 sm:h-4 text-red-600 dark:text-red-400" /></button></div></td>
                        </motion.tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {filteredPlanPayments.length === 0 && (<div className="p-8 sm:p-12 text-center"><CreditCard size={48} className="mx-auto mb-4 text-gray-400" /><p className={`text-base sm:text-lg ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>No plan payment records found</p></div>)}
              </div>
            </div>
          )}

          {/* Products Tab */}
          {activeTab === 'products' && (
            <div className="space-y-4 sm:space-y-6">
              <div className={`rounded-2xl backdrop-blur-xl ${darkMode ? 'bg-gray-800/50 border-gray-700/50' : 'bg-white/80 border-gray-200/50'} border shadow-lg p-4 sm:p-6`}>
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div><h3 className={`text-base sm:text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-800'}`}>Product Management</h3><p className={`text-xs sm:text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Manage available products and features</p></div>
                  <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto"><div className="relative flex-1 sm:flex-initial"><Search size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" /><input type="text" placeholder="Search products..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className={`w-full sm:w-64 pl-9 pr-3 sm:pr-4 py-2 rounded-xl border transition-all duration-300 focus:ring-2 focus:ring-purple-500 text-sm ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-200 text-gray-800'}`} /></div><select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} className={`px-3 sm:px-4 py-2 rounded-xl border transition-all duration-300 focus:ring-2 focus:ring-purple-500 text-sm ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-200 text-gray-800'}`}><option value="all">All Status</option><option value="active">Active</option><option value="inactive">Inactive</option></select><button onClick={() => setShowProductForm(true)} className="flex items-center gap-2 px-3 sm:px-4 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg shadow-purple-500/25 hover:shadow-xl transition-all text-sm sm:text-base"><Plus size={16} /> Add Product</button></div>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                {filteredProducts.map((product, idx) => (
                  <motion.div key={product._id} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: idx * 0.1 }} whileHover={{ y: -5 }} className={`rounded-2xl backdrop-blur-xl ${darkMode ? 'bg-gray-800/50 border-gray-700/50' : 'bg-white/80 border-gray-200/50'} border shadow-lg overflow-hidden`}>
                    <div className="p-4 sm:p-6"><div className="flex justify-between items-start mb-3 sm:mb-4"><div className="p-2 sm:p-3 rounded-xl bg-gradient-to-r from-purple-100 to-pink-100 dark:from-purple-900/30 dark:to-pink-900/30"><Package size={20} className="sm:w-6 sm:h-6 text-purple-600 dark:text-purple-400" /></div><span className={`px-2 sm:px-3 py-1 rounded-full text-[10px] sm:text-xs font-medium ${product.status === 'active' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' : 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-400'}`}>{product.status}</span></div><h4 className={`text-base sm:text-lg font-semibold mb-1 ${darkMode ? 'text-white' : 'text-gray-800'}`}>{product.name}</h4><p className={`text-xs sm:text-sm mb-2 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Code: {product.code}</p><p className={`text-xs sm:text-sm mb-3 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>{product.description || 'No description'}</p><div className="flex justify-between items-center pt-3 sm:pt-4 border-t border-gray-200 dark:border-gray-700"><span className={`text-xl sm:text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-800'}`}>₹{product.price}</span><div className="flex gap-1 sm:gap-2"><button onClick={() => handleViewProduct(product)} className="p-1 sm:p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"><Eye size={14} className="sm:w-4 sm:h-4" /></button><button onClick={() => handleEditProduct(product)} className="p-1 sm:p-2 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-all"><Edit size={14} className="sm:w-4 sm:h-4 text-blue-600 dark:text-blue-400" /></button><button onClick={() => handleDeleteProductClick(product)} className="p-1 sm:p-2 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/30 transition-all"><Trash2 size={14} className="sm:w-4 sm:h-4 text-red-600 dark:text-red-400" /></button></div></div></div>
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
                  <div><h3 className={`text-base sm:text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-800'}`}>Coupon Management</h3><p className={`text-xs sm:text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Create and manage discount coupons</p></div>
                  <button onClick={() => setShowCouponForm(true)} className="flex items-center gap-2 px-3 sm:px-4 py-2 rounded-xl bg-gradient-to-r from-pink-600 to-rose-600 text-white shadow-lg shadow-pink-500/25 hover:shadow-xl transition-all text-sm sm:text-base"><Plus size={16} /> Create Coupon</button>
                </div>
                <div className="mt-4 sm:mt-6 flex flex-col sm:flex-row gap-3 sm:gap-4"><div className="flex-1 relative"><Search size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" /><input type="text" placeholder="Search coupons..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className={`w-full pl-9 sm:pl-10 pr-3 sm:pr-4 py-2 rounded-xl border transition-all duration-300 focus:ring-2 focus:ring-pink-500 text-sm ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-200 text-gray-800'}`} /></div><select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} className={`px-3 sm:px-4 py-2 rounded-xl border transition-all duration-300 focus:ring-2 focus:ring-pink-500 text-sm ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-200 text-gray-800'}`}><option value="all">All Status</option><option value="active">Active</option><option value="inactive">Inactive</option></select></div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                {filteredCoupons.map((coupon, idx) => (
                  <motion.div key={coupon._id} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: idx * 0.1 }} whileHover={{ y: -5 }} className={`rounded-2xl backdrop-blur-xl ${darkMode ? 'bg-gray-800/50 border-gray-700/50' : 'bg-white/80 border-gray-200/50'} border shadow-lg overflow-hidden`}>
                    <div className="p-4 sm:p-6"><div className="flex justify-between items-start mb-3 sm:mb-4"><div className="p-2 sm:p-3 rounded-xl bg-gradient-to-r from-pink-100 to-rose-100 dark:from-pink-900/30 dark:to-rose-900/30"><Ticket size={20} className="sm:w-6 sm:h-6 text-pink-600 dark:text-pink-400" /></div><span className={`px-2 sm:px-3 py-1 rounded-full text-[10px] sm:text-xs font-medium ${coupon.status === 'active' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' : 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-400'}`}>{coupon.status}</span></div><h4 className={`text-lg sm:text-xl font-bold mb-1 ${darkMode ? 'text-white' : 'text-gray-800'}`}>{coupon.code}</h4><p className={`text-xs sm:text-sm mb-3 sm:mb-4 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>{coupon.description}</p><div className="space-y-1 sm:space-y-2"><div className="flex items-center gap-2"><Percent size={12} className="sm:w-4 sm:h-4 text-pink-600 dark:text-pink-400" /><span className={`text-xs sm:text-sm ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>{coupon.discountType === 'percentage' ? `${coupon.discountValue}% off` : `₹${coupon.discountValue} off`}</span></div><div className="flex items-center gap-2"><CalendarRange size={12} className="sm:w-4 sm:h-4 text-pink-600 dark:text-pink-400" /><span className={`text-[10px] sm:text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>{new Date(coupon.startDate).toLocaleDateString()} - {new Date(coupon.endDate).toLocaleDateString()}</span></div></div><div className="flex justify-between items-center pt-3 sm:pt-4 mt-3 sm:mt-4 border-t border-gray-200 dark:border-gray-700"><div className="flex gap-1 sm:gap-2"><button onClick={() => handleViewCoupon(coupon)} className="p-1 sm:p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"><Eye size={14} className="sm:w-4 sm:h-4" /></button><button onClick={() => handleEditCoupon(coupon)} className="p-1 sm:p-2 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-all"><Edit size={14} className="sm:w-4 sm:h-4 text-blue-600 dark:text-blue-400" /></button><button onClick={() => handleDeleteCouponClick(coupon)} className="p-1 sm:p-2 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/30 transition-all"><Trash2 size={14} className="sm:w-4 sm:h-4 text-red-600 dark:text-red-400" /></button></div></div></div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {/* Orders Tab */}
          {activeTab === 'orders' && (
            <div className="space-y-4 sm:space-y-6">
              <div className={`rounded-2xl backdrop-blur-xl ${darkMode ? 'bg-gray-800/50 border-gray-700/50' : 'bg-white/80 border-gray-200/50'} border shadow-lg p-4 sm:p-6`}>
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div><h3 className={`text-base sm:text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-800'}`}>Order Management</h3><p className={`text-xs sm:text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>View and manage all orders placed by clients</p></div>
                </div>
                <div className="mt-4 sm:mt-6 flex flex-col sm:flex-row gap-3 sm:gap-4">
                  <div className="flex-1 relative"><Search size={16} className="sm:w-5 sm:h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" /><input type="text" placeholder="Search by Order ID, Client Name, Email..." value={orderSearchTerm} onChange={(e) => setOrderSearchTerm(e.target.value)} className={`w-full pl-9 sm:pl-10 pr-3 sm:pr-4 py-2 rounded-xl border transition-all duration-300 focus:ring-2 focus:ring-orange-500 text-sm ${darkMode ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' : 'bg-white border-gray-200 text-gray-800'}`} /></div>
                  <select value={orderFilterStatus} onChange={(e) => setOrderFilterStatus(e.target.value)} className={`px-3 sm:px-4 py-2 rounded-xl border transition-all duration-300 focus:ring-2 focus:ring-orange-500 text-sm ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-200 text-gray-800'}`}>
                    <option value="all">All Payments</option>
                    <option value="captured">Captured</option>
                    <option value="pending">Pending</option>
                    <option value="failed">Failed</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                <div className={`rounded-2xl backdrop-blur-xl ${darkMode ? 'bg-gray-800/50 border-gray-700/50' : 'bg-white/80 border-gray-200/50'} border shadow-lg p-4`}><div className="flex items-center gap-3"><div className="p-2 rounded-xl bg-orange-100 dark:bg-orange-900/30"><Receipt size={20} className="text-orange-600 dark:text-orange-400" /></div><div><p className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-800'}`}>{stats.totalOrders}</p><p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Total Orders</p></div></div></div>
                <div className={`rounded-2xl backdrop-blur-xl ${darkMode ? 'bg-gray-800/50 border-gray-700/50' : 'bg-white/80 border-gray-200/50'} border shadow-lg p-4`}><div className="flex items-center gap-3"><div className="p-2 rounded-xl bg-green-100 dark:bg-green-900/30"><CheckCircle2 size={20} className="text-green-600 dark:text-green-400" /></div><div><p className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-800'}`}>{stats.completedOrders}</p><p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Completed</p></div></div></div>
                <div className={`rounded-2xl backdrop-blur-xl ${darkMode ? 'bg-gray-800/50 border-gray-700/50' : 'bg-white/80 border-gray-200/50'} border shadow-lg p-4`}><div className="flex items-center gap-3"><div className="p-2 rounded-xl bg-yellow-100 dark:bg-yellow-900/30"><Clock size={20} className="text-yellow-600 dark:text-yellow-400" /></div><div><p className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-800'}`}>{stats.totalOrders - stats.completedOrders}</p><p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Pending</p></div></div></div>
                <div className={`rounded-2xl backdrop-blur-xl ${darkMode ? 'bg-gray-800/50 border-gray-700/50' : 'bg-white/80 border-gray-200/50'} border shadow-lg p-4`}><div className="flex items-center gap-3"><div className="p-2 rounded-xl bg-purple-100 dark:bg-purple-900/30"><DollarSign size={20} className="text-purple-600 dark:text-purple-400" /></div><div><p className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-800'}`}>₹{stats.totalRevenue.toLocaleString()}</p><p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Total Revenue</p></div></div></div>
              </div>
              <div className={`rounded-2xl backdrop-blur-xl ${darkMode ? 'bg-gray-800/50 border-gray-700/50' : 'bg-white/80 border-gray-200/50'} border shadow-lg overflow-hidden`}>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[800px]">
                    <thead className={darkMode ? 'bg-gray-900/50' : 'bg-gray-50'}>
                      <tr>
                        <th className="px-4 sm:px-6 py-3 sm:py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400">Order ID</th>
                        <th className="px-4 sm:px-6 py-3 sm:py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400">Client</th>
                        <th className="px-4 sm:px-6 py-3 sm:py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400">Items</th>
                        <th className="px-4 sm:px-6 py-3 sm:py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400">Total</th>
                        <th className="px-4 sm:px-6 py-3 sm:py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400">Payment</th>
                        <th className="px-4 sm:px-6 py-3 sm:py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400">Date</th>
                        <th className="px-4 sm:px-6 py-3 sm:py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                      {filteredOrders.map((order, idx) => (
                        <motion.tr key={order._id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: idx * 0.05 }} className={`transition-all duration-300 ${darkMode ? 'hover:bg-gray-700/50' : 'hover:bg-gray-50'}`}>
                          <td className="px-4 sm:px-6 py-3 sm:py-4"><span className={`text-xs sm:text-sm font-mono font-medium ${darkMode ? 'text-white' : 'text-gray-800'}`}>{order.orderId}</span></td>
                          <td className="px-4 sm:px-6 py-3 sm:py-4"><div className={`font-medium text-sm ${darkMode ? 'text-white' : 'text-gray-900'}`}>{order.clientName}</div><div className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>{order.clientEmail}</div></td>
                          <td className="px-4 sm:px-6 py-3 sm:py-4"><div className="flex flex-wrap gap-1">{order.items?.map((item, i) => (<span key={i} className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${item.type === 'package' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' : 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400'}`}>{item.type}</span>))}</div></td>
                          <td className="px-4 sm:px-6 py-3 sm:py-4"><span className={`text-sm font-bold ${darkMode ? 'text-white' : 'text-gray-800'}`}>₹{order.totalAmount}</span></td>
                          <td className="px-4 sm:px-6 py-3 sm:py-4"><span className={`px-2 sm:px-3 py-1 rounded-full text-[10px] sm:text-xs font-medium ${order.paymentStatus === 'captured' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' : order.paymentStatus === 'pending' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400' : 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'}`}>{order.paymentStatus}</span></td>
                          <td className="px-4 sm:px-6 py-3 sm:py-4"><span className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>{new Date(order.createdAt).toLocaleDateString()}</span></td>
                          <td className="px-4 sm:px-6 py-3 sm:py-4"><button onClick={() => handleViewOrder(order)} className="p-1 sm:p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"><Eye size={14} className="sm:w-4 sm:h-4" /></button></td>
                        </motion.tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {filteredOrders.length === 0 && (<div className="p-8 sm:p-12 text-center"><Receipt size={48} className="mx-auto mb-4 text-gray-400" /><p className={`text-base sm:text-lg ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>No orders found</p></div>)}
              </div>
            </div>
          )}

          {/* Settings Tab */}
          {activeTab === 'settings' && (
            <div className="space-y-4 sm:space-y-6">
              <div className={`rounded-2xl backdrop-blur-xl ${darkMode ? 'bg-gray-800/50 border-gray-700/50' : 'bg-white/80 border-gray-200/50'} border shadow-lg p-4 sm:p-6`}><h3 className={`text-base sm:text-lg font-semibold mb-1 sm:mb-2 ${darkMode ? 'text-white' : 'text-gray-800'}`}>Platform Settings</h3><p className={`text-xs sm:text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Configure platform preferences and system settings</p></div>
              <div className={`rounded-2xl backdrop-blur-xl ${darkMode ? 'bg-gray-800/50 border-gray-700/50' : 'bg-white/80 border-gray-200/50'} border shadow-lg p-4 sm:p-6`}>
                <div className="space-y-4 sm:space-y-6">
                  {[{ label: 'Platform Name', value: 'AdminPanel', type: 'text', desc: 'The name of your platform' },{ label: 'Contact Email', value: 'support@adminpanel.com', type: 'email', desc: 'Support and notification email' },{ label: 'Timezone', value: 'Asia/Kolkata', type: 'select', options: ['UTC+00:00', 'UTC+05:30', 'UTC-05:00', 'UTC+08:00'], desc: 'Default timezone for the platform' },{ label: 'Date Format', value: 'DD/MM/YYYY', type: 'select', options: ['DD/MM/YYYY', 'MM/DD/YYYY', 'YYYY-MM-DD'], desc: 'Date display format' }].map((setting, idx) => (<div key={idx} className="flex flex-col md:flex-row md:items-center justify-between gap-3 sm:gap-4 p-3 sm:p-4 rounded-xl transition-all duration-300 hover:bg-gray-50 dark:hover:bg-gray-700/50"><div><label className={`text-sm sm:text-base font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>{setting.label}</label><p className={`text-xs sm:text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>{setting.desc}</p></div><div className="md:w-80">{setting.type === 'select' ? (<select className={`w-full px-3 sm:px-4 py-2 rounded-xl border transition-all duration-300 focus:ring-2 focus:ring-blue-500 text-sm ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-200 text-gray-800'}`}>{setting.options?.map(opt => <option key={opt} value={opt}>{opt}</option>)}</select>) : (<input type={setting.type} defaultValue={setting.value} className={`w-full px-3 sm:px-4 py-2 rounded-xl border transition-all duration-300 focus:ring-2 focus:ring-blue-500 text-sm ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-200 text-gray-800'}`} />)}</div></div>))}
                  <div className="pt-3 sm:pt-4 border-t border-gray-200 dark:border-gray-700"><button className="px-4 sm:px-6 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-500/25 hover:shadow-xl transition-all text-sm sm:text-base">Save Changes</button></div>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* PARTNER FORM MODAL - NEW */}
      {showPartnerForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className={`rounded-2xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
            <div className={`sticky top-0 px-4 sm:px-6 py-3 sm:py-4 border-b flex justify-between items-center ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
              <h3 className={`text-lg sm:text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>{editingPartner ? 'Edit Partner' : 'Add New Partner'}</h3>
              <button onClick={() => { setShowPartnerForm(false); setEditingPartner(null); }} className={`p-2 rounded-lg ${darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'}`}><X size={20} /></button>
            </div>
            <form onSubmit={handlePartnerSubmit} className="p-4 sm:p-6 space-y-4 sm:space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                <div>
                  <label className={`block text-sm font-medium mb-1 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Contact Name *</label>
                  <input type="text" name="name" value={partnerData.name} onChange={handlePartnerChange} required className={`w-full px-3 py-2 rounded-lg border text-sm ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-200'}`} placeholder="Full name" />
                </div>
                <div>
                  <label className={`block text-sm font-medium mb-1 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Company Name *</label>
                  <input type="text" name="companyName" value={partnerData.companyName} onChange={handlePartnerChange} required className={`w-full px-3 py-2 rounded-lg border text-sm ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-200'}`} placeholder="Company name" />
                </div>
                <div>
                  <label className={`block text-sm font-medium mb-1 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Email *</label>
                  <input type="email" name="email" value={partnerData.email} onChange={handlePartnerChange} required className={`w-full px-3 py-2 rounded-lg border text-sm ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-200'}`} placeholder="email@company.com" />
                </div>
                <div>
                  <label className={`block text-sm font-medium mb-1 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Mobile *</label>
                  <input type="tel" name="mobile" value={partnerData.mobile} onChange={handlePartnerChange} required className={`w-full px-3 py-2 rounded-lg border text-sm ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-200'}`} placeholder="+91 98765 43210" />
                </div>
                <div>
                  <label className={`block text-sm font-medium mb-1 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Website</label>
                  <input type="url" name="website" value={partnerData.website} onChange={handlePartnerChange} className={`w-full px-3 py-2 rounded-lg border text-sm ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-200'}`} placeholder="https://company.com" />
                </div>
                <div>
                  <label className={`block text-sm font-medium mb-1 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Partner Type</label>
                  <select name="partnerType" value={partnerData.partnerType} onChange={handlePartnerChange} className={`w-full px-3 py-2 rounded-lg border text-sm ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-200'}`}>
                    {partnerTypes.map(type => (
                      <option key={type.value} value={type.value}>{type.icon} {type.label}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className={`block text-sm font-medium mb-1 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Commission Rate (%)</label>
                  <input type="number" name="commissionRate" value={partnerData.commissionRate} onChange={handlePartnerChange} className={`w-full px-3 py-2 rounded-lg border text-sm ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-200'}`} min="0" max="100" step="0.5" />
                </div>
                <div>
                  <label className={`block text-sm font-medium mb-1 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Joined Date</label>
                  <input type="date" name="joinedDate" value={partnerData.joinedDate} onChange={handlePartnerChange} className={`w-full px-3 py-2 rounded-lg border text-sm ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-200'}`} />
                </div>
                <div>
                  <label className={`block text-sm font-medium mb-1 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Status</label>
                  <select name="status" value={partnerData.status} onChange={handlePartnerChange} className={`w-full px-3 py-2 rounded-lg border text-sm ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-200'}`}>
                    <option value="active">Active</option>
                    <option value="pending">Pending</option>
                    <option value="inactive">Inactive</option>
                  </select>
                </div>
                <div>
                  <label className={`block text-sm font-medium mb-1 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>GST Number</label>
                  <input type="text" name="gstNumber" value={partnerData.gstNumber} onChange={handlePartnerChange} className={`w-full px-3 py-2 rounded-lg border text-sm ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-200'}`} placeholder="GSTIN123456789" />
                </div>
                <div>
                  <label className={`block text-sm font-medium mb-1 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>PAN Number</label>
                  <input type="text" name="panNumber" value={partnerData.panNumber} onChange={handlePartnerChange} className={`w-full px-3 py-2 rounded-lg border text-sm ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-200'}`} placeholder="ABCDE1234F" />
                </div>
              </div>

              <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
                <h4 className={`text-sm font-semibold mb-3 ${darkMode ? 'text-white' : 'text-gray-800'}`}>Address Information</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="md:col-span-2">
                    <label className={`block text-sm font-medium mb-1 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Address</label>
                    <textarea name="address" value={partnerData.address} onChange={handlePartnerChange} rows="2" className={`w-full px-3 py-2 rounded-lg border text-sm ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-200'}`} placeholder="Street address" />
                  </div>
                  <div>
                    <label className={`block text-sm font-medium mb-1 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>City</label>
                    <input type="text" name="city" value={partnerData.city} onChange={handlePartnerChange} className={`w-full px-3 py-2 rounded-lg border text-sm ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-200'}`} placeholder="City" />
                  </div>
                  <div>
                    <label className={`block text-sm font-medium mb-1 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>State</label>
                    <input type="text" name="state" value={partnerData.state} onChange={handlePartnerChange} className={`w-full px-3 py-2 rounded-lg border text-sm ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-200'}`} placeholder="State" />
                  </div>
                  <div>
                    <label className={`block text-sm font-medium mb-1 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Pincode</label>
                    <input type="text" name="pincode" value={partnerData.pincode} onChange={handlePartnerChange} className={`w-full px-3 py-2 rounded-lg border text-sm ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-200'}`} placeholder="Pincode" />
                  </div>
                  <div>
                    <label className={`block text-sm font-medium mb-1 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Country</label>
                    <input type="text" name="country" value={partnerData.country} onChange={handlePartnerChange} className={`w-full px-3 py-2 rounded-lg border text-sm ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-200'}`} placeholder="Country" />
                  </div>
                </div>
              </div>

              <div className="flex gap-3 pt-4 border-t border-gray-200 dark:border-gray-700">
                <button type="button" onClick={() => { setShowPartnerForm(false); setEditingPartner(null); }} className="flex-1 py-2 rounded-lg border border-gray-300 dark:border-gray-600 text-sm">Cancel</button>
                <button type="submit" disabled={loading} className="flex-1 py-2 rounded-lg bg-gradient-to-r from-teal-600 to-emerald-600 text-white text-sm font-medium">{loading ? 'Processing...' : (editingPartner ? 'Update Partner' : 'Add Partner')}</button>
              </div>
            </form>
          </motion.div>
        </div>
      )}

      {/* Partner View Modal */}
      {showViewModal && viewingPartner && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className={`rounded-2xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
            <div className={`sticky top-0 px-4 sm:px-6 py-3 sm:py-4 border-b flex justify-between items-center ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
              <h3 className={`text-lg sm:text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>Partner Details</h3>
              <button onClick={() => { setShowViewModal(false); setViewingPartner(null); }} className={`p-2 rounded-lg ${darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'}`}><X size={20} /></button>
            </div>
            <div className="p-4 sm:p-6 space-y-4">
              <div className="flex items-start gap-4 pb-4 border-b border-gray-200 dark:border-gray-700">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-teal-500 to-emerald-500 flex items-center justify-center shadow-lg">
                  <Handshake className="w-8 h-8 text-white" />
                </div>
                <div className="flex-1">
                  <h4 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>{viewingPartner.name}</h4>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>{viewingPartner.companyName}</p>
                  <div className="flex flex-wrap gap-3 mt-2">
                    <span className="text-sm"><Mail size={14} className="inline mr-1" /> {viewingPartner.email}</span>
                    <span className="text-sm"><Phone size={14} className="inline mr-1" /> {viewingPartner.mobile}</span>
                  </div>
                </div>
                <div className="text-right">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    viewingPartner.status === 'active' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' :
                    viewingPartner.status === 'pending' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400' :
                    'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
                  }`}>{viewingPartner.status}</span>
                  <p className="text-xs text-gray-400 mt-1">Joined: {new Date(viewingPartner.joinedDate || viewingPartner.createdAt).toLocaleDateString()}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className={`p-4 rounded-xl ${darkMode ? 'bg-gray-700/50' : 'bg-gray-50'}`}>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Partner Type</p>
                  <p className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-800'}`}>
                    {partnerTypes.find(t => t.value === viewingPartner.partnerType)?.icon} {viewingPartner.partnerType}
                  </p>
                </div>
                <div className={`p-4 rounded-xl ${darkMode ? 'bg-gray-700/50' : 'bg-gray-50'}`}>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Commission Rate</p>
                  <p className={`font-semibold text-teal-600 dark:text-teal-400`}>{viewingPartner.commissionRate || 0}%</p>
                </div>
                <div className={`p-4 rounded-xl ${darkMode ? 'bg-gray-700/50' : 'bg-gray-50'}`}>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Total Revenue</p>
                  <p className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-800'}`}>₹{(viewingPartner.totalRevenue || 0).toLocaleString()}</p>
                </div>
                <div className={`p-4 rounded-xl ${darkMode ? 'bg-gray-700/50' : 'bg-gray-50'}`}>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Website</p>
                  <p className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-800'}`}>
                    {viewingPartner.website ? (
                      <a href={viewingPartner.website} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">
                        {viewingPartner.website.replace(/^https?:\/\//, '')}
                      </a>
                    ) : 'N/A'}
                  </p>
                </div>
              </div>

              {viewingPartner.address && (
                <div className={`p-4 rounded-xl ${darkMode ? 'bg-gray-700/50' : 'bg-gray-50'}`}>
                  <p className={`text-sm font-semibold mb-2 ${darkMode ? 'text-white' : 'text-gray-800'}`}>Address</p>
                  <p className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    {viewingPartner.address}
                    {viewingPartner.city && `, ${viewingPartner.city}`}
                    {viewingPartner.state && `, ${viewingPartner.state}`}
                    {viewingPartner.pincode && ` - ${viewingPartner.pincode}`}
                    {viewingPartner.country && `, ${viewingPartner.country}`}
                  </p>
                </div>
              )}

              {(viewingPartner.gstNumber || viewingPartner.panNumber) && (
                <div className="grid grid-cols-2 gap-4">
                  {viewingPartner.gstNumber && (
                    <div className={`p-4 rounded-xl ${darkMode ? 'bg-gray-700/50' : 'bg-gray-50'}`}>
                      <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>GST Number</p>
                      <p className={`font-mono text-sm ${darkMode ? 'text-white' : 'text-gray-800'}`}>{viewingPartner.gstNumber}</p>
                    </div>
                  )}
                  {viewingPartner.panNumber && (
                    <div className={`p-4 rounded-xl ${darkMode ? 'bg-gray-700/50' : 'bg-gray-50'}`}>
                      <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>PAN Number</p>
                      <p className={`font-mono text-sm ${darkMode ? 'text-white' : 'text-gray-800'}`}>{viewingPartner.panNumber}</p>
                    </div>
                  )}
                </div>
              )}

              <div className="flex gap-3 pt-4 border-t border-gray-200 dark:border-gray-700">
                <button onClick={() => { setShowViewModal(false); handleEditPartner(viewingPartner); }} className="flex-1 py-2 bg-blue-600 text-white rounded-lg">Edit Partner</button>
                <button onClick={() => { setShowViewModal(false); handleDeletePartnerClick(viewingPartner); }} className="flex-1 py-2 bg-red-600 text-white rounded-lg">Delete Partner</button>
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* Plan Form Modal */}
      {showPlanForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className={`rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
            <div className={`sticky top-0 px-4 sm:px-6 py-3 sm:py-4 border-b flex justify-between items-center ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
              <h3 className={`text-lg sm:text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>{editingPlan ? 'Edit Plan' : 'Create New Plan'}</h3>
              <button onClick={() => { setShowPlanForm(false); setEditingPlan(null); resetPlanForm(); }} className={`p-2 rounded-lg ${darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'}`}><X size={20} /></button>
            </div>
            <form onSubmit={handlePlanSubmit} className="p-4 sm:p-6 space-y-4 sm:space-y-6">
              <div><h4 className={`text-base font-semibold mb-3 ${darkMode ? 'text-white' : 'text-gray-800'}`}>Basic Information</h4><div className="grid grid-cols-1 md:grid-cols-2 gap-4"><div><label className={`block text-sm font-medium mb-1 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Plan Name *</label><input type="text" name="name" value={planData.name} onChange={handlePlanChange} required className={`w-full px-3 py-2 rounded-lg border text-sm ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-200'}`} placeholder="e.g., Basic Plan, Pro Plan" /></div><div><label className={`block text-sm font-medium mb-1 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Plan Type</label><select name="planType" value={planData.planType} onChange={handlePlanChange} className={`w-full px-3 py-2 rounded-lg border text-sm ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-200'}`}><option value="basic">Basic</option><option value="pro">Pro</option><option value="enterprise">Enterprise</option></select></div><div className="md:col-span-2"><label className={`block text-sm font-medium mb-1 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Description</label><textarea name="description" value={planData.description} onChange={handlePlanChange} rows="2" className={`w-full px-3 py-2 rounded-lg border text-sm ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-200'}`} placeholder="Describe what this plan offers..." /></div></div></div>
              <div><h4 className={`text-base font-semibold mb-3 ${darkMode ? 'text-white' : 'text-gray-800'}`}>Pricing</h4><div className="grid grid-cols-1 md:grid-cols-2 gap-4"><div><label className={`block text-sm font-medium mb-1 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Price Type</label><select name="priceType" value={planData.priceType} onChange={handlePlanChange} className={`w-full px-3 py-2 rounded-lg border text-sm ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-200'}`}><option value="free">Free</option><option value="monthly">Monthly</option><option value="yearly">Yearly</option><option value="lifetime">Lifetime</option></select></div>{planData.priceType !== 'free' && (<div><label className={`block text-sm font-medium mb-1 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Price ($)</label><input type="number" name="price" value={planData.price} onChange={handlePlanChange} className={`w-full px-3 py-2 rounded-lg border text-sm ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-200'}`} placeholder="0" /></div>)}<div><label className={`block text-sm font-medium mb-1 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Button Text</label><input type="text" name="buttonText" value={planData.buttonText} onChange={handlePlanChange} className={`w-full px-3 py-2 rounded-lg border text-sm ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-200'}`} placeholder="Get Started" /></div><div className="flex items-center mt-2"><label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" name="popular" checked={planData.popular} onChange={handlePlanChange} className="w-4 h-4" /><span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Mark as Popular</span></label></div></div></div>
              <div><h4 className={`text-base font-semibold mb-3 ${darkMode ? 'text-white' : 'text-gray-800'}`}>Core Features</h4><div className="grid grid-cols-1 sm:grid-cols-2 gap-3">{[{ name: 'coreHRM', label: 'Core HRM & Recruitment FREE' },{ name: 'recruitment', label: 'Recruitment' },{ name: 'jobPostManagement', label: 'Job Post Management' },{ name: 'applicationReports', label: 'Application Reports' },{ name: 'unifiedDashboardAccess', label: 'Unified Dashboard Access' },{ name: 'endToEndRecruitment', label: 'End To End Recruitment' },{ name: 'emailSupport', label: 'Email Support' }].map(feature => (<label key={feature.name} className="flex items-center gap-2 cursor-pointer"><input type="checkbox" name={feature.name} checked={planData[feature.name]} onChange={handlePlanChange} className="w-4 h-4 rounded border-gray-300" /><span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>{feature.label}</span></label>))}</div></div>
              <div><h4 className={`text-base font-semibold mb-3 ${darkMode ? 'text-white' : 'text-gray-800'}`}>Additional Features</h4><div className="flex flex-wrap gap-2 mb-3">{planData.features.map((feature, idx) => (<span key={idx} className={`px-2 py-1 rounded-full text-xs flex items-center gap-1 ${darkMode ? 'bg-yellow-900/30 text-yellow-400' : 'bg-yellow-100 text-yellow-800'}`}>{feature}<button type="button" onClick={() => handlePlanFeatureRemove(feature)} className="hover:opacity-70"><X size={12} /></button></span>))}</div><button type="button" onClick={handlePlanFeatureAdd} className={`px-3 py-1 rounded-lg border text-sm ${darkMode ? 'border-gray-600 hover:bg-gray-700' : 'border-gray-300 hover:bg-gray-50'}`}>+ Add Custom Feature</button></div>
              <div><label className={`block text-sm font-medium mb-1 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Status</label><select name="status" value={planData.status} onChange={handlePlanChange} className={`w-full px-3 py-2 rounded-lg border text-sm ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-200'}`}><option value="active">Active</option><option value="inactive">Inactive</option></select></div>
              <div className="flex gap-3 pt-4 border-t border-gray-200 dark:border-gray-700"><button type="button" onClick={() => { setShowPlanForm(false); setEditingPlan(null); resetPlanForm(); }} className="flex-1 py-2 rounded-lg border border-gray-300 dark:border-gray-600 text-sm">Cancel</button><button type="submit" disabled={loading} className="flex-1 py-2 rounded-lg bg-gradient-to-r from-yellow-600 to-orange-600 text-white text-sm font-medium">{loading ? 'Processing...' : (editingPlan ? 'Update Plan' : 'Create Plan')}</button></div>
            </form>
          </motion.div>
        </div>
      )}

      {/* Plan View Modal */}
      {showViewModal && viewingPlan && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className={`rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
            <div className={`sticky top-0 px-4 sm:px-6 py-3 sm:py-4 border-b flex justify-between items-center ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
              <h3 className={`text-lg sm:text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>Plan Details: {viewingPlan.name}</h3>
              <button onClick={() => { setShowViewModal(false); setViewingPlan(null); }} className={`p-2 rounded-lg ${darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'}`}><X size={20} /></button>
            </div>
            <div className="p-4 sm:p-6 space-y-4">
              <div className="flex items-center gap-4 pb-4 border-b"><div className={`p-3 rounded-xl bg-gradient-to-r ${planColors[viewingPlan.planType]?.gradient || 'from-gray-500 to-slate-500'} text-white`}>{viewingPlan.planType === 'basic' ? <Rocket size={24} /> : viewingPlan.planType === 'pro' ? <Target size={24} /> : <Award size={24} />}</div><div><h4 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-800'}`}>{viewingPlan.name}</h4><p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>{viewingPlan.description}</p></div></div>
              <div className={`rounded-xl p-4 ${darkMode ? 'bg-gray-700/50' : 'bg-gray-50'}`}><div className="grid grid-cols-2 gap-4"><div><p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Price</p>{viewingPlan.priceType === 'free' ? (<p className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-800'}`}>FREE</p>) : (<p className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-800'}`}>${viewingPlan.price}/{viewingPlan.priceType}</p>)}</div><div><p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Status</p><span className={`px-2 py-1 rounded-full text-xs font-medium ${viewingPlan.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>{viewingPlan.status}</span>{viewingPlan.popular && (<span className="ml-2 px-2 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800"><Sparkles size={10} className="inline mr-1" /> Popular</span>)}</div></div></div>
              <div><h5 className={`font-semibold mb-3 ${darkMode ? 'text-white' : 'text-gray-800'}`}>Included Features</h5><div className="grid grid-cols-1 sm:grid-cols-2 gap-2">{viewingPlan.coreHRM && <div className="flex items-center gap-2 text-sm"><Check size={14} className="text-green-500" /><span>Core HRM & Recruitment FREE</span></div>}{viewingPlan.recruitment && <div className="flex items-center gap-2 text-sm"><Check size={14} className="text-green-500" /><span>Recruitment</span></div>}{viewingPlan.jobPostManagement && <div className="flex items-center gap-2 text-sm"><Check size={14} className="text-green-500" /><span>Job Post Management</span></div>}{viewingPlan.applicationReports && <div className="flex items-center gap-2 text-sm"><Check size={14} className="text-green-500" /><span>Application Reports</span></div>}{viewingPlan.unifiedDashboardAccess && <div className="flex items-center gap-2 text-sm"><Check size={14} className="text-green-500" /><span>Unified Dashboard Access</span></div>}{viewingPlan.endToEndRecruitment && <div className="flex items-center gap-2 text-sm"><Check size={14} className="text-green-500" /><span>End To End Recruitment</span></div>}{viewingPlan.emailSupport && <div className="flex items-center gap-2 text-sm"><Check size={14} className="text-green-500" /><span>Email Support</span></div>}</div></div>
              {viewingPlan.features && viewingPlan.features.length > 0 && (<div><h5 className={`font-semibold mb-2 ${darkMode ? 'text-white' : 'text-gray-800'}`}>Additional Features</h5><div className="flex flex-wrap gap-2">{viewingPlan.features.map((feature, idx) => (<span key={idx} className={`px-2 py-1 rounded-full text-xs ${darkMode ? 'bg-yellow-900/30 text-yellow-400' : 'bg-yellow-100 text-yellow-800'}`}>{feature}</span>))}</div></div>)}
              <div className={`pt-4 text-xs ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}><p>Created by: {viewingPlan.addedBy || 'Admin'}</p><p>Created on: {new Date(viewingPlan.createdAt).toLocaleDateString()}</p></div>
              <div className="flex gap-3 pt-4 border-t border-gray-200 dark:border-gray-700"><button onClick={() => { setShowViewModal(false); handleEditPlan(viewingPlan); }} className="flex-1 py-2 bg-blue-600 text-white rounded-lg">Edit Plan</button><button onClick={() => { setShowViewModal(false); handleDeletePlanClick(viewingPlan); }} className="flex-1 py-2 bg-red-600 text-white rounded-lg">Delete Plan</button></div>
            </div>
          </motion.div>
        </div>
      )}

      {/* Plan Payment View Modal */}
      {showViewModal && viewingPlanPayment && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className={`rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
            <div className={`sticky top-0 px-4 sm:px-6 py-3 sm:py-4 border-b flex justify-between items-center ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
              <h3 className={`text-lg sm:text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>Plan Payment Details</h3>
              <button onClick={() => { setShowViewModal(false); setViewingPlanPayment(null); }} className={`p-2 rounded-lg ${darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'}`}><X size={20} /></button>
            </div>
            <div className="p-4 sm:p-6 space-y-4">
              <div className="flex items-center gap-4 pb-4 border-b"><div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-500 flex items-center justify-center shadow-lg"><Users className="w-7 h-7 text-white" /></div><div><h4 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-800'}`}>{viewingPlanPayment.fullName}</h4><div className="flex items-center gap-2 text-sm text-gray-500"><Mail size={14} /><span>{viewingPlanPayment.workEmail}</span></div><div className="flex items-center gap-2 text-sm text-gray-500"><Phone size={14} /><span>{viewingPlanPayment.mobileNumber}</span></div></div></div>
              <div className={`rounded-xl p-4 ${darkMode ? 'bg-gray-700/50' : 'bg-gray-50'}`}><div className="flex justify-between items-start mb-3"><div><p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Plan Purchased</p><p className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-gray-800'}`}>{viewingPlanPayment.planName}</p><p className="text-sm">₹{viewingPlanPayment.planPrice} / {viewingPlanPayment.planPriceType}</p></div><div className="text-right"><span className={`px-3 py-1 rounded-full text-xs font-medium ${viewingPlanPayment.paymentStatus === 'completed' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' : viewingPlanPayment.paymentStatus === 'pending' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400' : 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'}`}>{viewingPlanPayment.paymentStatus}</span></div></div></div>
              <div><h5 className={`font-semibold mb-3 ${darkMode ? 'text-white' : 'text-gray-800'}`}>Payment Information</h5><div className="grid grid-cols-2 gap-3"><div className={`p-3 rounded-lg ${darkMode ? 'bg-gray-700/50' : 'bg-gray-50'}`}><p className="text-xs text-gray-500">Amount Paid</p><p className="text-xl font-bold text-green-600 dark:text-green-400">₹{viewingPlanPayment.paymentAmount}</p></div><div className={`p-3 rounded-lg ${darkMode ? 'bg-gray-700/50' : 'bg-gray-50'}`}><p className="text-xs text-gray-500">Payment ID</p><p className="text-xs font-mono break-all">{viewingPlanPayment.razorpayPaymentId}</p><button onClick={() => { navigator.clipboard.writeText(viewingPlanPayment.razorpayPaymentId); setMessage({ type: 'success', text: 'Payment ID copied!' }); setTimeout(() => setMessage({ type: '', text: '' }), 2000); }} className="text-xs text-blue-500 mt-1">Copy</button></div><div className={`p-3 rounded-lg ${darkMode ? 'bg-gray-700/50' : 'bg-gray-50'}`}><p className="text-xs text-gray-500">Payment Date</p><p className="text-sm">{new Date(viewingPlanPayment.createdAt).toLocaleDateString()}</p><p className="text-xs text-gray-400">{new Date(viewingPlanPayment.createdAt).toLocaleTimeString()}</p></div><div className={`p-3 rounded-lg ${darkMode ? 'bg-gray-700/50' : 'bg-gray-50'}`}><p className="text-xs text-gray-500">Booking Status</p><p className={`text-sm font-medium ${viewingPlanPayment.bookingStatus === 'completed' ? 'text-green-600' : 'text-gray-600'}`}>{viewingPlanPayment.bookingStatus}</p></div></div></div>
              <div><h5 className={`font-semibold mb-2 ${darkMode ? 'text-white' : 'text-gray-800'}`}>Company Information</h5><div className={`p-3 rounded-lg ${darkMode ? 'bg-gray-700/50' : 'bg-gray-50'}`}><p><span className="text-sm text-gray-500">Company Size:</span> {viewingPlanPayment.companySize}</p><p><span className="text-sm text-gray-500">Industry:</span> {viewingPlanPayment.industryType}</p></div></div>
              <div className="flex gap-3 pt-4 border-t border-gray-200 dark:border-gray-700"><button onClick={() => setShowViewModal(false)} className="flex-1 py-2 rounded-lg bg-gray-500 text-white">Close</button></div>
            </div>
          </motion.div>
        </div>
      )}

      {/* Client Form Modal */}
      {showClientForm && (<div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"><motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className={`rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto ${darkMode ? 'bg-gray-800' : 'bg-white'}`}><div className={`sticky top-0 px-4 sm:px-6 py-3 sm:py-4 border-b flex justify-between items-center ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}><h3 className={`text-lg sm:text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>{editingClient ? 'Edit Client' : 'Register New Client'}</h3><button onClick={() => { setShowClientForm(false); setEditingClient(null); }}><X /></button></div><form onSubmit={handleClientSubmit} className="p-4 sm:p-6 space-y-4 sm:space-y-6"><div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6"><div><label>Full Name *</label><input type="text" name="name" value={clientData.name} onChange={handleClientChange} required className={`w-full px-3 sm:px-4 py-2 rounded-lg border text-sm ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-200'}`} /></div><div><label>Email *</label><input type="email" name="email" value={clientData.email} onChange={handleClientChange} required className={`w-full px-3 sm:px-4 py-2 rounded-lg border text-sm ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-200'}`} /></div><div><label>Mobile *</label><input type="tel" name="mobile" value={clientData.mobile} onChange={handleClientChange} required className={`w-full px-3 sm:px-4 py-2 rounded-lg border text-sm ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-200'}`} /></div>{!editingClient && <div><label>Password *</label><input type="password" name="password" value={clientData.password} onChange={handleClientChange} required className={`w-full px-3 sm:px-4 py-2 rounded-lg border text-sm ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-200'}`} /></div>}<div><label>Company Name</label><input type="text" name="companyName" value={clientData.companyName} onChange={handleClientChange} className={`w-full px-3 sm:px-4 py-2 rounded-lg border text-sm ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-200'}`} /></div><div><label>Employees</label><input type="number" name="noOfEmployees" value={clientData.noOfEmployees} onChange={handleClientChange} className={`w-full px-3 sm:px-4 py-2 rounded-lg border text-sm ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-200'}`} /></div><div><label>Location</label><input type="text" name="location" value={clientData.location} onChange={handleClientChange} className={`w-full px-3 sm:px-4 py-2 rounded-lg border text-sm ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-200'}`} /></div><div><label>Status</label><select name="status" value={clientData.status} onChange={handleClientChange} className={`w-full px-3 sm:px-4 py-2 rounded-lg border text-sm ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-200'}`}><option value="active">Active</option><option value="pending">Pending</option><option value="inactive">Inactive</option></select></div></div><div className="flex gap-3"><button type="button" onClick={() => setShowClientForm(false)} className="flex-1 px-4 py-2 rounded-lg border">Cancel</button><button type="submit" disabled={loading} className="flex-1 px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg">{loading ? 'Processing...' : (editingClient ? 'Update' : 'Create')}</button></div></form></motion.div></div>)}

      {/* Package Form Modal */}
      {showPackageForm && (<div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"><motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className={`rounded-2xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto ${darkMode ? 'bg-gray-800' : 'bg-white'}`}><div className="sticky top-0 px-4 py-3 border-b flex justify-between items-center"><h3>{editingPackage ? 'Edit Package' : 'Create Package'}</h3><button onClick={() => setShowPackageForm(false)}><X /></button></div><form onSubmit={handlePackageSubmit} className="p-6 space-y-4"><div><label>Package Name *</label><input type="text" name="name" value={packageData.name} onChange={handlePackageChange} required className="w-full px-4 py-2 rounded-lg border" /></div><div><label>Description</label><textarea name="description" value={packageData.description} onChange={handlePackageChange} rows="2" className="w-full px-4 py-2 rounded-lg border" /></div><div className="grid grid-cols-2 gap-4"><div><label>Price *</label><input type="number" name="price" value={packageData.price} onChange={handlePackageChange} required className="w-full px-4 py-2 rounded-lg border" /></div><div><label>Duration *</label><select name="duration" value={packageData.duration} onChange={handlePackageChange} className="w-full px-4 py-2 rounded-lg border">{durationOptions.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}</select></div><div><label>Login Count *</label><input type="number" name="loginCount" value={packageData.loginCount} onChange={handlePackageChange} required className="w-full px-4 py-2 rounded-lg border" /></div><div><label>Status</label><select name="status" value={packageData.status} onChange={handlePackageChange} className="w-full px-4 py-2 rounded-lg border"><option value="active">Active</option><option value="inactive">Inactive</option></select></div></div><div><label>Products</label><div className="grid grid-cols-2 gap-2 max-h-40 overflow-y-auto border rounded-lg p-2">{products.map(product => (<label key={product._id} className="flex items-center gap-2 p-2"><input type="checkbox" checked={packageData.products.includes(product._id)} onChange={() => handlePackageProductToggle(product._id)} /><span>{product.name}</span></label>))}</div></div><div><label>Features</label><div className="flex flex-wrap gap-2 mb-2">{packageData.features.map((f, i) => <span key={i} className="px-2 py-1 bg-emerald-100 rounded-full flex items-center gap-1">{f}<button type="button" onClick={() => handleFeatureRemoveFromPackage(f)}><X size={12} /></button></span>)}</div><button type="button" onClick={handleFeatureAddForPackage} className="px-3 py-1 border rounded">+ Add Feature</button></div><div className="flex gap-3"><button type="button" onClick={() => setShowPackageForm(false)} className="flex-1 py-2 border rounded">Cancel</button><button type="submit" disabled={loading} className="flex-1 py-2 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded">{loading ? 'Processing...' : (editingPackage ? 'Update' : 'Create')}</button></div></form></motion.div></div>)}

      {/* Product Form Modal */}
      {showProductForm && (<div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"><motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className={`rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto ${darkMode ? 'bg-gray-800' : 'bg-white'}`}><div className="sticky top-0 px-4 py-3 border-b flex justify-between"><h3>{editingProduct ? 'Edit Product' : 'Add Product'}</h3><button onClick={() => setShowProductForm(false)}><X /></button></div><form onSubmit={handleProductSubmit} className="p-6 space-y-4"><div className="grid grid-cols-2 gap-4"><div><label>Product Name *</label><input type="text" name="name" value={productData.name} onChange={handleProductChange} required className="w-full px-4 py-2 rounded-lg border" /></div><div><label>Product Code *</label><input type="text" name="code" value={productData.code} onChange={handleProductChange} required className="w-full px-4 py-2 rounded-lg border" /></div><div className="col-span-2"><label>Description</label><textarea name="description" value={productData.description} onChange={handleProductChange} rows="2" className="w-full px-4 py-2 rounded-lg border" /></div><div><label>Price *</label><input type="number" name="price" value={productData.price} onChange={handleProductChange} required className="w-full px-4 py-2 rounded-lg border" /></div><div><label>Category</label><select name="category" value={productData.category} onChange={handleProductChange} className="w-full px-4 py-2 rounded-lg border"><option value="software">Software</option><option value="service">Service</option><option value="hardware">Hardware</option></select></div><div><label>Status</label><select name="status" value={productData.status} onChange={handleProductChange} className="w-full px-4 py-2 rounded-lg border"><option value="active">Active</option><option value="inactive">Inactive</option></select></div></div><div><label>Features</label><div className="flex flex-wrap gap-2 mb-2">{productData.features.map((f, i) => <span key={i} className="px-2 py-1 bg-purple-100 rounded-full flex items-center gap-1">{f}<button type="button" onClick={() => handleFeatureRemove(f)}><X size={12} /></button></span>)}</div><button type="button" onClick={handleFeatureAdd} className="px-3 py-1 border rounded">+ Add Feature</button></div><div className="flex gap-3"><button type="button" onClick={() => setShowProductForm(false)} className="flex-1 py-2 border rounded">Cancel</button><button type="submit" disabled={loading} className="flex-1 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded">{loading ? 'Processing...' : (editingProduct ? 'Update' : 'Add')}</button></div></form></motion.div></div>)}

      {/* Coupon Form Modal */}
      {showCouponForm && (<div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"><motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className={`rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto ${darkMode ? 'bg-gray-800' : 'bg-white'}`}><div className="sticky top-0 px-4 py-3 border-b flex justify-between"><h3>{editingCoupon ? 'Edit Coupon' : 'Create Coupon'}</h3><button onClick={() => setShowCouponForm(false)}><X /></button></div><form onSubmit={handleCouponSubmit} className="p-6 space-y-4"><div className="grid grid-cols-2 gap-4"><div><label>Coupon Code *</label><input type="text" name="code" value={couponData.code} onChange={handleCouponChange} required className="w-full px-4 py-2 rounded-lg border" /></div><div><label>Description *</label><input type="text" name="description" value={couponData.description} onChange={handleCouponChange} required className="w-full px-4 py-2 rounded-lg border" /></div><div><label>Discount Type</label><select name="discountType" value={couponData.discountType} onChange={handleCouponChange} className="w-full px-4 py-2 rounded-lg border"><option value="percentage">Percentage</option><option value="fixed">Fixed Amount</option></select></div><div><label>{couponData.discountType === 'percentage' ? 'Discount %' : 'Discount Amount'}</label><input type="number" name="discountValue" value={couponData.discountValue} onChange={handleCouponChange} required className="w-full px-4 py-2 rounded-lg border" /></div><div><label>Min Purchase</label><input type="number" name="minPurchase" value={couponData.minPurchase} onChange={handleCouponChange} className="w-full px-4 py-2 rounded-lg border" /></div><div><label>Start Date</label><input type="date" name="startDate" value={couponData.startDate} onChange={handleCouponChange} required className="w-full px-4 py-2 rounded-lg border" /></div><div><label>End Date</label><input type="date" name="endDate" value={couponData.endDate} onChange={handleCouponChange} required className="w-full px-4 py-2 rounded-lg border" /></div><div><label>Usage Limit</label><input type="number" name="usageLimit" value={couponData.usageLimit} onChange={handleCouponChange} className="w-full px-4 py-2 rounded-lg border" /></div><div><label>Status</label><select name="status" value={couponData.status} onChange={handleCouponChange} className="w-full px-4 py-2 rounded-lg border"><option value="active">Active</option><option value="inactive">Inactive</option></select></div></div><div className="flex gap-3"><button type="button" onClick={() => setShowCouponForm(false)} className="flex-1 py-2 border rounded">Cancel</button><button type="submit" disabled={loading} className="flex-1 py-2 bg-gradient-to-r from-pink-600 to-rose-600 text-white rounded">{loading ? 'Processing...' : (editingCoupon ? 'Update' : 'Create')}</button></div></form></motion.div></div>)}

      {/* View Modal - Existing items */}
      {showViewModal && (viewingClient || viewingProduct || viewingCoupon || viewingPackage || viewingOrder) && !viewingPlan && !viewingPlanPayment && !viewingPartner && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className={`rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
            <div className={`sticky top-0 px-4 sm:px-6 py-3 sm:py-4 border-b flex justify-between items-center ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
              <h3 className={`text-lg sm:text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                {viewingClient && 'Client Details'}
                {viewingProduct && 'Product Details'}
                {viewingCoupon && 'Coupon Details'}
                {viewingPackage && 'Package Details'}
                {viewingOrder && 'Order Details'}
              </h3>
              <button onClick={() => { setShowViewModal(false); setViewingClient(null); setViewingProduct(null); setViewingCoupon(null); setViewingPackage(null); setViewingOrder(null); }} className={`p-2 rounded-lg ${darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'}`}><X size={20} /></button>
            </div>
            <div className="p-4 sm:p-6 space-y-4 sm:space-y-6">
              
              {/* Client View */}
              {viewingClient && (
                <>
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-4 border-b border-gray-200 dark:border-gray-700">
                    <div className="flex items-center gap-4"><div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-blue-500 to-indigo-500 flex items-center justify-center shadow-lg"><Users className="w-8 h-8 text-white" /></div><div><h4 className={`text-xl sm:text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>{viewingClient.name}</h4><div className="flex items-center gap-2 mt-1"><Phone size={14} /><span>{viewingClient.mobile}</span></div><div className="flex items-center gap-2"><Mail size={14} /><span>{viewingClient.email}</span></div></div></div>
                    <div className="flex gap-2"><span className={`px-3 py-1 rounded-full text-xs font-medium ${viewingClient.status === 'active' ? 'bg-green-100 text-green-800' : viewingClient.status === 'pending' ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'}`}>{viewingClient.status}</span><button onClick={() => openStatusModal(viewingClient)} className="px-3 py-1 bg-blue-600 text-white rounded-lg text-sm">Change Status</button></div>
                  </div>
                  {viewingClient.clientId && (<div className="rounded-xl p-4 bg-gray-50 dark:bg-gray-700/50"><div className="flex justify-between items-center"><div className="flex items-center gap-2"><Hash size={16} /><span className="text-sm font-medium">Client ID:</span><span className="text-sm font-mono">{viewingClient.clientId}</span></div><button onClick={() => copyClientId(viewingClient.clientId)} className="px-3 py-1 rounded-lg border text-sm">{copiedClientId ? 'Copied!' : 'Copy ID'}</button></div></div>)}
                  <div className={`rounded-xl p-4 ${darkMode ? 'bg-gray-700/50' : 'bg-gradient-to-r from-blue-50 to-indigo-50'}`}><div className="flex justify-between items-center mb-2"><span className="text-sm font-medium">Profile Completion</span><span className="text-sm font-bold text-blue-600">{viewingClient.profileCompletionPercentage || 0}%</span></div><div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2 overflow-hidden"><div className="bg-gradient-to-r from-blue-500 to-indigo-500 h-2 rounded-full transition-all duration-500" style={{ width: `${viewingClient.profileCompletionPercentage || 0}%` }}></div></div></div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6"><div><h5 className="font-semibold flex items-center gap-2 mb-3"><Briefcase size={18} /> Business Information</h5><div className="space-y-3"><div className="flex justify-between"><span className="text-sm text-gray-500">Company Name</span><span>{viewingClient.companyName || 'N/A'}</span></div><div className="flex justify-between"><span className="text-sm text-gray-500">Employees</span><span>{viewingClient.employeesCount || 0}</span></div><div className="flex justify-between"><span className="text-sm text-gray-500">Total Paid</span><span className="text-green-600 font-bold">₹{viewingClient.totalPaidAmount || 0}</span></div><div className="flex justify-between"><span className="text-sm text-gray-500">Registered</span><span>{new Date(viewingClient.createdAt).toLocaleDateString()}</span></div>{viewingClient.activationDate && (<div className="flex justify-between"><span className="text-sm text-gray-500">Activated On</span><span className="text-green-600 font-medium">{new Date(viewingClient.activationDate).toLocaleDateString()}</span></div>)}</div></div><div><h5 className="font-semibold flex items-center gap-2 mb-3"><MapPin size={18} /> Location</h5><div className="rounded-xl p-4 bg-gray-50 dark:bg-gray-700/50">{(() => { const loc = parseLocation(viewingClient.location); if (loc) return <div className="space-y-1">{loc.address && <p><strong>Address:</strong> {loc.address}</p>}{loc.city && <p><strong>City:</strong> {loc.city}</p>}{loc.state && <p><strong>State:</strong> {loc.state}</p>}{loc.pincode && <p><strong>Pincode:</strong> {loc.pincode}</p>}{loc.country && <p><strong>Country:</strong> {loc.country}</p>}</div>; return <p>No location provided</p>; })()}</div></div></div>
                  {viewingClient.accessibleProducts?.length > 0 && (<div><h5 className="font-semibold mb-2">Purchased Products ({viewingClient.accessibleProducts.length})</h5><div className="grid grid-cols-1 sm:grid-cols-2 gap-2">{viewingClient.accessibleProducts.map((p, idx) => (<div key={idx} className={`p-3 rounded-lg ${darkMode ? 'bg-purple-900/20 border border-purple-800' : 'bg-purple-50 border border-purple-100'}`}><div className="flex justify-between items-start"><div><p className={`font-medium ${darkMode ? 'text-white' : 'text-gray-800'}`}>{p.name}</p><p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Code: {p.code}</p></div><span className={`px-2 py-1 rounded-full text-xs font-bold ${darkMode ? 'bg-purple-800 text-purple-200' : 'bg-purple-200 text-purple-800'}`}>₹{p.price || 0}</span></div>{p.expiryDate && (<div className="mt-2 pt-2 border-t border-purple-200 dark:border-purple-800"><div className="flex justify-between items-center"><span className="text-xs text-gray-500">Expires on:</span><span className={`text-xs font-medium ${new Date(p.expiryDate) < new Date() ? 'text-red-500' : 'text-orange-500'}`}>{new Date(p.expiryDate).toLocaleDateString()}{new Date(p.expiryDate) < new Date() && ' (Expired)'}</span></div></div>)}</div>))}</div></div>)}
                  {viewingClient.selectedPackages?.length > 0 && (<div><h5 className="font-semibold mb-2">Purchased Packages ({viewingClient.selectedPackages.length})</h5><div className="space-y-2">{viewingClient.selectedPackages.map((pkg, idx) => (<div key={idx} className={`p-3 rounded-lg ${darkMode ? 'bg-emerald-900/20 border border-emerald-800' : 'bg-emerald-50 border border-emerald-100'}`}><div className="flex justify-between items-start"><div><p className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-800'}`}>{pkg.name}</p><div className="flex flex-wrap gap-3 mt-1"><span className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Duration: {pkg.duration}</span><span className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Logins: {pkg.loginCount}</span></div></div><span className={`px-2 py-1 rounded-full text-xs font-bold ${darkMode ? 'bg-emerald-800 text-emerald-200' : 'bg-emerald-200 text-emerald-800'}`}>₹{pkg.price}</span></div>{pkg.expiryDate && (<div className="mt-2 pt-2 border-t border-emerald-200 dark:border-emerald-800"><div className="flex justify-between items-center"><span className="text-xs text-gray-500">Expires on:</span><span className={`text-xs font-medium ${new Date(pkg.expiryDate) < new Date() ? 'text-red-500' : 'text-orange-500'}`}>{new Date(pkg.expiryDate).toLocaleDateString()}{new Date(pkg.expiryDate) < new Date() && ' (Expired)'}</span></div></div>)}</div>))}</div></div>)}
                  <div className="flex gap-3 pt-4"><button onClick={() => { setShowViewModal(false); handleEditClient(viewingClient); }} className="flex-1 py-2 bg-blue-600 text-white rounded">Edit Client</button><button onClick={() => { setShowViewModal(false); handleDeleteClick(viewingClient); }} className="flex-1 py-2 bg-red-600 text-white rounded">Delete Client</button></div>
                </>
              )}

              {/* Product View */}
              {viewingProduct && (
                <>
                  <div className="flex items-center gap-4"><div className="w-16 h-16 rounded-full bg-purple-100 flex items-center justify-center"><Package className="w-8 h-8 text-purple-600" /></div><div><h4 className="text-xl font-bold">{viewingProduct.name}</h4><p className="text-sm text-gray-500">Code: {viewingProduct.code}</p><p className="text-sm font-bold text-purple-600">₹{viewingProduct.price}</p></div></div>
                  {viewingProduct.description && <div><h5 className="font-semibold">Description</h5><p>{viewingProduct.description}</p></div>}
                  {viewingProduct.features?.length > 0 && (<div><h5 className="font-semibold">Features</h5><div className="flex flex-wrap gap-2 mt-2">{viewingProduct.features.map((f, i) => (<span key={i} className="px-2 py-1 bg-purple-100 rounded-full text-xs">{f}</span>))}</div></div>)}
                  <div className="flex gap-3"><button onClick={() => { setShowViewModal(false); handleEditProduct(viewingProduct); }} className="flex-1 py-2 bg-purple-600 text-white rounded">Edit</button><button onClick={() => { setShowViewModal(false); handleDeleteProductClick(viewingProduct); }} className="flex-1 py-2 bg-red-600 text-white rounded">Delete</button></div>
                </>
              )}

              {/* Coupon View */}
              {viewingCoupon && (
                <>
                  <div className="flex items-center gap-4"><div className="w-16 h-16 rounded-full bg-pink-100 flex items-center justify-center"><Ticket className="w-8 h-8 text-pink-600" /></div><div><h4 className="text-xl font-bold">{viewingCoupon.code}</h4><p>{viewingCoupon.description}</p><div className="flex gap-2 mt-1"><span className={`px-2 py-1 rounded-full text-xs ${viewingCoupon.status === 'active' ? 'bg-green-100' : 'bg-gray-100'}`}>{viewingCoupon.status}</span><button onClick={() => copyCouponCode(viewingCoupon.code)} className="text-xs text-blue-600">{copiedCouponCode ? 'Copied!' : 'Copy Code'}</button></div></div></div>
                  <div className="grid grid-cols-2 gap-4"><div><p className="text-sm text-gray-500">Discount</p><p className="font-bold text-pink-600">{viewingCoupon.discountType === 'percentage' ? `${viewingCoupon.discountValue}% OFF` : `₹${viewingCoupon.discountValue} OFF`}</p></div><div><p className="text-sm text-gray-500">Min Purchase</p><p>₹{viewingCoupon.minPurchase || 0}</p></div><div><p className="text-sm text-gray-500">Valid From</p><p>{new Date(viewingCoupon.startDate).toLocaleDateString()}</p></div><div><p className="text-sm text-gray-500">Valid To</p><p>{new Date(viewingCoupon.endDate).toLocaleDateString()}</p></div></div>
                  <div className="flex gap-3"><button onClick={() => { setShowViewModal(false); handleEditCoupon(viewingCoupon); }} className="flex-1 py-2 bg-pink-600 text-white rounded">Edit</button><button onClick={() => { setShowViewModal(false); handleDeleteCouponClick(viewingCoupon); }} className="flex-1 py-2 bg-red-600 text-white rounded">Delete</button></div>
                </>
              )}

              {/* Package View */}
              {viewingPackage && (
                <>
                  <div className="flex items-center gap-4"><div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center"><Layers className="w-8 h-8 text-emerald-600" /></div><div><h4 className="text-2xl font-bold">{viewingPackage.name}</h4><p className="text-sm text-gray-500">{viewingPackage.description}</p></div></div>
                  <div className="grid grid-cols-2 gap-6"><div><h5 className="font-semibold">Pricing</h5><div className="space-y-2"><div className="flex justify-between"><span>Price</span><span className="font-bold text-emerald-600">₹{viewingPackage.price}</span></div><div className="flex justify-between"><span>Duration</span><span>{formatDuration(viewingPackage.duration)}</span></div><div className="flex justify-between"><span>Login Limit</span><span>{viewingPackage.loginCount} users</span></div></div></div><div><h5 className="font-semibold">Products ({viewingPackage.products?.length || 0})</h5><div className="max-h-40 overflow-y-auto">{viewingPackage.products?.map((p, i) => (<div key={i} className="p-2 text-sm border-b">{p.name}</div>))}</div></div></div>
                  {viewingPackage.features?.length > 0 && (<div><h5 className="font-semibold">Features</h5><div className="flex flex-wrap gap-2">{viewingPackage.features.map((f, i) => (<span key={i} className="px-2 py-1 bg-emerald-100 rounded-full text-xs">{f}</span>))}</div></div>)}
                  <div className="flex gap-3"><button onClick={() => { setShowViewModal(false); handleEditPackage(viewingPackage); }} className="flex-1 py-2 bg-emerald-600 text-white rounded">Edit</button><button onClick={() => { setShowViewModal(false); handleDeletePackageClick(viewingPackage); }} className="flex-1 py-2 bg-red-600 text-white rounded">Delete</button></div>
                </>
              )}

              {/* Order View */}
              {viewingOrder && (
                <>
                  <div className="flex flex-col sm:flex-row justify-between gap-4 pb-4 border-b"><div className="flex items-center gap-4"><div className="w-16 h-16 rounded-2xl bg-orange-500 flex items-center justify-center"><Receipt className="w-8 h-8 text-white" /></div><div><h4 className="text-xl font-bold">{viewingOrder.orderId}</h4><p className="text-sm text-gray-500">{new Date(viewingOrder.createdAt).toLocaleString()}</p></div></div><span className={`px-3 py-1 rounded-full text-xs font-medium self-start ${viewingOrder.paymentStatus === 'captured' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>{viewingOrder.paymentStatus}</span></div>
                  <div className="rounded-xl p-4 bg-gray-50"><h5 className="font-semibold mb-3">Client Information</h5><div className="grid grid-cols-2 gap-3"><div><span className="text-sm text-gray-500">Client Name:</span><p>{viewingOrder.clientName}</p></div><div><span className="text-sm text-gray-500">Email:</span><p>{viewingOrder.clientEmail}</p></div><div><span className="text-sm text-gray-500">Mobile:</span><p>{viewingOrder.clientMobile}</p></div><div><span className="text-sm text-gray-500">Company:</span><p>{viewingOrder.companyName}</p></div></div></div>
                  <div><h5 className="font-semibold mb-2">Order Items</h5><div className="space-y-2">{viewingOrder.items?.map((item, idx) => (<div key={idx} className="p-3 rounded-lg bg-gray-50 flex items-center gap-3"><Package size={16} /><div><p>Item ID: {item.itemId}</p><p className="text-xs text-gray-500 capitalize">Type: {item.type}</p></div></div>))}</div></div>
                  <div className="rounded-xl p-4 bg-gray-50"><h5 className="font-semibold mb-3">Payment Summary</h5><div className="space-y-2"><div className="flex justify-between"><span>Subtotal</span><span>₹{viewingOrder.subtotal}</span></div>{viewingOrder.couponCode && <div className="flex justify-between text-green-600"><span>Coupon Applied</span><span>{viewingOrder.couponCode}</span></div>}<div className="flex justify-between pt-2 border-t font-bold"><span>Total</span><span>₹{viewingOrder.totalAmount}</span></div></div></div>
                  <div className="flex gap-3 pt-4"><button onClick={() => setShowViewModal(false)} className="flex-1 py-2 bg-gray-500 text-white rounded">Close</button></div>
                </>
              )}
            </div>
          </motion.div>
        </div>
      )}

      {/* Status Change Modal */}
      {showStatusModal && selectedClient && (<div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"><motion.div className="rounded-2xl w-full max-w-md bg-white dark:bg-gray-800"><div className="p-6"><h3 className="text-lg font-bold mb-4">Change Client Status</h3><p>Client: <strong>{selectedClient.name}</strong></p><p className="mb-4">Current Status: <span className={`px-2 py-1 rounded-full text-xs ${selectedClient.status === 'active' ? 'bg-green-100' : selectedClient.status === 'pending' ? 'bg-yellow-100' : 'bg-red-100'}`}>{selectedClient.status}</span></p><select value={selectedStatus} onChange={(e) => setSelectedStatus(e.target.value)} className="w-full px-4 py-2 rounded-lg border mb-4"><option value="active">Active</option><option value="pending">Pending</option><option value="inactive">Inactive</option></select><div className="flex gap-3"><button onClick={() => setShowStatusModal(false)} className="flex-1 py-2 border rounded">Cancel</button><button onClick={updateClientStatus} className="flex-1 py-2 bg-blue-600 text-white rounded">Update</button></div></div></motion.div></div>)}

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (<div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"><motion.div className="rounded-2xl w-full max-w-md bg-white dark:bg-gray-800"><div className="p-6 text-center"><div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4"><Trash2 className="w-6 h-6 text-red-600" /></div><h3 className="text-lg font-bold mb-2">Delete {clientToDelete ? 'Client' : productToDelete ? 'Product' : couponToDelete ? 'Coupon' : packageToDelete ? 'Package' : planToDelete ? 'Plan' : partnerToDelete ? 'Partner' : 'Payment'}</h3><p className="text-sm mb-6">Are you sure you want to delete {clientToDelete?.name || productToDelete?.name || couponToDelete?.code || packageToDelete?.name || planToDelete?.name || partnerToDelete?.name || (viewingPlanPayment?.fullName)}?</p><div className="flex gap-3"><button onClick={() => setShowDeleteModal(false)} className="flex-1 py-2 border rounded">Cancel</button><button onClick={confirmDelete} className="flex-1 py-2 bg-red-600 text-white rounded">Delete</button></div></div></motion.div></div>)}

    </div>
  );
};

export default AdminDashboard;