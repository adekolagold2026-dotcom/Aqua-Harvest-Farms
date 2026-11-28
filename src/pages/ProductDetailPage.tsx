import React, { useState } from 'react';
import { ArrowLeft, ShoppingBag, MessageSquare, Check, Truck, ShieldCheck, HelpCircle } from 'lucide-react';
import { Product, WebsiteSettings } from '../types';
import { useCart } from '../context/CartContext';
import { formatWhatsAppPhone } from '../utils/phone';

interface ProductDetailPageProps {
  productId: string;
  products: Product[];
  settings: WebsiteSettings;
  onNavigate: (view: string, param?: string) => void;
  onOpenEnquiry: (product?: Product | null) => void;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({
  productId,
  products,
  settings,
  onNavigate,
  onOpenEnquiry
}) => {
  const { addToCart } = useCart();
  const product = products.find(p => p.id === productId);

  const [quantity, setQuantity] = useState<number>(() => {
    return product ? product.minOrderQty : 1;
  });

  if (!product) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-4">
        <p className="text-lg font-semibold text-slate-800">Product not found.</p>
        <button
          onClick={() => onNavigate('products')}
          className="px-4 py-2 bg-slate-900 text-white rounded-lg text-xs font-semibold"
        >
          Return to Catalogue
        </button>
      </div>
    );
  }

  const cleanWhatsApp = formatWhatsAppPhone(settings.whatsappNumber);

  const openWhatsAppEnquiry = () => {
    const text = `Hello ${settings.businessName}, I would like to enquire about purchasing: ${product.name} (Quantity: ${quantity} ${product.unit}). What is the current availability and delivery timeline?`;
    window.open(`https://wa.me/${cleanWhatsApp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
  };

  const lineTotal = quantity * (product.price || 0);

  const relatedProducts = products
    .filter(p => p.id !== product.id && p.category === product.category)
    .slice(0, 3);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      
      {/* Back button */}
      <div>
        <button
          onClick={() => onNavigate('products')}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Products Catalogue</span>
        </button>
      </div>

      {/* Main product purchase module (Split layout following e-commerce reference) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Left Column: Media Gallery */}
        <div className="lg:col-span-7 space-y-4">
          <div className="aspect-4/3 rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 shadow-xs">
            <img
              src={product.images[0] || '/src/assets/images/product_catfish_fresh_1791630312114.jpg'}
              alt={product.name}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Biosecurity & Quality Badges */}
          <div className="grid grid-cols-2 gap-4 pt-2">
            <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs font-bold text-slate-900">Disease-Free Stock</h4>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  Dewormed and certified free of fungal and parasitic blights.
                </p>
              </div>
            </div>

            <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 flex items-start gap-3">
              <Truck className="w-5 h-5 text-sky-600 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs font-bold text-slate-900">Oxygen-Packed Transport</h4>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  Guaranteed live survival for inter-state and local logistics.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Contiguous Purchase Module */}
        <div className="lg:col-span-5 space-y-6">
          <div>
            {/* Metadata (Clean unboxed text) */}
            <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
              <span className="capitalize font-medium text-slate-700">{product.category}</span>
              <span aria-hidden="true">·</span>
              <span className="italic">{product.species}</span>
              <span aria-hidden="true">·</span>
              <span className={product.stockStatus === 'available' ? 'text-emerald-700 font-semibold' : 'text-amber-700 font-semibold'}>
                {product.stockStatus === 'available' ? 'In Stock' : 'Low Stock'}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-display">
              {product.name}
            </h1>

            <p className="text-xs text-slate-600 mt-2 leading-relaxed">
              {product.description}
            </p>
          </div>

          {/* Pricing Box */}
          <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
            <div className="flex items-baseline justify-between">
              <div>
                <span className="text-xs text-slate-500 block">Unit Price:</span>
                <span className="text-2xl font-black text-slate-900 tabular-nums font-display">
                  {product.priceType === 'fixed'
                    ? `${settings.currencySymbol}${product.price.toLocaleString()}`
                    : 'Quote Based'}
                </span>
                <span className="text-xs text-slate-500 ml-1">/ {product.unit}</span>
              </div>
              <div className="text-right text-xs text-slate-500">
                <span>Minimum Order:</span>
                <div className="font-bold text-slate-900 tabular-nums">
                  {product.minOrderQty} {product.unit}
                </div>
              </div>
            </div>

            {/* Quantity Stepper */}
            <div className="pt-3 border-t border-slate-200">
              <label className="block text-xs font-semibold text-slate-700 mb-2">
                Order Quantity:
              </label>
              <div className="flex items-center gap-3">
                <div className="flex items-center border border-slate-300 rounded-lg bg-white overflow-hidden">
                  <button
                    onClick={() => setQuantity(Math.max(product.minOrderQty, quantity - (product.minOrderQty >= 100 ? 500 : 1)))}
                    className="px-3 py-2 text-slate-600 hover:bg-slate-100 font-bold text-sm"
                  >
                    -
                  </button>
                  <input
                    type="number"
                    min={product.minOrderQty}
                    value={quantity}
                    onChange={e => setQuantity(Math.max(product.minOrderQty, parseInt(e.target.value) || product.minOrderQty))}
                    className="w-20 text-center text-xs font-bold py-2 focus:outline-none tabular-nums"
                  />
                  <button
                    onClick={() => setQuantity(quantity + (product.minOrderQty >= 100 ? 500 : 1))}
                    className="px-3 py-2 text-slate-600 hover:bg-slate-100 font-bold text-sm"
                  >
                    +
                  </button>
                </div>
                <span className="text-xs text-slate-500 font-medium">
                  {product.unit}
                </span>

                {product.priceType === 'fixed' && (
                  <div className="ml-auto text-right">
                    <span className="text-[11px] text-slate-500 block">Estimated Total:</span>
                    <span className="text-base font-extrabold text-slate-950 tabular-nums">
                      {settings.currencySymbol}{lineTotal.toLocaleString()}
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Action buttons */}
            <div className="space-y-2.5 pt-2">
              <button
                onClick={() => addToCart(product, quantity)}
                className="w-full py-3 px-4 bg-slate-900 hover:bg-sky-900 text-white font-semibold text-xs rounded-lg transition-colors flex items-center justify-center gap-2 shadow-sm"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Add {quantity} {product.unit} to Basket</span>
              </button>

              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => onOpenEnquiry(product)}
                  className="w-full py-2.5 px-3 border border-slate-300 hover:bg-white text-slate-800 font-semibold text-xs rounded-lg transition-colors"
                >
                  Request Official Quote
                </button>
                <button
                  onClick={openWhatsAppEnquiry}
                  className="w-full py-2.5 px-3 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs rounded-lg transition-colors flex items-center justify-center gap-1.5"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>WhatsApp Inquiry</span>
                </button>
              </div>
            </div>
          </div>

          {/* Specifications list */}
          <div className="border-t border-slate-200 pt-5 space-y-3">
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
              Product Specifications & Details
            </h3>
            <ul className="space-y-2 text-xs text-slate-600">
              <li className="flex items-start gap-2">
                <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span><strong>Size / Weight Range:</strong> {product.sizeRange}</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span><strong>Aquaculture Species:</strong> {product.species}</span>
              </li>
              {product.specifications.map((spec, i) => (
                <li key={i} className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{spec}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Delivery Note */}
          <div className="p-4 rounded-xl bg-sky-50/60 border border-sky-100 text-xs text-sky-900 space-y-1">
            <div className="font-semibold">Delivery & Collection Policy:</div>
            <p className="text-slate-600 leading-relaxed">
              {product.deliveryInfo}
            </p>
          </div>

        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div className="pt-12 border-t border-slate-200 space-y-6">
          <h3 className="text-lg font-bold text-slate-900 font-display">
            Related Stock & Products
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {relatedProducts.map(rel => (
              <div
                key={rel.id}
                onClick={() => {
                  onNavigate('product-detail', rel.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="bg-white rounded-xl border border-slate-200 p-4 hover:shadow-md transition-shadow cursor-pointer flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="aspect-4/3 rounded-lg overflow-hidden bg-slate-100">
                    <img
                      src={rel.images[0]}
                      alt={rel.name}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <h4 className="text-xs font-bold text-slate-900 line-clamp-1">{rel.name}</h4>
                  <p className="text-[11px] text-slate-500">{rel.sizeRange}</p>
                </div>
                <div className="pt-3 mt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-900 tabular-nums">
                    {settings.currencySymbol}{rel.price.toLocaleString()} / {rel.unit}
                  </span>
                  <span className="text-sky-700 font-semibold">View</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
};
