import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { WhatsAppButton } from './components/WhatsAppButton';
import { CartDrawer } from './components/CartDrawer';
import { EnquiryModal } from './components/EnquiryModal';
import { CartProvider } from './context/CartContext';

import { HomePage } from './pages/HomePage';
import { ProductsPage } from './pages/ProductsPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { ServicesPage } from './pages/ServicesPage';
import { ServiceRequestPage } from './pages/ServiceRequestPage';
import { CartCheckoutPage } from './pages/CartCheckoutPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { FaqPage } from './pages/FaqPage';
import { PrivacyPolicyPage, TermsPage } from './pages/PrivacyTermsPages';
import { AdminDashboard } from './pages/AdminDashboard';

import { Product, Service, WebsiteSettings, Testimonial, FAQ } from './types';
import { api } from './services/api';

const defaultSettings: WebsiteSettings = {
  businessName: 'Flying Tesla Car',
  tagline: 'Quality Fish. Sustainable Farming. Reliable Supply.',
  location: 'Lagos & Ogun State, Nigeria',
  farmAddress: 'Plot 12, Agro-Industrial Estate, Epe Expressway, Lagos / Sagamu Farm Hub, Ogun State',
  phone: '08038594959',
  whatsappNumber: '08038594959',
  email: 'golden@gmail.com',
  operatingHours: 'Monday – Saturday: 7:00 AM – 6:00 PM (Hatchery hotline 24/7)',
  currencySymbol: '₦',
  currencyCode: 'NGN',
  enableOnlineCheckout: true,
  paystackPublicKey: 'pk_test_sample',
  flutterwavePublicKey: 'flw_pk_test_sample',
  bankName: 'Guaranty Trust Bank (GTBank)',
  bankAccountName: 'Flying Tesla Car Enterprises',
  bankAccountNumber: '0123456789',
  heroHeadline: 'Quality Fish. Sustainable Farming. Reliable Supply.',
  heroDescription: 'From high-vitality fingerlings and table-size African catfish to modern pond construction and farm setup consultancy across Nigeria.',
  aboutMission: 'To lead sustainable aquaculture in West Africa by producing disease-resistant fingerlings, premium table fish, and empowering farmers through practical modern fish farming consultancy.',
  aboutStory: 'Founded by passionate agricultural engineers, Flying Tesla Car has grown from a humble 2-pond setup into a premier modern hatchery and production facility holding over 150,000 fish across concrete, tarpaulin, and earthen facilities.',
  aboutPhilosophy: 'We prioritize biosecurity, balanced nutrition, water oxygenation, and ethical farming techniques to ensure high feed conversion ratios (FCR) and zero hormone misuse.'
};

