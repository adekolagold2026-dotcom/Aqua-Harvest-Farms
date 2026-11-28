import React, { useState } from 'react';
import { ShoppingBag, Menu, X, ArrowUpRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { WebsiteSettings } from '../types';

interface NavbarProps {
  settings: WebsiteSettings;
  currentView: string;
  onNavigate: (view: string, param?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ settings, currentView, onNavigate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { totalItemsCount, setIsCartOpen } = useCart();

  const handleNav = (view: string) => {
    onNavigate(view);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
      {/* Top Bar Contract: Zone 1 (Wordmark) - Zone 2 (4-5 Nav Links) - Zone 3 (1 Primary Action + Cart) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-8">
        
        {/* Zone 1: Single text element wordmark */}
        <button
          onClick={() => handleNav('home')}
          className="text-left group flex flex-col justify-center focus:outline-none"
        >
          <span className="text-xl font-extrabold tracking-tight text-slate-900 group-hover:text-sky-700 transition-colors whitespace-nowrap shrink-0 font-display">
            {settings.businessName || 'Flying Tesla Car'}
          </span>
          <span className="text-[11px] font-medium text-sky-800 tracking-wider uppercase">
            Aquaculture & Hatchery
          </span>
        </button>

        {/* Zone 2: 4-5 concise single-line text links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-700">
          <button
            onClick={() => handleNav('products')}
            className={`whitespace-nowrap shrink-0 transition-colors pb-0.5 ${
              currentView === 'products'
                ? 'text-sky-700 font-semibold border-b-2 border-sky-600'
                : 'hover:text-slate-950'
            }`}
          >
            Products
          </button>
          <button
            onClick={() => handleNav('services')}
            className={`whitespace-nowrap shrink-0 transition-colors pb-0.5 ${
              currentView === 'services'
                ? 'text-sky-700 font-semibold border-b-2 border-sky-600'
                : 'hover:text-slate-950'
            }`}
          >
            Aquaculture Services
          </button>
          <button
            onClick={() => handleNav('about')}
            className={`whitespace-nowrap shrink-0 transition-colors pb-0.5 ${
              currentView === 'about'
                ? 'text-sky-700 font-semibold border-b-2 border-sky-600'
                : 'hover:text-slate-950'
            }`}
          >
            About Us
          </button>
          <button
            onClick={() => handleNav('faqs')}
            className={`whitespace-nowrap shrink-0 transition-colors pb-0.5 ${
              currentView === 'faqs'
                ? 'text-sky-700 font-semibold border-b-2 border-sky-600'
                : 'hover:text-slate-950'
            }`}
          >
            FAQs
          </button>
          <button
            onClick={() => handleNav('contact')}
            className={`whitespace-nowrap shrink-0 transition-colors pb-0.5 ${
              currentView === 'contact'
                ? 'text-sky-700 font-semibold border-b-2 border-sky-600'
                : 'hover:text-slate-950'
            }`}
          >
            Contact
          </button>
        </nav>

        {/* Zone 3: 1 primary action (+ bag button) */}
        <div className="flex items-center gap-3 shrink-0">
          {/* Cart / Quotation Bag Toggle */}
          <button
            onClick={() => setIsCartOpen(true)}
            className="relative p-2.5 text-slate-700 hover:text-slate-950 hover:bg-slate-100 rounded-lg transition-colors focus:outline-none"
            aria-label="View basket"
          >
            <ShoppingBag className="w-5 h-5" />
            {totalItemsCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-sky-700 text-white text-[11px] font-bold rounded-full h-5 min-w-5 px-1 flex items-center justify-center tabular-nums">
                {totalItemsCount}
              </span>
            )}
          </button>

          {/* Primary Action Button */}
          <button
            onClick={() => handleNav('enquiry')}
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-white bg-slate-900 hover:bg-sky-900 rounded-lg transition-colors shadow-sm whitespace-nowrap shrink-0"
          >
            <span>Request Quote</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>

          {/* Mobile hamburger toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-slate-700 hover:text-slate-900 hover:bg-slate-100 rounded-lg"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 pt-3 pb-6 space-y-3 animate-in fade-in duration-150">
          <nav className="flex flex-col space-y-2 text-base font-medium text-slate-800">
            <button
              onClick={() => handleNav('home')}
              className="text-left px-3 py-2 rounded-md hover:bg-slate-100 transition-colors"
            >
              Home
            </button>
            <button
              onClick={() => handleNav('products')}
              className="text-left px-3 py-2 rounded-md hover:bg-slate-100 transition-colors"
            >
              Products Catalogue
            </button>
            <button
              onClick={() => handleNav('services')}
              className="text-left px-3 py-2 rounded-md hover:bg-slate-100 transition-colors"
            >
              Aquaculture Services
            </button>
            <button
              onClick={() => handleNav('about')}
              className="text-left px-3 py-2 rounded-md hover:bg-slate-100 transition-colors"
            >
              About Farm
            </button>
            <button
              onClick={() => handleNav('faqs')}
              className="text-left px-3 py-2 rounded-md hover:bg-slate-100 transition-colors"
            >
              Frequently Asked Questions
            </button>
            <button
              onClick={() => handleNav('contact')}
              className="text-left px-3 py-2 rounded-md hover:bg-slate-100 transition-colors"
            >
              Contact Us
            </button>
            <button
              onClick={() => handleNav('admin')}
              className="text-left px-3 py-2 text-xs text-slate-500 hover:text-slate-800 rounded-md hover:bg-slate-100 transition-colors"
            >
              Staff Portal / Admin Login
            </button>
          </nav>
          <div className="pt-2">
            <button
              onClick={() => handleNav('enquiry')}
              className="w-full py-2.5 px-4 text-center text-sm font-semibold text-white bg-slate-900 rounded-lg hover:bg-sky-900 transition-colors"
            >
              Make an Enquiry / Request Quote
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
