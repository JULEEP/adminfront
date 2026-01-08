import { motion } from 'framer-motion';
import {
  Activity,
  ArrowRight,
  Bell,
  Building,
  CheckCircle,
  ChevronRight,
  Clock,
  Download,
  FileText,
  HelpCircle,
  Home,
  LogOut,
  Mail,
  Menu,
  MessageSquare,
  Package,
  Settings,
  Shield,
  Tent,
  TrendingUp,
  Users
} from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ClientDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [notifications, setNotifications] = useState(3);
  const [usageStats, setUsageStats] = useState({
    attendance: { used: 85, total: 100 },
    coworking: { used: 45, total: 60 },
    camp: { used: 12, total: 50 }
  });

  // Mock data for demonstration
  const recentActivities = [
    { id: 1, action: 'Logged in', time: '10:30 AM', product: 'Attendance' },
    { id: 2, action: 'Uploaded report', time: 'Yesterday', product: 'Camp' },
    { id: 3, action: 'Booked meeting room', time: '2 days ago', product: 'Coworking' },
    { id: 4, action: 'Downloaded invoice', time: '3 days ago', product: 'Attendance' },
  ];

  const announcements = [
    { id: 1, title: 'System Maintenance', message: 'Scheduled maintenance on Dec 25th', date: 'Dec 20, 2023', priority: 'high' },
    { id: 2, title: 'New Feature Released', message: 'Check out the new reporting dashboard', date: 'Dec 18, 2023', priority: 'medium' },
    { id: 3, title: 'Holiday Schedule', message: 'Office closed Dec 24-26', date: 'Dec 15, 2023', priority: 'low' },
  ];

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const products = [
    { 
      id: 'attendance', 
      name: 'Attendance Management', 
      description: 'Track employee attendance, leaves, and work hours efficiently with advanced analytics.', 
      icon: Clock,
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'bg-gradient-to-br from-blue-50 to-cyan-50',
      stats: '85% usage this month',
      features: ['Time Tracking', 'Leave Management', 'Reports', 'Analytics'],
      path: '/attendance'
    },
    { 
      id: 'coworking', 
      name: 'Coworking Space', 
      description: 'Manage desk bookings, meeting rooms, and amenities with real-time availability.', 
      icon: Building,
      color: 'from-purple-500 to-pink-500',
      bgColor: 'bg-gradient-to-br from-purple-50 to-pink-50',
      stats: '45 desks occupied',
      features: ['Desk Booking', 'Meeting Rooms', 'Amenities', 'Visitor Management'],
      path: '/coworking'
    },
    { 
      id: 'camp', 
      name: 'Camp Management', 
      description: 'Organize camps, track registrations, and manage resources with integrated payment.', 
      icon: Tent,
      color: 'from-green-500 to-emerald-500',
      bgColor: 'bg-gradient-to-br from-green-50 to-emerald-50',
      stats: '12 camps active',
      features: ['Registration', 'Payments', 'Resources', 'Scheduling'],
      path: '/camp'
    },
  ];

  const accessibleProducts = products.filter(product => 
    user?.accessibleProducts?.includes(product.id)
  );

  // Usage progress calculation
  const calculateUsagePercentage = (productId) => {
    const stats = usageStats[productId];
    return stats ? (stats.used / stats.total) * 100 : 0;
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
      {/* Top Navigation */}
      <nav className="bg-white shadow-lg border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            {/* Left Side */}
            <div className="flex items-center gap-4">
              <button 
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="lg:hidden p-2 rounded-lg hover:bg-gray-100"
              >
                <Menu className="w-6 h-6 text-gray-700" />
              </button>
              
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-12 h-12 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                    <Package className="w-6 h-6 text-white" />
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 rounded-full border-2 border-white flex items-center justify-center">
                    <CheckCircle className="w-3 h-3 text-white" />
                  </div>
                </div>
                <div>
                  <h1 className="text-xl font-bold text-gray-900 tracking-tight">Client<span className="text-indigo-600">Portal</span></h1>
                  <p className="text-sm text-gray-500">Professional Business Suite</p>
                </div>
              </div>
            </div>

            {/* Center - Navigation Tabs */}
            <div className="hidden lg:flex items-center gap-1">
              {['dashboard', 'products', 'reports', 'settings'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-6 py-2 rounded-lg font-medium capitalize transition-all ${
                    activeTab === tab 
                      ? 'bg-indigo-600 text-white shadow-md' 
                      : 'text-gray-600 hover:text-indigo-600 hover:bg-gray-50'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Right Side - User Actions */}
            <div className="flex items-center gap-4">
              {/* Notification Bell */}
              <button className="relative p-2 rounded-lg hover:bg-gray-100">
                <Bell className="w-6 h-6 text-gray-700" />
                {notifications > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                    {notifications}
                  </span>
                )}
              </button>
              
              {/* Messages */}
              <button className="p-2 rounded-lg hover:bg-gray-100">
                <MessageSquare className="w-6 h-6 text-gray-700" />
              </button>
              
              {/* User Profile */}
              <div className="flex items-center gap-3">
                <div className="hidden md:block text-right">
                  <p className="font-semibold text-gray-900">{user?.name}</p>
                  <p className="text-sm text-gray-500">{user?.company || 'Premium Client'}</p>
                </div>
                <div className="relative group">
                  <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white font-semibold cursor-pointer">
                    {user?.name?.charAt(0) || 'C'}
                  </div>
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-xl border opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                    <div className="p-3 border-b">
                      <p className="font-semibold">{user?.name}</p>
                      <p className="text-sm text-gray-500">{user?.email}</p>
                    </div>
                    <button className="w-full text-left px-4 py-3 hover:bg-gray-50 flex items-center gap-2">
                      <Settings className="w-4 h-4" />
                      Settings
                    </button>
                    <button className="w-full text-left px-4 py-3 hover:bg-gray-50 flex items-center gap-2">
                      <HelpCircle className="w-4 h-4" />
                      Help & Support
                    </button>
                    <button 
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-3 hover:bg-gray-50 flex items-center gap-2 text-red-600 border-t"
                    >
                      <LogOut className="w-4 h-4" />
                      Sign Out
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Sidebar */}
      {sidebarOpen && (
        <div className="lg:hidden fixed inset-0 z-50">
          <div className="fixed inset-0 bg-black/50" onClick={() => setSidebarOpen(false)} />
          <div className="fixed left-0 top-0 bottom-0 w-64 bg-white shadow-xl">
            <div className="p-6 border-b">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-lg flex items-center justify-center">
                  <Package className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h2 className="font-bold text-gray-900">ClientPortal</h2>
                  <p className="text-xs text-gray-500">v2.0.0</p>
                </div>
              </div>
            </div>
            <div className="p-4 space-y-2">
              {['dashboard', 'products', 'reports', 'settings'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => {
                    setActiveTab(tab);
                    setSidebarOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg capitalize ${
                    activeTab === tab 
                      ? 'bg-indigo-50 text-indigo-700' 
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  {tab === 'dashboard' && <Home className="w-5 h-5" />}
                  {tab === 'products' && <Package className="w-5 h-5" />}
                  {tab === 'reports' && <FileText className="w-5 h-5" />}
                  {tab === 'settings' && <Settings className="w-5 h-5" />}
                  {tab}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
                Welcome back, <span className="text-indigo-600">{user?.name?.split(' ')[0]}</span>! 👋
              </h1>
              <p className="mt-2 text-lg text-gray-600">
                Here's what's happening with your products today.
              </p>
              <div className="flex items-center gap-4 mt-4">
                <div className="flex items-center gap-2 px-4 py-2 bg-green-50 text-green-700 rounded-lg">
                  <CheckCircle className="w-4 h-4" />
                  <span className="text-sm font-medium">Active Subscription</span>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-700 rounded-lg">
                  <Shield className="w-4 h-4" />
                  <span className="text-sm font-medium">Enterprise Plan</span>
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <button className="flex items-center gap-2 px-5 py-3 bg-white border border-gray-300 rounded-xl hover:bg-gray-50">
                <Download className="w-4 h-4" />
                Export Report
              </button>
              <button className="flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl hover:opacity-90 shadow-lg">
                <TrendingUp className="w-4 h-4" />
                Analytics
              </button>
            </div>
          </div>
        </motion.div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {[
            { label: 'Active Products', value: accessibleProducts.length, icon: Package, color: 'blue', change: '+2 this month' },
            { label: 'Total Users', value: '245', icon: Users, color: 'green', change: '+12 this week' },
            { label: 'Monthly Usage', value: '85%', icon: Activity, color: 'purple', change: '+5% from last month' },
            { label: 'Support Tickets', value: '3', icon: MessageSquare, color: 'orange', change: '2 resolved' },
          ].map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 hover:shadow-xl transition-shadow"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-xl bg-${stat.color}-50`}>
                  <stat.icon className={`w-6 h-6 text-${stat.color}-600`} />
                </div>
                <span className={`text-sm font-medium px-3 py-1 rounded-full bg-${stat.color}-50 text-${stat.color}-700`}>
                  {stat.change}
                </span>
              </div>
              <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
              <p className="text-gray-500 mt-2">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Products */}
          <div className="lg:col-span-2">
            <div className="mb-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Your Products</h2>
                <span className="text-sm text-gray-500">
                  {accessibleProducts.length} of {products.length} available
                </span>
              </div>
              
              {accessibleProducts.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {accessibleProducts.map((product, index) => {
                    const Icon = product.icon;
                    const usagePercent = calculateUsagePercentage(product.id);

                    return (
                      <motion.div 
                        key={product.id}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.1 }}
                        className="group bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-2xl transition-all duration-300"
                      >
                        <div className="p-6">
                          <div className="flex items-start justify-between mb-6">
                            <div className={`p-4 rounded-2xl ${product.bgColor}`}>
                              <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${product.color} flex items-center justify-center`}>
                                <Icon className="w-6 h-6 text-white" />
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                              <span className="text-sm text-green-600 font-medium">Active</span>
                            </div>
                          </div>
                          
                          <h3 className="text-xl font-bold text-gray-900 mb-2">{product.name}</h3>
                          <p className="text-gray-500 mb-4">{product.description}</p>
                          
                          {/* Usage Progress */}
                          <div className="mb-6">
                            <div className="flex justify-between text-sm mb-2">
                              <span className="text-gray-600">Usage this month</span>
                              <span className="font-semibold">{usagePercent.toFixed(0)}%</span>
                            </div>
                            <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                              <motion.div 
                                initial={{ width: 0 }}
                                animate={{ width: `${usagePercent}%` }}
                                transition={{ duration: 1 }}
                                className={`h-full rounded-full bg-gradient-to-r ${product.color}`}
                              />
                            </div>
                            <p className="text-xs text-gray-500 mt-2">{product.stats}</p>
                          </div>
                          
                          {/* Features */}
                          <div className="mb-6">
                            <p className="text-sm font-medium text-gray-700 mb-3">Features:</p>
                            <div className="flex flex-wrap gap-2">
                              {product.features.map((feature, idx) => (
                                <span key={idx} className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-lg">
                                  {feature}
                                </span>
                              ))}
                            </div>
                          </div>
                          
                          <button 
                            onClick={() => navigate(product.path)}
                            className="group w-full py-3.5 px-6 bg-gradient-to-r from-gray-900 to-gray-800 hover:from-indigo-700 hover:to-purple-700 text-white rounded-xl font-semibold flex items-center justify-between transition-all duration-300 shadow-lg hover:shadow-xl"
                          >
                            <span>Launch Dashboard</span>
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                          </button>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              ) : (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center py-16 bg-white rounded-2xl shadow-lg border border-gray-100"
                >
                  <div className="w-24 h-24 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Package className="w-12 h-12 text-gray-400" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">No Products Assigned</h3>
                  <p className="text-gray-500 max-w-md mx-auto mb-8">
                    You currently don't have access to any products. Please contact your administrator to unlock access to our powerful tools.
                  </p>
                  <button className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl hover:opacity-90">
                    <Mail className="w-4 h-4" />
                    Request Access
                  </button>
                </motion.div>
              )}
            </div>
            
            {/* Recent Activity */}
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-gray-900">Recent Activity</h3>
                <button className="text-indigo-600 hover:text-indigo-700 text-sm font-medium">
                  View All →
                </button>
              </div>
              <div className="space-y-4">
                {recentActivities.map((activity) => (
                  <div key={activity.id} className="flex items-center justify-between p-4 hover:bg-gray-50 rounded-xl transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-indigo-50 rounded-lg flex items-center justify-center">
                        <Activity className="w-5 h-5 text-indigo-600" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{activity.action}</p>
                        <p className="text-sm text-gray-500">{activity.product} • {activity.time}</p>
                      </div>
                    </div>
                    <ChevronRight className="w-5 h-5 text-gray-400" />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Sidebar */}
          <div className="space-y-8">
            {/* User Profile Card */}
            <div className="bg-gradient-to-br from-indigo-600 to-purple-700 rounded-2xl shadow-xl p-6 text-white">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm">
                  <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center text-indigo-600 font-bold text-xl">
                    {user?.name?.charAt(0) || 'C'}
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold">{user?.name}</h3>
                  <p className="text-indigo-200">{user?.email}</p>
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-indigo-200">Subscription</span>
                  <span className="font-semibold">{user?.subscription || 'Enterprise'}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-indigo-200">Status</span>
                  <span className="px-3 py-1 bg-green-500/20 text-green-300 rounded-full text-sm">Active</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-indigo-200">Member Since</span>
                  <span className="font-semibold">Jan 2023</span>
                </div>
              </div>
              
              <button className="w-full mt-6 py-3 bg-white text-indigo-600 font-semibold rounded-xl hover:bg-gray-100 transition-colors">
                Upgrade Plan
              </button>
            </div>

            {/* Announcements */}
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-gray-900">Announcements</h3>
                <span className="text-sm text-gray-500">3 new</span>
              </div>
              <div className="space-y-4">
                {announcements.map((announcement) => (
                  <div key={announcement.id} className={`p-4 rounded-xl border ${
                    announcement.priority === 'high' ? 'border-red-200 bg-red-50' :
                    announcement.priority === 'medium' ? 'border-yellow-200 bg-yellow-50' :
                    'border-blue-200 bg-blue-50'
                  }`}>
                    <div className="flex items-start gap-3">
                      <Bell className={`w-5 h-5 mt-0.5 ${
                        announcement.priority === 'high' ? 'text-red-600' :
                        announcement.priority === 'medium' ? 'text-yellow-600' :
                        'text-blue-600'
                      }`} />
                      <div>
                        <h4 className="font-semibold text-gray-900">{announcement.title}</h4>
                        <p className="text-sm text-gray-600 mt-1">{announcement.message}</p>
                        <p className="text-xs text-gray-500 mt-2">{announcement.date}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Quick Actions</h3>
              <div className="grid grid-cols-2 gap-3">
                <button className="p-4 bg-gray-50 hover:bg-gray-100 rounded-xl flex flex-col items-center justify-center gap-2 transition-colors">
                  <Download className="w-5 h-5 text-gray-700" />
                  <span className="text-sm font-medium">Export Data</span>
                </button>
                <button className="p-4 bg-gray-50 hover:bg-gray-100 rounded-xl flex flex-col items-center justify-center gap-2 transition-colors">
                  <FileText className="w-5 h-5 text-gray-700" />
                  <span className="text-sm font-medium">Reports</span>
                </button>
                <button className="p-4 bg-gray-50 hover:bg-gray-100 rounded-xl flex flex-col items-center justify-center gap-2 transition-colors">
                  <Settings className="w-5 h-5 text-gray-700" />
                  <span className="text-sm font-medium">Settings</span>
                </button>
                <button className="p-4 bg-gray-50 hover:bg-gray-100 rounded-xl flex flex-col items-center justify-center gap-2 transition-colors">
                  <HelpCircle className="w-5 h-5 text-gray-700" />
                  <span className="text-sm font-medium">Support</span>
                </button>
              </div>
            </div>

            {/* System Status */}
            <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl shadow-xl p-6 text-white">
              <h3 className="text-xl font-bold mb-6">System Status</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                    <span>All Systems</span>
                  </div>
                  <span className="font-semibold">Operational</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <span>API Response</span>
                  </div>
                  <span className="font-semibold">42ms</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <span>Uptime</span>
                  </div>
                  <span className="font-semibold">99.9%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-12 border-t border-gray-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-lg flex items-center justify-center">
                  <Package className="w-4 h-4 text-white" />
                </div>
                <span className="text-lg font-bold text-gray-900">ClientPortal</span>
              </div>
              <p className="text-gray-500 text-sm mt-2">Professional business management suite</p>
            </div>
            
            <div className="flex items-center gap-6 text-sm text-gray-500">
              <a href="#" className="hover:text-indigo-600">Privacy Policy</a>
              <a href="#" className="hover:text-indigo-600">Terms of Service</a>
              <a href="#" className="hover:text-indigo-600">Support</a>
              <a href="#" className="hover:text-indigo-600">Contact</a>
            </div>
            
            <div className="text-sm text-gray-500">
              © 2023 ClientPortal. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default ClientDashboard;