export default function App() {
  const [currentView, setCurrentView] = useState<string>('home');
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  const [settings, setSettings] = useState<WebsiteSettings>(defaultSettings);
  const [products, setProducts] = useState<Product[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [faqs, setFaqs] = useState<FAQ[]>([]);

  // Enquiry modal state
  const [enquiryModalOpen, setEnquiryModalOpen] = useState(false);
  const [enquiryTargetProduct, setEnquiryTargetProduct] = useState<Product | null>(null);
  const [enquiryTargetService, setEnquiryTargetService] = useState<Service | null>(null);

  // Sync hash routing
  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash.replace(/^#\/?/, '') || 'home';
      if (hash.startsWith('product-detail/')) {
        const id = hash.replace('product-detail/', '');
        setSelectedProductId(id);
        setCurrentView('product-detail');
      } else {
        setCurrentView(hash);
      }
    };

    handleHash();
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  const navigateTo = (view: string, param?: string) => {
    if (view === 'product-detail' && param) {
      setSelectedProductId(param);
      window.location.hash = `product-detail/${param}`;
      setCurrentView('product-detail');
    } else {
      window.location.hash = view;
      setCurrentView(view);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const loadData = async () => {
    try {
      const [s, p, srv, test, f] = await Promise.all([
        api.getSettings().catch(() => defaultSettings),
        api.getProducts().catch(() => []),
        api.getServices().catch(() => []),
        api.getTestimonials().catch(() => []),
        api.getFaqs().catch(() => [])
      ]);
      setSettings(s);
      setProducts(p);
      setServices(srv);
      setTestimonials(test);
      setFaqs(f);
    } catch (e) {
      console.error('Initial data load error:', e);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleOpenEnquiry = (product?: Product | null, service?: Service | null) => {
    setEnquiryTargetProduct(product || null);
    setEnquiryTargetService(service || null);
    setEnquiryModalOpen(true);
  };

  const handleRequestService = (service: Service) => {
    setSelectedService(service);
    navigateTo('service-request');
  };

  // If in admin view, render AdminDashboard
  if (currentView === 'admin') {
    return (
      <AdminDashboard
        settings={settings}
        onRefreshSettings={loadData}
        onExitAdmin={() => navigateTo('home')}
      />
    );
  }

  return (
    <CartProvider>
      <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 selection:bg-sky-500 selection:text-white">
        
        {/* Navigation Bar */}
        <Navbar
          settings={settings}
          currentView={currentView}
          onNavigate={navigateTo}
        />

        {/* Dynamic Views */}
        <main className="flex-1">
          {currentView === 'home' && (
            <HomePage
              settings={settings}
              products={products}
              services={services}
              testimonials={testimonials}
              onNavigate={navigateTo}
              onOpenEnquiry={handleOpenEnquiry}
            />
          )}

          {currentView === 'products' && (
            <ProductsPage
              products={products}
              settings={settings}
              onNavigate={navigateTo}
              onOpenEnquiry={handleOpenEnquiry}
            />
          )}

          {currentView === 'product-detail' && (
            <ProductDetailPage
              productId={selectedProductId || products[0]?.id || ''}
              products={products}
              settings={settings}
              onNavigate={navigateTo}
              onOpenEnquiry={handleOpenEnquiry}
            />
          )}

          {currentView === 'services' && (
            <ServicesPage
              services={services}
              settings={settings}
              onNavigate={navigateTo}
              onRequestService={handleRequestService}
            />
          )}

          {currentView === 'service-request' && (
            <ServiceRequestPage
              services={services}
              preselectedService={selectedService}
              settings={settings}
              onNavigate={navigateTo}
            />
          )}

          {(currentView === 'cart' || currentView === 'checkout') && (
            <CartCheckoutPage
              settings={settings}
              onNavigate={navigateTo}
            />
          )}

          {currentView === 'enquiry' && (
            <div className="max-w-4xl mx-auto px-4 py-12">
              <ContactPage
                settings={settings}
                onNavigate={navigateTo}
              />
            </div>
          )}

          {currentView === 'about' && (
            <AboutPage
              settings={settings}
              onNavigate={navigateTo}
              onOpenEnquiry={() => handleOpenEnquiry(null, null)}
            />
          )}

          {currentView === 'contact' && (
            <ContactPage
              settings={settings}
              onNavigate={navigateTo}
            />
          )}

          {currentView === 'faqs' && (
            <FaqPage
              faqs={faqs}
              settings={settings}
              onNavigate={navigateTo}
              onOpenEnquiry={() => handleOpenEnquiry(null, null)}
            />
          )}

          {currentView === 'privacy' && (
            <PrivacyPolicyPage settings={settings} />
          )}

          {currentView === 'terms' && (
            <TermsPage settings={settings} />
          )}
        </main>

        {/* Global Footer */}
        <Footer
          settings={settings}
          onNavigate={navigateTo}
        />

        {/* Floating WhatsApp Action Button */}
        <WhatsAppButton settings={settings} />

        {/* Slide-over Cart & Quotation Drawer */}
        <CartDrawer
          settings={settings}
          onProceedToCheckout={() => navigateTo('cart')}
        />

        {/* Quick Enquiry Modal */}
        <EnquiryModal
          isOpen={enquiryModalOpen}
          onClose={() => setEnquiryModalOpen(false)}
          targetProduct={enquiryTargetProduct}
          targetService={enquiryTargetService}
          settings={settings}
        />

      </div>
    </CartProvider>
  );
}
