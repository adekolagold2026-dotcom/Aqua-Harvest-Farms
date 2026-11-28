import React, { useState, useEffect } from 'react';
import {
  LayoutDashboard,
  Package,
  Wrench,
  Inbox,
  ClipboardList,
  ShoppingBag,
  FileText,
  Settings as SettingsIcon,
  LogOut,
  Plus,
  Trash2,
  Edit2,
  Check,
  X,
  Download,
  Search,
  ExternalLink,
  AlertCircle,
  Eye,
  RefreshCw,
  TrendingUp,
  Save
} from 'lucide-react';
import { Product, Service, CustomerEnquiry, ServiceRequest, Order, WebsiteSettings, Testimonial, FAQ, DashboardStats } from '../types';
import { api, removeAdminToken } from '../services/api';

interface AdminDashboardProps {
  settings: WebsiteSettings;
  onRefreshSettings: () => void;
  onExitAdmin: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  settings,
  onRefreshSettings,
  onExitAdmin
}) => {
  // Auth state
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [passwordInput, setPasswordInput] = useState('');
  const [loginError, setLoginError] = useState<string | null>(null);
  const [loginLoading, setLoginLoading] = useState(false);

  // Active Tab
  const [activeTab, setActiveTab] = useState<
    'overview' | 'products' | 'services' | 'enquiries' | 'service-requests' | 'orders' | 'content' | 'settings'
  >('overview');

  // Data states
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [enquiries, setEnquiries] = useState<CustomerEnquiry[]>([]);
  const [serviceRequests, setServiceRequests] = useState<ServiceRequest[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [faqs, setFaqs] = useState<FAQ[]>([]);

  const [loadingData, setLoadingData] = useState(false);

  // Modals & Edits
  const [editingProduct, setEditingProduct] = useState<Partial<Product> | null>(null);
  const [editingService, setEditingService] = useState<Partial<Service> | null>(null);
  const [viewingEnquiry, setViewingEnquiry] = useState<CustomerEnquiry | null>(null);
  const [viewingServiceRequest, setViewingServiceRequest] = useState<ServiceRequest | null>(null);
  const [viewingOrder, setViewingOrder] = useState<Order | null>(null);

  // Editable settings copy
  const [editableSettings, setEditableSettings] = useState<WebsiteSettings>(settings);
  const [settingsSaveSuccess, setSettingsSaveSuccess] = useState(false);

  // Filters & Search
  const [enquiryStatusFilter, setEnquiryStatusFilter] = useState('all');
  const [enquirySearch, setEnquirySearch] = useState('');
  const [requestStatusFilter, setRequestStatusFilter] = useState('all');
  const [orderStatusFilter, setOrderStatusFilter] = useState('all');

  // Check initial session
  useEffect(() => {
    checkAuthSession();
  }, []);

  const checkAuthSession = async () => {
    const valid = await api.checkSession();
    if (valid) {
      setIsAuthenticated(true);
      fetchAllData();
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginLoading(true);
    setLoginError(null);
    try {
      await api.login(passwordInput);
      setIsAuthenticated(true);
      fetchAllData();
    } catch (err: any) {
      setLoginError(err.message || 'Invalid administrator password.');
    } finally {
      setLoginLoading(false);
    }
  };

  const handleLogout = () => {
    removeAdminToken();
    setIsAuthenticated(false);
    onExitAdmin();
  };

  const fetchAllData = async () => {
    setLoadingData(true);
    try {
      const [s, p, srv, enq, sReq, ord, test, faq] = await Promise.all([
        api.getStats().catch(() => null),
        api.getProducts(),
        api.getServices(),
        api.getEnquiries(),
        api.getServiceRequests(),
        api.getOrders(),
        api.getTestimonials(),
        api.getFaqs()
      ]);
      if (s) setStats(s);
      setProducts(p);
      setServices(srv);
      setEnquiries(enq);
      setServiceRequests(sReq);
      setOrders(ord);
      setTestimonials(test);
      setFaqs(faq);
    } catch (err) {
      console.error('Error fetching admin data:', err);
    } finally {
      setLoadingData(false);
    }
  };

  // Product actions
  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct) return;
    try {
      if (editingProduct.id) {
        await api.updateProduct(editingProduct.id, editingProduct);
      } else {
        await api.createProduct(editingProduct);
      }
      setEditingProduct(null);
      fetchAllData();
    } catch (err: any) {
      alert(err.message || 'Failed to save product');
    }
  };

  const handleDeleteProduct = async (id: string) => {
    if (!confirm('Are you sure you want to delete this product?')) return;
    try {
      await api.deleteProduct(id);
      fetchAllData();
    } catch (err: any) {
      alert(err.message || 'Failed to delete product');
    }
  };

  // Enquiry updates
  const handleUpdateEnquiry = async (id: string, updates: Partial<CustomerEnquiry>) => {
    try {
      await api.updateEnquiry(id, updates);
      if (viewingEnquiry && viewingEnquiry.id === id) {
        setViewingEnquiry({ ...viewingEnquiry, ...updates });
      }
      fetchAllData();
    } catch (err: any) {
      alert(err.message || 'Failed to update enquiry');
    }
  };

  // Service Request updates
  const handleUpdateServiceRequest = async (id: string, updates: Partial<ServiceRequest>) => {
    try {
      await api.updateServiceRequest(id, updates);
      if (viewingServiceRequest && viewingServiceRequest.id === id) {
        setViewingServiceRequest({ ...viewingServiceRequest, ...updates });
      }
      fetchAllData();
    } catch (err: any) {
      alert(err.message || 'Failed to update service request');
    }
  };

  // Order updates
  const handleUpdateOrder = async (id: string, updates: Partial<Order>) => {
    try {
      await api.updateOrder(id, updates);
      if (viewingOrder && viewingOrder.id === id) {
        setViewingOrder({ ...viewingOrder, ...updates });
      }
      fetchAllData();
    } catch (err: any) {
      alert(err.message || 'Failed to update order');
    }
  };

  // Save Settings
  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.updateSettings(editableSettings);
      setSettingsSaveSuccess(true);
      onRefreshSettings();
      setTimeout(() => setSettingsSaveSuccess(false), 3000);
    } catch (err: any) {
      alert(err.message || 'Failed to save settings');
    }
  };

  // CSV download trigger
  const downloadCSV = (type: string) => {
    window.open(`/api/export/${type}`, '_blank');
  };

  // Login Screen
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl space-y-6">
          <div className="text-center space-y-2">
            <h2 className="text-2xl font-black text-slate-900 font-display">
              Flying Tesla Car Admin
            </h2>
            <p className="text-xs text-slate-500">
              Authorized farm managers, agronomists, and sales personnel only.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4 text-xs">
            {loginError && (
              <div className="p-3 bg-rose-50 border border-rose-200 text-rose-700 rounded-lg flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{loginError}</span>
              </div>
            )}

            <div>
              <label className="block text-slate-700 font-semibold mb-1">
                Admin Password (Default: admin123)
              </label>
              <input
                type="password"
                required
                value={passwordInput}
                onChange={e => setPasswordInput(e.target.value)}
                placeholder="Enter password..."
                className="w-full px-3.5 py-2.5 border border-slate-300 rounded-lg text-xs focus:ring-2 focus:ring-sky-600 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={loginLoading}
              className="w-full py-2.5 bg-slate-900 hover:bg-sky-900 text-white font-semibold rounded-lg transition-colors flex items-center justify-center gap-2"
            >
              <span>{loginLoading ? 'Authenticating...' : 'Sign In to Dashboard'}</span>
            </button>
          </form>

          <div className="pt-2 text-center border-t border-slate-100">
            <button
              onClick={onExitAdmin}
              className="text-xs text-slate-500 hover:text-slate-800 transition-colors"
            >
              Back to Public Website
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Admin Dashboard Main View
  return (
    <div className="min-h-screen bg-slate-100 flex flex-col">
      {/* Top Bar for Admin */}
      <header className="bg-slate-950 text-white border-b border-slate-800 h-16 flex items-center justify-between px-4 sm:px-8">
        <div className="flex items-center gap-3">
          <span className="font-extrabold text-base tracking-tight font-display text-white">
            {settings.businessName}
          </span>
          <span className="text-[11px] bg-sky-950 text-sky-300 font-mono px-2 py-0.5 rounded border border-sky-800">
            Admin Console
          </span>
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={onExitAdmin}
            className="text-xs text-slate-400 hover:text-white flex items-center gap-1.5 transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>View Public Site</span>
          </button>
          <button
            onClick={handleLogout}
            className="text-xs bg-slate-800 hover:bg-rose-950 hover:text-rose-200 text-slate-300 px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </header>

      <div className="flex-1 flex flex-col md:flex-row">
        
        {/* Sidebar Navigation */}
        <aside className="w-full md:w-64 bg-white border-r border-slate-200 p-4 space-y-1">
          <button
            onClick={() => setActiveTab('overview')}
            className={`w-full text-left px-3 py-2.5 rounded-lg text-xs font-semibold flex items-center gap-2.5 transition-colors ${
              activeTab === 'overview' ? 'bg-slate-900 text-white' : 'text-slate-700 hover:bg-slate-100'
            }`}
          >
            <LayoutDashboard className="w-4 h-4" />
            <span>Dashboard Overview</span>
          </button>

          <button
            onClick={() => setActiveTab('products')}
            className={`w-full text-left px-3 py-2.5 rounded-lg text-xs font-semibold flex items-center gap-2.5 transition-colors ${
              activeTab === 'products' ? 'bg-slate-900 text-white' : 'text-slate-700 hover:bg-slate-100'
            }`}
          >
            <Package className="w-4 h-4" />
            <span>Product Management ({products.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('services')}
            className={`w-full text-left px-3 py-2.5 rounded-lg text-xs font-semibold flex items-center gap-2.5 transition-colors ${
              activeTab === 'services' ? 'bg-slate-900 text-white' : 'text-slate-700 hover:bg-slate-100'
            }`}
          >
            <Wrench className="w-4 h-4" />
            <span>Services & Setup ({services.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('enquiries')}
            className={`w-full text-left px-3 py-2.5 rounded-lg text-xs font-semibold flex items-center justify-between transition-colors ${
              activeTab === 'enquiries' ? 'bg-slate-900 text-white' : 'text-slate-700 hover:bg-slate-100'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <Inbox className="w-4 h-4" />
              <span>Customer Enquiries</span>
            </div>
            {enquiries.filter(e => e.status === 'new').length > 0 && (
              <span className="bg-sky-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                {enquiries.filter(e => e.status === 'new').length}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('service-requests')}
            className={`w-full text-left px-3 py-2.5 rounded-lg text-xs font-semibold flex items-center justify-between transition-colors ${
              activeTab === 'service-requests' ? 'bg-slate-900 text-white' : 'text-slate-700 hover:bg-slate-100'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <ClipboardList className="w-4 h-4" />
              <span>Service Requests</span>
            </div>
            {serviceRequests.filter(s => s.status === 'New').length > 0 && (
              <span className="bg-amber-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                {serviceRequests.filter(s => s.status === 'New').length}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('orders')}
            className={`w-full text-left px-3 py-2.5 rounded-lg text-xs font-semibold flex items-center gap-2.5 transition-colors ${
              activeTab === 'orders' ? 'bg-slate-900 text-white' : 'text-slate-700 hover:bg-slate-100'
            }`}
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Orders & Quotes ({orders.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('content')}
            className={`w-full text-left px-3 py-2.5 rounded-lg text-xs font-semibold flex items-center gap-2.5 transition-colors ${
              activeTab === 'content' ? 'bg-slate-900 text-white' : 'text-slate-700 hover:bg-slate-100'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>Content CMS & Reviews</span>
          </button>

          <button
            onClick={() => setActiveTab('settings')}
            className={`w-full text-left px-3 py-2.5 rounded-lg text-xs font-semibold flex items-center gap-2.5 transition-colors ${
              activeTab === 'settings' ? 'bg-slate-900 text-white' : 'text-slate-700 hover:bg-slate-100'
            }`}
          >
            <SettingsIcon className="w-4 h-4" />
            <span>Farm & Payment Settings</span>
          </button>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 p-6 sm:p-8 overflow-y-auto">
          
          {/* TAB 1: OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="space-y-8">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-slate-900 font-display">Farm Operations Overview</h2>
                <button
                  onClick={fetchAllData}
                  className="px-3 py-1.5 text-xs bg-white border border-slate-300 rounded-lg hover:bg-slate-50 flex items-center gap-1.5"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Refresh Data</span>
                </button>
              </div>

              {/* KPI Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs space-y-1">
                  <span className="text-xs font-medium text-slate-500">Active Products</span>
                  <div className="text-2xl font-black text-slate-900 tabular-nums">
                    {stats?.totalProducts || products.length}
                  </div>
                  <span className="text-[11px] text-emerald-600 font-medium">
                    {products.filter(p => p.stockStatus === 'available').length} in stock
                  </span>
                </div>

                <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs space-y-1">
                  <span className="text-xs font-medium text-slate-500">New Enquiries</span>
                  <div className="text-2xl font-black text-slate-900 tabular-nums text-sky-800">
                    {enquiries.filter(e => e.status === 'new').length}
                  </div>
                  <span className="text-[11px] text-slate-500">
                    {enquiries.length} total logged enquiries
                  </span>
                </div>

                <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs space-y-1">
                  <span className="text-xs font-medium text-slate-500">Pending Service Requests</span>
                  <div className="text-2xl font-black text-slate-900 tabular-nums text-amber-800">
                    {serviceRequests.filter(s => s.status === 'New' || s.status === 'Under Review').length}
                  </div>
                  <span className="text-[11px] text-slate-500">
                    {serviceRequests.length} total project proposals
                  </span>
                </div>

                <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs space-y-1">
                  <span className="text-xs font-medium text-slate-500">Total Orders Volume</span>
                  <div className="text-2xl font-black text-slate-900 tabular-nums">
                    {settings.currencySymbol}{orders.reduce((sum, o) => sum + (o.totalAmount || 0), 0).toLocaleString()}
                  </div>
                  <span className="text-[11px] text-slate-500">
                    {orders.length} orders logged
                  </span>
                </div>
              </div>

              {/* Recent Enquiries & Service Requests Split */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                
                {/* Recent enquiries */}
                <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-slate-900 font-display">Recent Customer Enquiries</h3>
                    <button
                      onClick={() => setActiveTab('enquiries')}
                      className="text-xs font-semibold text-sky-700 hover:text-sky-900"
                    >
                      View All
                    </button>
                  </div>
                  <div className="divide-y divide-slate-100 text-xs">
                    {enquiries.slice(0, 4).map(enq => (
                      <div key={enq.id} className="py-2.5 flex items-center justify-between">
                        <div>
                          <div className="font-semibold text-slate-900">{enq.fullName} ({enq.phone})</div>
                          <div className="text-slate-500 text-[11px]">{enq.productName || enq.enquiryType} · {enq.location}</div>
                        </div>
                        <button
                          onClick={() => setViewingEnquiry(enq)}
                          className="px-2.5 py-1 text-[11px] bg-slate-100 hover:bg-slate-200 rounded text-slate-700 font-medium"
                        >
                          Review
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Recent Service Requests */}
                <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-slate-900 font-display">Recent Service Requests</h3>
                    <button
                      onClick={() => setActiveTab('service-requests')}
                      className="text-xs font-semibold text-sky-700 hover:text-sky-900"
                    >
                      View All
                    </button>
                  </div>
                  <div className="divide-y divide-slate-100 text-xs">
                    {serviceRequests.slice(0, 4).map(req => (
                      <div key={req.id} className="py-2.5 flex items-center justify-between">
                        <div>
                          <div className="font-semibold text-slate-900">{req.fullName}</div>
                          <div className="text-slate-500 text-[11px]">{req.serviceName} · {req.location}</div>
                        </div>
                        <button
                          onClick={() => setViewingServiceRequest(req)}
                          className="px-2.5 py-1 text-[11px] bg-slate-100 hover:bg-slate-200 rounded text-slate-700 font-medium"
                        >
                          Details
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* TAB 2: PRODUCTS */}
          {activeTab === 'products' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-xl font-bold text-slate-900 font-display">Products Catalogue Management</h2>
                  <p className="text-xs text-slate-500">Add, edit stock pricing, availability statuses, and specifications.</p>
                </div>
                <button
                  onClick={() =>
                    setEditingProduct({
                      name: '',
                      category: 'catfish',
                      species: 'Clarias gariepinus',
                      sizeRange: '',
                      minOrderQty: 1,
                      unit: 'kg',
                      priceType: 'fixed',
                      price: 0,
                      stockStatus: 'available',
                      availableQty: 100,
                      description: '',
                      specifications: [],
                      deliveryInfo: 'Pond pickup and refrigerated logistics available.',
                      images: ['/src/assets/images/product_catfish_fresh_1791630312114.jpg'],
                      isFeatured: false,
                      isPublished: true
                    })
                  }
                  className="px-4 py-2 bg-slate-900 hover:bg-sky-900 text-white font-semibold text-xs rounded-lg flex items-center gap-1.5 transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add New Product</span>
                </button>
              </div>

              {/* Table */}
              <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 border-b border-slate-200 font-semibold text-slate-600">
                    <tr>
                      <th className="p-3.5">Product Name</th>
                      <th className="p-3.5">Category</th>
                      <th className="p-3.5">Price</th>
                      <th className="p-3.5">Min Order</th>
                      <th className="p-3.5">Status</th>
                      <th className="p-3.5">Featured</th>
                      <th className="p-3.5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {products.map(p => (
                      <tr key={p.id} className="hover:bg-slate-50/80">
                        <td className="p-3.5 font-semibold text-slate-900">
                          <div>{p.name}</div>
                          <div className="text-[11px] text-slate-400 font-normal">{p.sizeRange}</div>
                        </td>
                        <td className="p-3.5 capitalize text-slate-600">{p.category}</td>
                        <td className="p-3.5 font-bold tabular-nums">
                          {p.priceType === 'fixed'
                            ? `${settings.currencySymbol}${p.price.toLocaleString()} / ${p.unit}`
                            : 'Quote'}
                        </td>
                        <td className="p-3.5">{p.minOrderQty} {p.unit}</td>
                        <td className="p-3.5">
                          <span className={`text-[11px] font-semibold ${
                            p.stockStatus === 'available' ? 'text-emerald-700' : 'text-amber-700'
                          }`}>
                            {p.stockStatus === 'available' ? 'In Stock' : 'Low/Out'}
                          </span>
                        </td>
                        <td className="p-3.5">
                          {p.isFeatured ? (
                            <span className="text-[11px] text-sky-700 font-bold">Yes</span>
                          ) : (
                            <span className="text-[11px] text-slate-400">No</span>
                          )}
                        </td>
                        <td className="p-3.5 text-right space-x-2">
                          <button
                            onClick={() => setEditingProduct(p)}
                            className="p-1 text-slate-600 hover:text-sky-700"
                            title="Edit"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteProduct(p.id)}
                            className="p-1 text-slate-400 hover:text-rose-600"
                            title="Delete"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 3: SERVICES */}
          {activeTab === 'services' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold text-slate-900 font-display">Aquaculture Services Management</h2>
                  <p className="text-xs text-slate-500">Manage turnkey pond construction, hatchery training, and management support packages.</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {services.map(s => (
                  <div key={s.id} className="bg-white rounded-xl border border-slate-200 p-5 space-y-3 shadow-xs">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h4 className="text-sm font-bold text-slate-900">{s.name}</h4>
                        <span className="text-[11px] text-slate-500">{s.category}</span>
                      </div>
                      <span className="text-xs font-bold text-sky-800">
                        {s.startingPrice ? `From ${settings.currencySymbol}${s.startingPrice.toLocaleString()}` : 'Quote'}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                      {s.description}
                    </p>
                    <div className="pt-2 flex items-center justify-between border-t border-slate-100 text-xs">
                      <span className="text-slate-500">Duration: {s.estimatedDuration}</span>
                      <button
                        onClick={() => setEditingService(s)}
                        className="text-sky-700 hover:text-sky-900 font-semibold"
                      >
                        Edit Service
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: ENQUIRIES */}
          {activeTab === 'enquiries' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-xl font-bold text-slate-900 font-display">Customer Enquiries Hub</h2>
                  <p className="text-xs text-slate-500">Track and respond to customer quotes, questions, and WhatsApp requests.</p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => downloadCSV('enquiries')}
                    className="px-3 py-2 bg-white border border-slate-300 hover:bg-slate-50 text-slate-800 rounded-lg text-xs font-medium flex items-center gap-1.5"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Export CSV</span>
                  </button>
                </div>
              </div>

              {/* Filter bar */}
              <div className="bg-white p-3.5 rounded-xl border border-slate-200 flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
                  <input
                    type="text"
                    value={enquirySearch}
                    onChange={e => setEnquirySearch(e.target.value)}
                    placeholder="Search by customer name, phone, or product..."
                    className="w-full pl-9 pr-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:border-sky-600"
                  />
                </div>
                <select
                  value={enquiryStatusFilter}
                  onChange={e => setEnquiryStatusFilter(e.target.value)}
                  className="px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white"
                >
                  <option value="all">All Statuses</option>
                  <option value="new">New</option>
                  <option value="under_review">Under Review</option>
                  <option value="contacted">Contacted</option>
                  <option value="quotation_sent">Quotation Sent</option>
                  <option value="closed">Closed</option>
                </select>
              </div>

              {/* Table */}
              <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 border-b border-slate-200 font-semibold text-slate-600">
                    <tr>
                      <th className="p-3.5">Ref / Date</th>
                      <th className="p-3.5">Customer</th>
                      <th className="p-3.5">Subject / Product</th>
                      <th className="p-3.5">Quantity / Location</th>
                      <th className="p-3.5">Status</th>
                      <th className="p-3.5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {enquiries
                      .filter(e => {
                        if (enquiryStatusFilter !== 'all' && e.status !== enquiryStatusFilter) return false;
                        if (enquirySearch) {
                          const q = enquirySearch.toLowerCase();
                          return (
                            e.fullName.toLowerCase().includes(q) ||
                            e.phone.toLowerCase().includes(q) ||
                            (e.productName && e.productName.toLowerCase().includes(q))
                          );
                        }
                        return true;
                      })
                      .map(e => (
                        <tr key={e.id} className="hover:bg-slate-50/80">
                          <td className="p-3.5 font-mono text-[11px]">
                            <div className="font-bold text-slate-900">{e.id}</div>
                            <div className="text-slate-400">{new Date(e.createdAt).toLocaleDateString()}</div>
                          </td>
                          <td className="p-3.5 font-semibold text-slate-900">
                            <div>{e.fullName}</div>
                            <div className="text-slate-500 font-normal text-[11px]">{e.phone}</div>
                          </td>
                          <td className="p-3.5">{e.productName || e.serviceName || e.enquiryType}</td>
                          <td className="p-3.5">{e.quantityRequired || 'N/A'} · {e.location}</td>
                          <td className="p-3.5">
                            <span className="capitalize font-semibold text-slate-700">
                              {e.status.replace('_', ' ')}
                            </span>
                          </td>
                          <td className="p-3.5 text-right">
                            <button
                              onClick={() => setViewingEnquiry(e)}
                              className="px-3 py-1 bg-slate-900 hover:bg-sky-900 text-white rounded font-medium text-[11px]"
                            >
                              Manage
                            </button>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 5: SERVICE REQUESTS */}
          {activeTab === 'service-requests' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-xl font-bold text-slate-900 font-display">Service & Construction Requests</h2>
                  <p className="text-xs text-slate-500">Pond construction, RAS hatchery design, and training applicants.</p>
                </div>
                <button
                  onClick={() => downloadCSV('service-requests')}
                  className="px-3 py-2 bg-white border border-slate-300 hover:bg-slate-50 text-slate-800 rounded-lg text-xs font-medium flex items-center gap-1.5"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Export CSV</span>
                </button>
              </div>

              <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 border-b border-slate-200 font-semibold text-slate-600">
                    <tr>
                      <th className="p-3.5">Ref ID</th>
                      <th className="p-3.5">Client</th>
                      <th className="p-3.5">Service</th>
                      <th className="p-3.5">Pond / Capacity</th>
                      <th className="p-3.5">Location</th>
                      <th className="p-3.5">Status</th>
                      <th className="p-3.5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {serviceRequests.map(req => (
                      <tr key={req.id} className="hover:bg-slate-50/80">
                        <td className="p-3.5 font-mono font-bold text-slate-900">{req.id}</td>
                        <td className="p-3.5">
                          <div className="font-semibold text-slate-900">{req.fullName}</div>
                          <div className="text-slate-500 text-[11px]">{req.phone}</div>
                        </td>
                        <td className="p-3.5 font-medium">{req.serviceName}</td>
                        <td className="p-3.5">{req.pondType} · {req.farmSizeOrCapacity}</td>
                        <td className="p-3.5">{req.location}</td>
                        <td className="p-3.5 font-bold text-slate-800">{req.status}</td>
                        <td className="p-3.5 text-right">
                          <button
                            onClick={() => setViewingServiceRequest(req)}
                            className="px-3 py-1 bg-slate-900 hover:bg-sky-900 text-white rounded font-medium text-[11px]"
                          >
                            Update
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 6: ORDERS */}
          {activeTab === 'orders' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-xl font-bold text-slate-900 font-display">Orders & Quotation Orders</h2>
                  <p className="text-xs text-slate-500">Track fulfillment, delivery schedules, and bank payments.</p>
                </div>
                <button
                  onClick={() => downloadCSV('orders')}
                  className="px-3 py-2 bg-white border border-slate-300 hover:bg-slate-50 text-slate-800 rounded-lg text-xs font-medium flex items-center gap-1.5"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Export Orders CSV</span>
                </button>
              </div>

              <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 border-b border-slate-200 font-semibold text-slate-600">
                    <tr>
                      <th className="p-3.5">Order ID</th>
                      <th className="p-3.5">Customer</th>
                      <th className="p-3.5">Items</th>
                      <th className="p-3.5">Total Amount</th>
                      <th className="p-3.5">Fulfillment</th>
                      <th className="p-3.5">Payment</th>
                      <th className="p-3.5">Status</th>
                      <th className="p-3.5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {orders.map(o => (
                      <tr key={o.id} className="hover:bg-slate-50/80">
                        <td className="p-3.5 font-mono font-bold text-slate-900">{o.id}</td>
                        <td className="p-3.5">
                          <div className="font-semibold text-slate-900">{o.customerName}</div>
                          <div className="text-slate-500 text-[11px]">{o.customerPhone}</div>
                        </td>
                        <td className="p-3.5">{o.items?.length || 0} items</td>
                        <td className="p-3.5 font-bold tabular-nums">
                          {settings.currencySymbol}{o.totalAmount.toLocaleString()}
                        </td>
                        <td className="p-3.5 capitalize">{o.deliveryType.replace('_', ' ')}</td>
                        <td className="p-3.5 font-semibold text-slate-800">{o.paymentStatus}</td>
                        <td className="p-3.5 font-bold text-slate-900">{o.orderStatus}</td>
                        <td className="p-3.5 text-right">
                          <button
                            onClick={() => setViewingOrder(o)}
                            className="px-3 py-1 bg-slate-900 hover:bg-sky-900 text-white rounded font-medium text-[11px]"
                          >
                            Manage
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 7: CONTENT CMS */}
          {activeTab === 'content' && (
            <div className="space-y-8 max-w-4xl">
              <div>
                <h2 className="text-xl font-bold text-slate-900 font-display">Website Content Management</h2>
                <p className="text-xs text-slate-500">Edit homepage text, farm philosophy, testimonials, and FAQs.</p>
              </div>

              {/* Homepage texts */}
              <div className="bg-white p-6 rounded-xl border border-slate-200 space-y-4 shadow-xs text-xs">
                <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
                  Homepage & Brand Copy
                </h3>
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Hero Main Headline</label>
                  <input
                    type="text"
                    value={editableSettings.heroHeadline}
                    onChange={e => setEditableSettings({ ...editableSettings, heroHeadline: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Hero Subtext</label>
                  <textarea
                    rows={2}
                    value={editableSettings.heroDescription}
                    onChange={e => setEditableSettings({ ...editableSettings, heroDescription: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Farm Mission Statement</label>
                  <textarea
                    rows={2}
                    value={editableSettings.aboutMission}
                    onChange={e => setEditableSettings({ ...editableSettings, aboutMission: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Farming Story & Facilities</label>
                  <textarea
                    rows={3}
                    value={editableSettings.aboutStory}
                    onChange={e => setEditableSettings({ ...editableSettings, aboutStory: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs"
                  />
                </div>
                <button
                  onClick={handleSaveSettings}
                  className="px-4 py-2 bg-slate-900 text-white font-semibold rounded-lg hover:bg-sky-900 transition-colors flex items-center gap-1.5"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>Save Brand Copy</span>
                </button>
              </div>
            </div>
          )}

          {/* TAB 8: SETTINGS */}
          {activeTab === 'settings' && (
            <form onSubmit={handleSaveSettings} className="space-y-6 max-w-4xl text-xs">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold text-slate-900 font-display">Farm Settings & Configuration</h2>
                  <p className="text-slate-500">Update business details, WhatsApp hotline, currency, and payment options.</p>
                </div>
                {settingsSaveSuccess && (
                  <span className="text-emerald-700 font-bold flex items-center gap-1">
                    <Check className="w-4 h-4" /> Settings Saved!
                  </span>
                )}
              </div>

              {/* General Business Info */}
              <div className="bg-white p-6 rounded-xl border border-slate-200 space-y-4 shadow-xs">
                <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
                  Business & Farm Identity
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-700 font-medium mb-1">Business Name</label>
                    <input
                      type="text"
                      value={editableSettings.businessName}
                      onChange={e => setEditableSettings({ ...editableSettings, businessName: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-700 font-medium mb-1">Tagline</label>
                    <input
                      type="text"
                      value={editableSettings.tagline}
                      onChange={e => setEditableSettings({ ...editableSettings, tagline: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-slate-700 font-medium mb-1">Phone Number</label>
                    <input
                      type="text"
                      value={editableSettings.phone}
                      onChange={e => setEditableSettings({ ...editableSettings, phone: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-700 font-medium mb-1">WhatsApp Number (e.g. +234803...)</label>
                    <input
                      type="text"
                      value={editableSettings.whatsappNumber}
                      onChange={e => setEditableSettings({ ...editableSettings, whatsappNumber: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-700 font-medium mb-1">Business Email</label>
                    <input
                      type="email"
                      value={editableSettings.email}
                      onChange={e => setEditableSettings({ ...editableSettings, email: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-700 font-medium mb-1">Location Label</label>
                    <input
                      type="text"
                      value={editableSettings.location}
                      onChange={e => setEditableSettings({ ...editableSettings, location: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-700 font-medium mb-1">Farm Hub Physical Address</label>
                    <input
                      type="text"
                      value={editableSettings.farmAddress}
                      onChange={e => setEditableSettings({ ...editableSettings, farmAddress: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                    />
                  </div>
                </div>
              </div>

              {/* Currency & Payment Configuration */}
              <div className="bg-white p-6 rounded-xl border border-slate-200 space-y-4 shadow-xs">
                <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
                  Currency & Ordering Workflow
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-700 font-medium mb-1">Currency Symbol</label>
                    <input
                      type="text"
                      value={editableSettings.currencySymbol}
                      onChange={e => setEditableSettings({ ...editableSettings, currencySymbol: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg font-bold"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-700 font-medium mb-1">Currency Code</label>
                    <input
                      type="text"
                      value={editableSettings.currencyCode}
                      onChange={e => setEditableSettings({ ...editableSettings, currencyCode: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                    />
                  </div>
                </div>

                <div className="pt-2">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={editableSettings.enableOnlineCheckout}
                      onChange={e => setEditableSettings({ ...editableSettings, enableOnlineCheckout: e.target.checked })}
                      className="rounded border-slate-300 text-sky-600 focus:ring-sky-500 h-4 w-4"
                    />
                    <span className="font-semibold text-slate-800">
                      Enable Option B: Online Ordering & Direct Bank Checkout (Disable for strict Quotation-only mode)
                    </span>
                  </label>
                </div>

                <div className="pt-2 border-t border-slate-100 space-y-3">
                  <h4 className="font-bold text-slate-800">Corporate Bank Transfer Details</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-slate-600 mb-1">Bank Name</label>
                      <input
                        type="text"
                        value={editableSettings.bankName}
                        onChange={e => setEditableSettings({ ...editableSettings, bankName: e.target.value })}
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-600 mb-1">Account Name</label>
                      <input
                        type="text"
                        value={editableSettings.bankAccountName}
                        onChange={e => setEditableSettings({ ...editableSettings, bankAccountName: e.target.value })}
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-600 mb-1">Account Number</label>
                      <input
                        type="text"
                        value={editableSettings.bankAccountNumber}
                        onChange={e => setEditableSettings({ ...editableSettings, bankAccountNumber: e.target.value })}
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg font-mono"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-slate-900 hover:bg-sky-900 text-white font-semibold rounded-lg flex items-center gap-2 transition-colors"
                >
                  <Save className="w-4 h-4" />
                  <span>Save All Settings</span>
                </button>
              </div>
            </form>
          )}

        </main>
      </div>

      {/* EDIT PRODUCT MODAL */}
      {editingProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 space-y-4">
            <div className="flex items-center justify-between border-b pb-3">
              <h3 className="font-bold text-base text-slate-900">
                {editingProduct.id ? 'Edit Fish Product' : 'Add New Fish Product'}
              </h3>
              <button onClick={() => setEditingProduct(null)} className="p-1 text-slate-400 hover:text-slate-700">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold mb-1">Product Name</label>
                  <input
                    type="text"
                    required
                    value={editingProduct.name || ''}
                    onChange={e => setEditingProduct({ ...editingProduct, name: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1">Category</label>
                  <select
                    value={editingProduct.category || 'catfish'}
                    onChange={e => setEditingProduct({ ...editingProduct, category: e.target.value as any })}
                    className="w-full px-3 py-2 border rounded-lg bg-white"
                  >
                    <option value="catfish">African Catfish</option>
                    <option value="tilapia">Nile Tilapia</option>
                    <option value="fingerlings">Fingerlings & Juveniles</option>
                    <option value="processed">Smoked & Processed Fish</option>
                    <option value="feed">Floating Aquafeed</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold mb-1">Species</label>
                  <input
                    type="text"
                    value={editingProduct.species || ''}
                    onChange={e => setEditingProduct({ ...editingProduct, species: e.target.value })}
                    placeholder="e.g. Clarias gariepinus"
                    className="w-full px-3 py-2 border rounded-lg"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1">Size / Weight Range</label>
                  <input
                    type="text"
                    value={editingProduct.sizeRange || ''}
                    onChange={e => setEditingProduct({ ...editingProduct, sizeRange: e.target.value })}
                    placeholder="e.g. 1.2kg – 1.8kg"
                    className="w-full px-3 py-2 border rounded-lg"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block font-semibold mb-1">Price ({settings.currencySymbol})</label>
                  <input
                    type="number"
                    value={editingProduct.price || 0}
                    onChange={e => setEditingProduct({ ...editingProduct, price: parseFloat(e.target.value) || 0 })}
                    className="w-full px-3 py-2 border rounded-lg"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1">Unit</label>
                  <input
                    type="text"
                    value={editingProduct.unit || 'kg'}
                    onChange={e => setEditingProduct({ ...editingProduct, unit: e.target.value })}
                    placeholder="e.g. kg, 1000 pcs, bag"
                    className="w-full px-3 py-2 border rounded-lg"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1">Min Order Qty</label>
                  <input
                    type="number"
                    value={editingProduct.minOrderQty || 1}
                    onChange={e => setEditingProduct({ ...editingProduct, minOrderQty: parseInt(e.target.value) || 1 })}
                    className="w-full px-3 py-2 border rounded-lg"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold mb-1">Stock Availability</label>
                  <select
                    value={editingProduct.stockStatus || 'available'}
                    onChange={e => setEditingProduct({ ...editingProduct, stockStatus: e.target.value as any })}
                    className="w-full px-3 py-2 border rounded-lg bg-white"
                  >
                    <option value="available">In Stock</option>
                    <option value="low_stock">Limited Stock</option>
                    <option value="out_of_stock">Out of Stock</option>
                  </select>
                </div>
                <div className="flex items-center gap-4 pt-4">
                  <label className="flex items-center gap-1.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={editingProduct.isFeatured || false}
                      onChange={e => setEditingProduct({ ...editingProduct, isFeatured: e.target.checked })}
                    />
                    <span>Featured on Home</span>
                  </label>
                  <label className="flex items-center gap-1.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={editingProduct.isPublished !== false}
                      onChange={e => setEditingProduct({ ...editingProduct, isPublished: e.target.checked })}
                    />
                    <span>Published</span>
                  </label>
                </div>
              </div>

              <div>
                <label className="block font-semibold mb-1">Description</label>
                <textarea
                  rows={3}
                  value={editingProduct.description || ''}
                  onChange={e => setEditingProduct({ ...editingProduct, description: e.target.value })}
                  className="w-full px-3 py-2 border rounded-lg"
                />
              </div>

              <div className="pt-3 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setEditingProduct(null)}
                  className="px-4 py-2 border rounded-lg text-slate-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-slate-900 text-white rounded-lg font-semibold hover:bg-sky-900"
                >
                  Save Product
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* VIEW / MANAGE ENQUIRY MODAL */}
      {viewingEnquiry && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 space-y-4">
            <div className="flex items-center justify-between border-b pb-3">
              <div>
                <h3 className="font-bold text-base text-slate-900">Enquiry {viewingEnquiry.id}</h3>
                <span className="text-[11px] text-slate-500">{new Date(viewingEnquiry.createdAt).toLocaleString()}</span>
              </div>
              <button onClick={() => setViewingEnquiry(null)} className="p-1 text-slate-400 hover:text-slate-700">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-2 bg-slate-50 p-3 rounded-lg">
                <div>
                  <span className="text-slate-500">Name:</span>
                  <div className="font-bold text-slate-900">{viewingEnquiry.fullName}</div>
                </div>
                <div>
                  <span className="text-slate-500">Phone:</span>
                  <div className="font-bold text-slate-900">{viewingEnquiry.phone}</div>
                </div>
                <div>
                  <span className="text-slate-500">Email:</span>
                  <div>{viewingEnquiry.email || 'None'}</div>
                </div>
                <div>
                  <span className="text-slate-500">Location:</span>
                  <div>{viewingEnquiry.location}</div>
                </div>
              </div>

              <div>
                <span className="text-slate-500 font-semibold block mb-1">Customer Message:</span>
                <p className="p-3 bg-slate-50 border rounded-lg text-slate-800 leading-relaxed">
                  {viewingEnquiry.message}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Enquiry Status</label>
                  <select
                    value={viewingEnquiry.status}
                    onChange={e => handleUpdateEnquiry(viewingEnquiry.id, { status: e.target.value as any })}
                    className="w-full px-3 py-2 border rounded-lg bg-white"
                  >
                    <option value="new">New</option>
                    <option value="under_review">Under Review</option>
                    <option value="contacted">Contacted</option>
                    <option value="quotation_sent">Quotation Sent</option>
                    <option value="closed">Closed</option>
                  </select>
                </div>
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Follow-up Date</label>
                  <input
                    type="date"
                    value={viewingEnquiry.followUpDate || ''}
                    onChange={e => handleUpdateEnquiry(viewingEnquiry.id, { followUpDate: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-700 font-semibold mb-1">Internal Staff Follow-up Notes</label>
                <textarea
                  rows={2}
                  value={viewingEnquiry.internalNotes || ''}
                  onChange={e => handleUpdateEnquiry(viewingEnquiry.id, { internalNotes: e.target.value })}
                  placeholder="Record customer preferences, delivery agreed, etc..."
                  className="w-full px-3 py-2 border rounded-lg"
                />
              </div>

              <div className="pt-2 flex justify-between items-center">
                <a
                  href={`https://wa.me/${viewingEnquiry.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(`Hello ${viewingEnquiry.fullName}, regarding your enquiry with ${settings.businessName}...`)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3 py-1.5 bg-emerald-600 text-white rounded font-semibold text-xs"
                >
                  Message on WhatsApp
                </a>
                <button
                  onClick={() => setViewingEnquiry(null)}
                  className="px-4 py-1.5 bg-slate-900 text-white rounded font-semibold text-xs"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* VIEW / MANAGE SERVICE REQUEST MODAL */}
      {viewingServiceRequest && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 space-y-4">
            <div className="flex items-center justify-between border-b pb-3">
              <div>
                <h3 className="font-bold text-base text-slate-900">Service Request {viewingServiceRequest.id}</h3>
                <span className="text-[11px] text-slate-500">{viewingServiceRequest.serviceName}</span>
              </div>
              <button onClick={() => setViewingServiceRequest(null)} className="p-1 text-slate-400 hover:text-slate-700">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div className="bg-slate-50 p-3 rounded-lg space-y-1">
                <div>Client: <strong>{viewingServiceRequest.fullName} ({viewingServiceRequest.phone})</strong></div>
                <div>Location: <strong>{viewingServiceRequest.location}</strong></div>
                <div>Pond Type: <strong>{viewingServiceRequest.pondType}</strong></div>
                <div>Intended Capacity: <strong>{viewingServiceRequest.farmSizeOrCapacity}</strong></div>
                <div>Budget: <strong>{viewingServiceRequest.budget || 'Not provided'}</strong></div>
              </div>

              <div>
                <span className="text-slate-500 font-semibold block mb-1">Project Description:</span>
                <p className="p-3 bg-slate-50 border rounded-lg text-slate-800 leading-relaxed">
                  {viewingServiceRequest.projectDescription}
                </p>
              </div>

              <div>
                <label className="block text-slate-700 font-semibold mb-1">Workflow Status</label>
                <select
                  value={viewingServiceRequest.status}
                  onChange={e => handleUpdateServiceRequest(viewingServiceRequest.id, { status: e.target.value as any })}
                  className="w-full px-3 py-2 border rounded-lg bg-white"
                >
                  <option value="New">New</option>
                  <option value="Under Review">Under Review</option>
                  <option value="Contacted">Contacted</option>
                  <option value="Quotation Sent">Quotation Sent</option>
                  <option value="Approved">Approved</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  onClick={() => setViewingServiceRequest(null)}
                  className="px-4 py-1.5 bg-slate-900 text-white rounded font-semibold text-xs"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* VIEW ORDER MODAL */}
      {viewingOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 space-y-4">
            <div className="flex items-center justify-between border-b pb-3">
              <div>
                <h3 className="font-bold text-base text-slate-900">Order {viewingOrder.id}</h3>
                <span className="text-[11px] text-slate-500">{new Date(viewingOrder.createdAt).toLocaleString()}</span>
              </div>
              <button onClick={() => setViewingOrder(null)} className="p-1 text-slate-400 hover:text-slate-700">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div className="bg-slate-50 p-3 rounded-lg space-y-1">
                <div>Customer: <strong>{viewingOrder.customerName} ({viewingOrder.customerPhone})</strong></div>
                <div>Fulfillment: <strong>{viewingOrder.deliveryType} ({viewingOrder.deliveryAddress || 'Farm pickup'})</strong></div>
                <div>Total Amount: <strong className="text-sm tabular-nums">{settings.currencySymbol}{viewingOrder.totalAmount.toLocaleString()}</strong></div>
              </div>

              <div>
                <h4 className="font-semibold text-slate-800 mb-1">Itemized Products:</h4>
                <div className="divide-y border rounded-lg">
                  {viewingOrder.items?.map((it, idx) => (
                    <div key={idx} className="p-2 flex justify-between">
                      <span>{it.quantity} {it.unit} × {it.productName}</span>
                      <strong className="tabular-nums">{settings.currencySymbol}{it.subtotal.toLocaleString()}</strong>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Order Status</label>
                  <select
                    value={viewingOrder.orderStatus}
                    onChange={e => handleUpdateOrder(viewingOrder.id, { orderStatus: e.target.value as any })}
                    className="w-full px-3 py-2 border rounded-lg bg-white"
                  >
                    <option value="Pending">Pending</option>
                    <option value="Awaiting Payment">Awaiting Payment</option>
                    <option value="Paid">Paid</option>
                    <option value="Processing">Processing</option>
                    <option value="Ready for Collection">Ready for Collection</option>
                    <option value="Dispatched">Dispatched</option>
                    <option value="Delivered">Delivered</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                </div>
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Payment Status</label>
                  <select
                    value={viewingOrder.paymentStatus}
                    onChange={e => handleUpdateOrder(viewingOrder.id, { paymentStatus: e.target.value as any })}
                    className="w-full px-3 py-2 border rounded-lg bg-white"
                  >
                    <option value="Pending">Pending</option>
                    <option value="Awaiting Payment">Awaiting Payment</option>
                    <option value="Paid">Paid</option>
                    <option value="Failed">Failed</option>
                  </select>
                </div>
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  onClick={() => setViewingOrder(null)}
                  className="px-4 py-1.5 bg-slate-900 text-white rounded font-semibold text-xs"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
