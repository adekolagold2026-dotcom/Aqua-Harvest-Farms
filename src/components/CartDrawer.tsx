import React from 'react';
import { X, Trash2, ArrowRight, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { WebsiteSettings } from '../types';

interface CartDrawerProps {
  settings: WebsiteSettings;
  onProceedToCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({ settings, onProceedToCheckout }) => {
  const { items, updateQuantity, removeFromCart, clearCart, isCartOpen, setIsCartOpen, subtotal } = useCart();

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs transition-opacity"
        onClick={() => setIsCartOpen(false)}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col">
          {/* Header */}
          <div className="px-6 py-5 border-b border-slate-200 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <ShoppingBag className="w-5 h-5 text-sky-700" />
              <h2 className="text-base font-semibold text-slate-900 font-display">
                Order & Quotation Basket
              </h2>
            </div>
            <button
              onClick={() => setIsCartOpen(false)}
              className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 transition-colors"
              aria-label="Close basket"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body items */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {items.length === 0 ? (
              <div className="py-16 text-center space-y-3">
                <ShoppingBag className="w-12 h-12 text-slate-300 mx-auto" />
                <p className="text-sm font-medium text-slate-700">Your basket is currently empty.</p>
                <p className="text-xs text-slate-500 max-w-xs mx-auto">
                  Browse our fish catalogue to select table-size fish, fingerlings, or high-protein feed.
                </p>
              </div>
            ) : (
              <div className="divide-y divide-slate-100">
                {items.map(item => (
                  <div key={item.productId} className="py-3.5 flex items-start justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-medium text-slate-900 truncate">
                        {item.productName}
                      </h4>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {settings.currencySymbol}{item.unitPrice.toLocaleString()} / {item.unit}
                      </p>

                      {/* Quantity stepper */}
                      <div className="flex items-center gap-2 mt-2">
                        <button
                          onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                          className="w-7 h-7 rounded border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-100 font-semibold text-sm"
                        >
                          -
                        </button>
                        <span className="text-xs font-semibold px-2 tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                          className="w-7 h-7 rounded border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-100 font-semibold text-sm"
                        >
                          +
                        </button>
                        <span className="text-xs text-slate-500 pl-1">
                          {item.unit}
                        </span>
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <div className="text-sm font-semibold text-slate-900 tabular-nums">
                        {settings.currencySymbol}{item.subtotal.toLocaleString()}
                      </div>
                      <button
                        onClick={() => removeFromCart(item.productId)}
                        className="text-slate-400 hover:text-rose-600 p-1 mt-2 rounded transition-colors inline-flex"
                        aria-label="Remove item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer & Checkout actions */}
          {items.length > 0 && (
            <div className="p-6 border-t border-slate-200 bg-slate-50 space-y-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-600">Estimated Total:</span>
                <span className="text-lg font-bold text-slate-950 tabular-nums">
                  {settings.currencySymbol}{subtotal.toLocaleString()}
                </span>
              </div>
              <p className="text-xs text-slate-500">
                You can submit this as an inquiry for wholesale volume pricing or proceed directly through checkout.
              </p>

              <div className="space-y-2">
                <button
                  onClick={() => {
                    setIsCartOpen(false);
                    onProceedToCheckout();
                  }}
                  className="w-full py-3 px-4 bg-slate-900 hover:bg-sky-900 text-white font-medium text-sm rounded-lg flex items-center justify-center gap-2 transition-colors shadow-sm"
                >
                  <span>Proceed to Checkout / Quotation</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={clearCart}
                  className="w-full py-2 text-xs text-slate-500 hover:text-rose-600 transition-colors text-center"
                >
                  Clear basket
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
