import React, { useState, useMemo } from 'react';
import { Search, ShoppingBag, MessageSquare, ArrowRight, Check, SlidersHorizontal } from 'lucide-react';
import { Product, WebsiteSettings } from '../types';
import { useCart } from '../context/CartContext';
import { formatWhatsAppPhone } from '../utils/phone';

interface ProductsPageProps {
  products: Product[];
  settings: WebsiteSettings;
  onNavigate: (view: string, param?: string) => void;
  onOpenEnquiry: (product?: Product | null) => void;
}

export const ProductsPage: React.FC<ProductsPageProps> = ({
  products,
  settings,
  onNavigate,
  onOpenEnquiry
}) => {
  const { addToCart } = useCart();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedStock, setSelectedStock] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'name'>('featured');

  const categories = [
    { id: 'all', label: 'All Products' },
    { id: 'catfish', label: 'African Catfish' },
    { id: 'tilapia', label: 'Nile Tilapia' },
    { id: 'fingerlings', label: 'Fingerlings & Juveniles' },
    { id: 'processed', label: 'Smoked & Dry Fish' },
    { id: 'feed', label: 'Floating Aquafeed' }
  ];

  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      if (!product.isPublished) return false;
      if (selectedCategory !== 'all' && product.category !== selectedCategory) return false;
      if (selectedStock !== 'all' && product.stockStatus !== selectedStock) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesName = product.name.toLowerCase().includes(q);
        const matchesSpecies = product.species.toLowerCase().includes(q);
        const matchesDesc = product.description.toLowerCase().includes(q);
        if (!matchesName && !matchesSpecies && !matchesDesc) return false;
      }
      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      return (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0);
    });
  }, [products, selectedCategory, selectedStock, searchQuery, sortBy]);

  const cleanWhatsApp = formatWhatsAppPhone(settings.whatsappNumber);

  const openProductWhatsApp = (p: Product) => {
    const text = `Hello ${settings.businessName}, I would like to check availability and order terms for: ${p.name} (${p.sizeRange}) priced at ${settings.currencySymbol}${p.price.toLocaleString()} / ${p.unit}.`;
    window.open(`https://wa.me/${cleanWhatsApp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Header */}
      <div className="border-b border-slate-200 pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-sky-800 uppercase tracking-wider mb-1">
            <span>Aquaculture Produce</span>
            <span aria-hidden="true">·</span>
            <span>Hatchery Certified</span>
          </div>
          <h1 className="text-3xl font-extrabold text-slate-900 font-display">
            Fish Products & Nursery Catalogue
          </h1>
          <p className="text-sm text-slate-600 mt-1 max-w-2xl">
            Live and fresh table fish, high-vitality Dutch strain fingerlings, kiln-dried smoked catfish, and balanced high-protein floating feed.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs text-slate-600">
          <span className="font-semibold text-slate-900 tabular-nums">{filteredProducts.length}</span> products matching criteria
        </div>
      </div>

      {/* Filter Bar & Controls */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs space-y-4">
        
        {/* Category Tabs (Segmented Control - Allowed by frontend-design guidelines) */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3 py-1.5 font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                selectedCategory === cat.id
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Search, Stock & Sort Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 pt-1 border-t border-slate-100">
          <div className="sm:col-span-6 relative">
            <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search by name, species (e.g. Clarias, Tilapia), or size..."
              className="w-full pl-9 pr-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:border-sky-600"
            />
          </div>

          <div className="sm:col-span-3">
            <select
              value={selectedStock}
              onChange={e => setSelectedStock(e.target.value)}
              className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:border-sky-600 bg-white"
            >
              <option value="all">All Availability States</option>
              <option value="available">In Stock Only</option>
              <option value="low_stock">Limited Stock</option>
              <option value="out_of_stock">Out of Stock</option>
            </select>
          </div>

          <div className="sm:col-span-3">
            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value as any)}
              className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:border-sky-600 bg-white"
            >
              <option value="featured">Featured First</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="name">Name: A to Z</option>
            </select>
          </div>
        </div>
      </div>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="py-20 text-center space-y-3 bg-white rounded-xl border border-slate-200">
          <p className="text-base font-semibold text-slate-800">No products found matching your search.</p>
          <p className="text-xs text-slate-500">Try clearing filters or search terms.</p>
          <button
            onClick={() => {
              setSelectedCategory('all');
              setSelectedStock('all');
              setSearchQuery('');
            }}
            className="px-4 py-2 text-xs font-semibold bg-slate-900 text-white rounded-lg hover:bg-slate-800"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map(product => (
            <div
              key={product.id}
              className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between group"
            >
              <div>
                {/* Image */}
                <div
                  className="aspect-4/3 bg-slate-100 overflow-hidden relative cursor-pointer"
                  onClick={() => onNavigate('product-detail', product.id)}
                >
                  <img
                    src={product.images[0] || '/src/assets/images/product_catfish_fresh_1791630312114.jpg'}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-300"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Details */}
                <div className="p-5 space-y-3">
                  {/* Clean unboxed metadata (anti-slop) */}
                  <div className="flex items-center gap-2 text-[11px] text-slate-500">
                    <span className="font-medium text-slate-700 capitalize">{product.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="italic">{product.species}</span>
                    <span aria-hidden="true">·</span>
                    <span className={product.stockStatus === 'available' ? 'text-emerald-700 font-semibold' : 'text-amber-700 font-semibold'}>
                      {product.stockStatus === 'available' ? 'Available' : 'Low Stock'}
                    </span>
                  </div>

                  <h3
                    onClick={() => onNavigate('product-detail', product.id)}
                    className="text-base font-bold text-slate-900 cursor-pointer hover:text-sky-700 transition-colors font-display"
                  >
                    {product.name}
                  </h3>

                  <p className="text-xs text-slate-600 line-clamp-2">
                    {product.description}
                  </p>

                  <div className="text-xs text-slate-500 pt-1 border-t border-slate-100">
                    <span>Size Range: </span>
                    <strong className="text-slate-800">{product.sizeRange}</strong>
                    <span className="mx-1.5" aria-hidden="true">·</span>
                    <span>Min Order: </span>
                    <strong className="text-slate-800">{product.minOrderQty} {product.unit}</strong>
                  </div>
                </div>
              </div>

              {/* Pricing & Actions */}
              <div className="p-5 pt-0">
                <div className="pt-3 border-t border-slate-100 flex items-baseline justify-between mb-3">
                  <div>
                    <span className="text-lg font-extrabold text-slate-900 tabular-nums">
                      {product.priceType === 'fixed'
                        ? `${settings.currencySymbol}${product.price.toLocaleString()}`
                        : 'Quote Pricing'}
                    </span>
                    <span className="text-xs text-slate-500 ml-1">
                      / {product.unit}
                    </span>
                  </div>
                  <button
                    onClick={() => openProductWhatsApp(product)}
                    className="text-xs text-emerald-700 hover:text-emerald-800 font-medium inline-flex items-center gap-1"
                    title="Enquire on WhatsApp"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>WhatsApp</span>
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => addToCart(product, product.minOrderQty)}
                    className="py-2.5 px-3 text-xs font-semibold bg-slate-900 hover:bg-sky-900 text-white rounded-lg transition-colors flex items-center justify-center gap-1.5 truncate"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>Add to Basket</span>
                  </button>
                  <button
                    onClick={() => onOpenEnquiry(product)}
                    className="py-2.5 px-3 text-xs font-medium border border-slate-300 hover:bg-slate-50 text-slate-800 rounded-lg transition-colors truncate"
                  >
                    Enquire / Quote
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Need custom bulk order banner */}
      <div className="bg-sky-50 border border-sky-100 rounded-xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h4 className="text-sm font-bold text-sky-950 font-display">Need Custom Commercial Volume or Scheduled Off-Take?</h4>
          <p className="text-xs text-sky-800 mt-0.5">
            We supply regular multi-ton harvests for processing companies, hotel restaurants, and export aggregators.
          </p>
        </div>
        <button
          onClick={() => onOpenEnquiry(null)}
          className="px-5 py-2.5 bg-sky-800 hover:bg-sky-900 text-white text-xs font-semibold rounded-lg shrink-0 transition-colors"
        >
          Request Bulk Contract Terms
        </button>
      </div>

    </div>
  );
};
