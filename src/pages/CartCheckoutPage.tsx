import React, { useState } from 'react';
import { ShoppingBag, ArrowLeft, CheckCircle2, AlertCircle, Truck, Building2, CreditCard, Send, ShieldCheck, Copy, Check } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { WebsiteSettings, Order } from '../types';
import { api } from '../services/api';
import { formatWhatsAppPhone } from '../utils/phone';

interface CartCheckoutPageProps {
  settings: WebsiteSettings;
  onNavigate: (view: string, param?: string) => void;
}

export const CartCheckoutPage: React.FC<CartCheckoutPageProps> = ({ settings, onNavigate }) => {
  const { items, subtotal, updateQuantity, removeFromCart, clearCart } = useCart();

  // Mode: "quote" (Option A) vs "checkout" (Option B)
  const isOnlineCheckoutAllowed = settings.enableOnlineCheckout;
  const [purchaseMode, setPurchaseMode] = useState<'checkout' | 'quote'>(
    isOnlineCheckoutAllowed ? 'checkout' : 'quote'
  );

  const [deliveryType, setDeliveryType] = useState<'delivery' | 'farm_pickup'>('delivery');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [deliveryState, setDeliveryState] = useState('Lagos');
  const [customerNotes, setCustomerNotes] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'bank_transfer' | 'paystack' | 'flutterwave' | 'quotation_request'>(
    purchaseMode === 'quote' ? 'quotation_request' : 'bank_transfer'
  );

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [completedOrder, setCompletedOrder] = useState<Order | null>(null);
  const [copiedBank, setCopiedBank] = useState(false);

  const deliveryFee = deliveryType === 'farm_pickup' ? 0 : 5000;
  const totalAmount = subtotal + deliveryFee;

  const handleCopyAccount = () => {
    navigator.clipboard.writeText(settings.bankAccountNumber);
    setCopiedBank(true);
    setTimeout(() => setCopiedBank(false), 2500);
  };

  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !customerPhone.trim()) {
      setError('Please provide your customer name and contact phone number.');
      return;
    }
    if (deliveryType === 'delivery' && !deliveryAddress.trim()) {
      setError('Please provide delivery address details.');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const orderPayload = {
        customerName: customerName.trim(),
        customerPhone: customerPhone.trim(),
        customerEmail: customerEmail.trim() || undefined,
        deliveryType,
        deliveryAddress: deliveryType === 'delivery' ? deliveryAddress.trim() : 'Farm Gate Collection Station',
        deliveryState: deliveryType === 'delivery' ? deliveryState : undefined,
        orderType: purchaseMode === 'quote' ? ('enquiry_quote' as const) : ('online_order' as const),
        items: items.map(i => ({
          productId: i.productId,
          productName: i.productName,
          unit: i.unit,
          quantity: i.quantity,
          unitPrice: i.unitPrice,
          subtotal: i.subtotal
        })),
        paymentMethod: purchaseMode === 'quote' ? 'quotation_request' : paymentMethod,
        customerNotes: customerNotes.trim() || undefined
      };

      const result = await api.submitOrder(orderPayload);
      setCompletedOrder(result.order);
      clearCart();
    } catch (err: any) {
      setError(err.message || 'Failed to submit order. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (completedOrder) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 space-y-8">
        <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm text-center space-y-4">
          <CheckCircle2 className="w-16 h-16 text-emerald-600 mx-auto" />
          <h1 className="text-2xl font-bold text-slate-900 font-display">
            {completedOrder.orderType === 'enquiry_quote'
              ? 'Quotation Request Confirmed!'
              : 'Order Logged Successfully!'}
          </h1>
          <p className="text-xs text-slate-600">
            Official Reference ID:
          </p>
          <div className="inline-block px-5 py-2.5 bg-slate-900 text-white font-mono font-bold text-lg rounded-xl">
            {completedOrder.id}
          </div>

          <div className="text-left bg-slate-50 p-6 rounded-xl border border-slate-200 space-y-3 text-xs max-w-lg mx-auto">
            <div className="flex justify-between border-b border-slate-200 pb-2">
              <span className="text-slate-500">Customer:</span>
              <strong className="text-slate-900">{completedOrder.customerName} ({completedOrder.customerPhone})</strong>
            </div>
            <div className="flex justify-between border-b border-slate-200 pb-2">
              <span className="text-slate-500">Fulfillment Mode:</span>
              <strong className="text-slate-900">{completedOrder.deliveryType === 'delivery' ? 'Transport Delivery' : 'Farm Gate Pickup'}</strong>
            </div>
            <div className="flex justify-between border-b border-slate-200 pb-2">
              <span className="text-slate-500">Total Amount:</span>
              <strong className="text-slate-950 font-bold text-sm tabular-nums">
                {settings.currencySymbol}{completedOrder.totalAmount.toLocaleString()}
              </strong>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Payment Status:</span>
              <span className="font-semibold text-sky-800">{completedOrder.paymentStatus}</span>
            </div>
          </div>

          {completedOrder.paymentMethod === 'bank_transfer' && (
            <div className="p-5 bg-sky-50 border border-sky-200 rounded-xl max-w-lg mx-auto text-left space-y-2 text-xs">
              <div className="font-bold text-sky-950">Official Farm Bank Account Details:</div>
              <div className="text-slate-700">Bank: <strong>{settings.bankName}</strong></div>
              <div className="text-slate-700">Account Name: <strong>{settings.bankAccountName}</strong></div>
              <div className="flex items-center justify-between text-slate-900">
                <span>Account Number: <strong className="font-mono text-sm">{settings.bankAccountNumber}</strong></span>
                <button
                  onClick={handleCopyAccount}
                  className="px-2.5 py-1 text-[11px] font-semibold bg-white border border-slate-300 rounded hover:bg-slate-50 flex items-center gap-1"
                >
                  {copiedBank ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                  <span>{copiedBank ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
              <p className="text-[11px] text-slate-500 pt-1">
                Please transfer the total amount and send payment proof to our WhatsApp desk along with order reference <strong>{completedOrder.id}</strong>.
              </p>
            </div>
          )}

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              onClick={() => {
                const clean = formatWhatsAppPhone(settings.whatsappNumber);
                const text = `Hello ${settings.businessName}, I placed Order ${completedOrder.id} for ${settings.currencySymbol}${completedOrder.totalAmount.toLocaleString()}. Please confirm dispatch.`;
                window.open(`https://wa.me/${clean}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
              }}
              className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs rounded-lg transition-colors"
            >
              Confirm on WhatsApp Desk
            </button>
            <button
              onClick={() => onNavigate('products')}
              className="px-5 py-2.5 border border-slate-300 text-slate-700 hover:bg-slate-50 text-xs font-medium rounded-lg transition-colors"
            >
              Continue Browsing Products
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-24 text-center space-y-4">
        <ShoppingBag className="w-14 h-14 text-slate-300 mx-auto" />
        <h2 className="text-xl font-bold text-slate-900 font-display">Your Basket is Empty</h2>
        <p className="text-xs text-slate-500">
          Select table-size catfish, fingerlings batches, or aquafeed from our catalogue to place an order or request a quote.
        </p>
        <button
          onClick={() => onNavigate('products')}
          className="px-5 py-2.5 bg-slate-900 hover:bg-sky-900 text-white text-xs font-semibold rounded-lg transition-colors"
        >
          View Fish Products
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      <div>
        <button
          onClick={() => onNavigate('products')}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Products</span>
        </button>
      </div>

      <div className="border-b border-slate-200 pb-4">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-display">
          Checkout & Quotation Request
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 mt-1">
          Review your items, choose between an official invoice quotation or direct checkout.
        </p>
      </div>

      <form onSubmit={handleSubmitOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Col: Customer & Fulfillment Info */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Mode Switcher */}
          {isOnlineCheckoutAllowed && (
            <div className="bg-slate-100 p-1.5 rounded-xl flex items-center gap-1 text-xs font-semibold">
              <button
                type="button"
                onClick={() => {
                  setPurchaseMode('checkout');
                  setPaymentMethod('bank_transfer');
                }}
                className={`flex-1 py-2 text-center rounded-lg transition-all ${
                  purchaseMode === 'checkout'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Option B: Direct Online Order & Transfer
              </button>
              <button
                type="button"
                onClick={() => {
                  setPurchaseMode('quote');
                  setPaymentMethod('quotation_request');
                }}
                className={`flex-1 py-2 text-center rounded-lg transition-all ${
                  purchaseMode === 'quote'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Option A: Request Price Quotation
              </button>
            </div>
          )}

          {/* Customer Details Card */}
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs space-y-4">
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
              1. Customer Information
            </h3>

            {error && (
              <div className="p-3 bg-rose-50 border border-rose-200 text-rose-700 text-xs rounded-lg flex items-start gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div>
                <label className="block text-slate-700 font-medium mb-1">
                  Full Name <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={e => setCustomerName(e.target.value)}
                  placeholder="e.g. Chief Adeleke"
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-sky-600"
                />
              </div>
              <div>
                <label className="block text-slate-700 font-medium mb-1">
                  Phone / WhatsApp <span className="text-rose-500">*</span>
                </label>
                <input
                  type="tel"
                  required
                  value={customerPhone}
                  onChange={e => setCustomerPhone(e.target.value)}
                  placeholder="e.g. +234 803 123 4567"
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-sky-600"
                />
              </div>
            </div>

            <div className="text-xs">
              <label className="block text-slate-700 font-medium mb-1">
                Email Address (Optional)
              </label>
              <input
                type="email"
                value={customerEmail}
                onChange={e => setCustomerEmail(e.target.value)}
                placeholder="e.g. adeleke@farms.ng"
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-sky-600"
              />
            </div>
          </div>

          {/* Delivery & Collection Card */}
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs space-y-4">
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
              2. Fulfillment Option
            </h3>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <label className={`p-3 rounded-lg border flex flex-col justify-between cursor-pointer ${
                deliveryType === 'delivery'
                  ? 'border-sky-700 bg-sky-50/50'
                  : 'border-slate-200 bg-white'
              }`}>
                <div className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="deliveryType"
                    checked={deliveryType === 'delivery'}
                    onChange={() => setDeliveryType('delivery')}
                    className="sr-only"
                  />
                  <Truck className="w-4 h-4 text-sky-700 shrink-0" />
                  <span className="font-bold text-slate-900">Transport Delivery</span>
                </div>
                <span className="text-[11px] text-slate-500 mt-2">
                  Oxygen-bagged or tank truck delivery to your farm or doorstep.
                </span>
              </label>

              <label className={`p-3 rounded-lg border flex flex-col justify-between cursor-pointer ${
                deliveryType === 'farm_pickup'
                  ? 'border-sky-700 bg-sky-50/50'
                  : 'border-slate-200 bg-white'
              }`}>
                <div className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="deliveryType"
                    checked={deliveryType === 'farm_pickup'}
                    onChange={() => setDeliveryType('farm_pickup')}
                    className="sr-only"
                  />
                  <Building2 className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span className="font-bold text-slate-900">Farm Gate Pickup</span>
                </div>
                <span className="text-[11px] text-slate-500 mt-2">
                  Zero delivery fee. Digital scale weigh-in at our farm hub.
                </span>
              </label>
            </div>

            {deliveryType === 'delivery' && (
              <div className="space-y-3 pt-2 text-xs">
                <div>
                  <label className="block text-slate-700 font-medium mb-1">
                    Destination State
                  </label>
                  <select
                    value={deliveryState}
                    onChange={e => setDeliveryState(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-sky-600 bg-white"
                  >
                    <option value="Lagos">Lagos State</option>
                    <option value="Ogun">Ogun State</option>
                    <option value="Oyo">Oyo State (Ibadan)</option>
                    <option value="Osun">Osun State</option>
                    <option value="Ondo">Ondo State</option>
                    <option value="Edo">Edo State</option>
                    <option value="Abuja">FCT Abuja</option>
                    <option value="Other">Other Nationwide Hub</option>
                  </select>
                </div>
                <div>
                  <label className="block text-slate-700 font-medium mb-1">
                    Full Delivery Address / Landmark <span className="text-rose-500">*</span>
                  </label>
                  <textarea
                    rows={2}
                    required={deliveryType === 'delivery'}
                    value={deliveryAddress}
                    onChange={e => setDeliveryAddress(e.target.value)}
                    placeholder="Enter street name, area, and nearest prominent landmark..."
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-sky-600"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Payment Method Card */}
          {purchaseMode === 'checkout' && (
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs space-y-4">
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
                3. Payment Selection
              </h3>

              <div className="space-y-2 text-xs">
                <label className={`p-3 rounded-lg border flex items-center justify-between cursor-pointer ${
                  paymentMethod === 'bank_transfer' ? 'border-sky-700 bg-sky-50/50' : 'border-slate-200'
                }`}>
                  <div className="flex items-center gap-2.5">
                    <input
                      type="radio"
                      name="paymentMethod"
                      checked={paymentMethod === 'bank_transfer'}
                      onChange={() => setPaymentMethod('bank_transfer')}
                      className="sr-only"
                    />
                    <Building2 className="w-4 h-4 text-sky-800" />
                    <div>
                      <div className="font-bold text-slate-900">Direct Corporate Bank Transfer</div>
                      <div className="text-[11px] text-slate-500">{settings.bankName} · {settings.bankAccountNumber}</div>
                    </div>
                  </div>
                  <span className="text-[11px] text-sky-800 font-semibold">Recommended</span>
                </label>

                <label className={`p-3 rounded-lg border flex items-center justify-between cursor-pointer ${
                  paymentMethod === 'paystack' ? 'border-sky-700 bg-sky-50/50' : 'border-slate-200'
                }`}>
                  <div className="flex items-center gap-2.5">
                    <input
                      type="radio"
                      name="paymentMethod"
                      checked={paymentMethod === 'paystack'}
                      onChange={() => setPaymentMethod('paystack')}
                      className="sr-only"
                    />
                    <CreditCard className="w-4 h-4 text-emerald-800" />
                    <div>
                      <div className="font-bold text-slate-900">Paystack / Cards / USSD</div>
                      <div className="text-[11px] text-slate-500">Instant Nigerian debit card & bank checkout</div>
                    </div>
                  </div>
                </label>
              </div>
            </div>
          )}

          {/* Special Notes */}
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs space-y-2 text-xs">
            <label className="block text-slate-700 font-medium">
              Order Notes / Preferred Harvest Schedule (Optional)
            </label>
            <textarea
              rows={2}
              value={customerNotes}
              onChange={e => setCustomerNotes(e.target.value)}
              placeholder="e.g. Please deliver early morning before pond temperatures rise..."
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-sky-600"
            />
          </div>

        </div>

        {/* Right Col: Itemized Summary & Order Button */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs space-y-4">
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
              Basket Summary ({items.length} items)
            </h3>

            <div className="divide-y divide-slate-100 text-xs">
              {items.map(item => (
                <div key={item.productId} className="py-3 flex items-start justify-between gap-2">
                  <div className="flex-1">
                    <div className="font-semibold text-slate-900">{item.productName}</div>
                    <div className="text-slate-500 text-[11px] mt-0.5">
                      {item.quantity} {item.unit} × {settings.currencySymbol}{item.unitPrice.toLocaleString()}
                    </div>
                  </div>
                  <div className="text-right font-bold text-slate-900 tabular-nums">
                    {settings.currencySymbol}{item.subtotal.toLocaleString()}
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-3 border-t border-slate-200 space-y-2 text-xs">
              <div className="flex justify-between text-slate-600">
                <span>Subtotal:</span>
                <span className="font-semibold text-slate-900 tabular-nums">
                  {settings.currencySymbol}{subtotal.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Transport / Packaging:</span>
                <span className="font-semibold text-slate-900 tabular-nums">
                  {deliveryType === 'farm_pickup' ? 'Free (Pickup)' : `${settings.currencySymbol}${deliveryFee.toLocaleString()}`}
                </span>
              </div>
              <div className="pt-2 border-t border-slate-200 flex justify-between text-sm font-bold text-slate-950">
                <span>Estimated Total:</span>
                <span className="text-base tabular-nums">
                  {settings.currencySymbol}{totalAmount.toLocaleString()}
                </span>
              </div>
            </div>

            <div className="pt-4">
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 px-4 bg-slate-900 hover:bg-sky-900 text-white font-semibold text-xs rounded-lg transition-colors flex items-center justify-center gap-2 shadow-sm disabled:opacity-50"
              >
                <Send className="w-3.5 h-3.5" />
                <span>
                  {loading
                    ? 'Processing...'
                    : purchaseMode === 'quote'
                    ? 'Submit Formal Quotation Request'
                    : 'Place Order & Complete Checkout'}
                </span>
              </button>
            </div>

            <div className="text-[11px] text-slate-500 text-center flex items-center justify-center gap-1.5 pt-2">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>Bio-secure handling & verified digital weigh-in guaranteed</span>
            </div>
          </div>
        </div>

      </form>
    </div>
  );
};
