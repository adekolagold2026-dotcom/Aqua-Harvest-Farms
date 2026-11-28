import React, { useState } from 'react';
import { X, CheckCircle2, AlertCircle, Send, MessageSquare } from 'lucide-react';
import { api } from '../services/api';
import { Product, Service, WebsiteSettings } from '../types';
import { formatWhatsAppPhone } from '../utils/phone';

interface EnquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  targetProduct?: Product | null;
  targetService?: Service | null;
  settings: WebsiteSettings;
}

export const EnquiryModal: React.FC<EnquiryModalProps> = ({
  isOpen,
  onClose,
  targetProduct,
  targetService,
  settings
}) => {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [companyOrFarm, setCompanyOrFarm] = useState('');
  const [quantity, setQuantity] = useState('');
  const [location, setLocation] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [message, setMessage] = useState('');
  const [contactMethod, setContactMethod] = useState<'whatsapp' | 'phone' | 'email'>('whatsapp');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successRef, setSuccessRef] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim()) {
      setError('Please provide your full name and reachable phone number.');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const payload = {
        fullName: fullName.trim(),
        phone: phone.trim(),
        email: email.trim() || undefined,
        companyOrFarm: companyOrFarm.trim() || undefined,
        enquiryType: targetProduct ? ('product' as const) : targetService ? ('service' as const) : ('general' as const),
        productId: targetProduct?.id,
        productName: targetProduct?.name,
        serviceId: targetService?.id,
        serviceName: targetService?.name,
        quantityRequired: quantity.trim() || undefined,
        preferredDate: preferredDate || undefined,
        location: location.trim() || 'Nigeria',
        message: message.trim() || `Inquiry regarding ${targetProduct?.name || targetService?.name || 'fish farm supply'}`,
        preferredContactMethod: contactMethod
      };

      const result = await api.submitEnquiry(payload);
      setSuccessRef(result.referenceNumber);
    } catch (err: any) {
      setError(err.message || 'Submission failed. Please check network connection.');
    } finally {
      setLoading(false);
    }
  };

  const handleWhatsAppRedirect = () => {
    const clean = formatWhatsAppPhone(settings.whatsappNumber);
    const title = targetProduct ? targetProduct.name : targetService ? targetService.name : 'Fish Farming';
    const text = `Hello ${settings.businessName}, I would like to enquire about ${title}. My Name is ${fullName || 'a customer'} from ${location || 'Nigeria'}. Reference: ${successRef || 'Direct'}.`;
    window.open(`https://wa.me/${clean}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
      {/* Backdrop */}
      <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs" onClick={onClose} />

      <div className="relative bg-white rounded-2xl shadow-2xl max-w-lg w-full max-h-[90vh] flex flex-col z-10 border border-slate-200 overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between">
          <div>
            <h3 className="text-base font-semibold font-display">
              {targetProduct ? `Enquire: ${targetProduct.name}` : targetService ? `Request: ${targetService.name}` : 'Product & Supply Enquiry'}
            </h3>
            <p className="text-xs text-slate-300">
              Get direct farm availability, price verification, and delivery terms.
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1 rounded-lg transition-colors"
            aria-label="Close dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto">
          {successRef ? (
            <div className="py-6 text-center space-y-4">
              <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
              <div className="space-y-1">
                <h4 className="text-lg font-bold text-slate-900">Enquiry Successfully Logged!</h4>
                <p className="text-sm text-slate-600">
                  Your official reference number is:
                </p>
                <div className="inline-block px-4 py-2 bg-sky-50 border border-sky-200 text-sky-900 font-mono font-bold text-base rounded-lg my-2">
                  {successRef}
                </div>
              </div>
              <p className="text-xs text-slate-500 max-w-sm mx-auto leading-relaxed">
                Our farm sales manager has received your submission. We will contact you via your preferred method ({contactMethod.toUpperCase()}).
              </p>
              <div className="pt-2 flex flex-col sm:flex-row gap-2">
                <button
                  onClick={handleWhatsAppRedirect}
                  className="flex-1 py-2.5 px-4 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold rounded-lg flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Chat With Desk on WhatsApp Now</span>
                </button>
                <button
                  onClick={onClose}
                  className="py-2.5 px-4 border border-slate-300 text-slate-700 hover:bg-slate-50 text-xs font-medium rounded-lg transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              {error && (
                <div className="p-3 bg-rose-50 border border-rose-200 text-rose-700 rounded-lg flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{error}</span>
                </div>
              )}

              {/* Target info preview */}
              {targetProduct && (
                <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 flex items-center justify-between text-xs text-slate-700">
                  <div>
                    <span className="font-semibold">{targetProduct.name}</span>
                    <div className="text-[11px] text-slate-500">
                      Species: {targetProduct.species} · Min: {targetProduct.minOrderQty} {targetProduct.unit}
                    </div>
                  </div>
                  <div className="font-semibold text-slate-900">
                    {targetProduct.priceType === 'fixed'
                      ? `${settings.currencySymbol}${targetProduct.price.toLocaleString()} / ${targetProduct.unit}`
                      : 'Quote Based'}
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 font-medium mb-1">
                    Full Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={e => setFullName(e.target.value)}
                    placeholder="e.g. Adeyemi Adeleke"
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs focus:ring-1 focus:ring-sky-600 focus:border-sky-600"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-medium mb-1">
                    Phone / WhatsApp Number <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={e => setPhone(e.target.value)}
                    placeholder="e.g. +234 803 123 4567"
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs focus:ring-1 focus:ring-sky-600 focus:border-sky-600"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 font-medium mb-1">
                    Email Address (Optional)
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="e.g. farmer@example.com"
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs focus:ring-1 focus:ring-sky-600 focus:border-sky-600"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-medium mb-1">
                    Farm / Restaurant / Company Name
                  </label>
                  <input
                    type="text"
                    value={companyOrFarm}
                    onChange={e => setCompanyOrFarm(e.target.value)}
                    placeholder="e.g. Oasis Foods Ltd"
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs focus:ring-1 focus:ring-sky-600 focus:border-sky-600"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 font-medium mb-1">
                    Quantity Required
                  </label>
                  <input
                    type="text"
                    value={quantity}
                    onChange={e => setQuantity(e.target.value)}
                    placeholder={targetProduct ? `e.g. 100 ${targetProduct.unit}` : 'e.g. 5,000 fingerlings / 200kg'}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs focus:ring-1 focus:ring-sky-600 focus:border-sky-600"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-medium mb-1">
                    Delivery Location / City
                  </label>
                  <input
                    type="text"
                    value={location}
                    onChange={e => setLocation(e.target.value)}
                    placeholder="e.g. Ikeja, Lagos or Farm Pickup"
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs focus:ring-1 focus:ring-sky-600 focus:border-sky-600"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-700 font-medium mb-1">
                  Preferred Delivery / Collection Date
                </label>
                <input
                  type="date"
                  value={preferredDate}
                  onChange={e => setPreferredDate(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs focus:ring-1 focus:ring-sky-600 focus:border-sky-600"
                />
              </div>

              <div>
                <label className="block text-slate-700 font-medium mb-1">
                  Additional Details or Questions
                </label>
                <textarea
                  rows={3}
                  value={message}
                  onChange={e => setMessage(e.target.value)}
                  placeholder="Mention any specific requirements, sizing preferences, or water conditions..."
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs focus:ring-1 focus:ring-sky-600 focus:border-sky-600"
                />
              </div>

              <div>
                <label className="block text-slate-700 font-medium mb-1">
                  Preferred Contact Channel
                </label>
                <div className="grid grid-cols-3 gap-2">
                  <label className={`border rounded-lg p-2 flex items-center justify-center gap-1.5 cursor-pointer text-[11px] ${contactMethod === 'whatsapp' ? 'border-emerald-600 bg-emerald-50 text-emerald-900 font-semibold' : 'border-slate-200 text-slate-700'}`}>
                    <input
                      type="radio"
                      name="contactMethod"
                      value="whatsapp"
                      checked={contactMethod === 'whatsapp'}
                      onChange={() => setContactMethod('whatsapp')}
                      className="sr-only"
                    />
                    <span>WhatsApp</span>
                  </label>
                  <label className={`border rounded-lg p-2 flex items-center justify-center gap-1.5 cursor-pointer text-[11px] ${contactMethod === 'phone' ? 'border-sky-600 bg-sky-50 text-sky-900 font-semibold' : 'border-slate-200 text-slate-700'}`}>
                    <input
                      type="radio"
                      name="contactMethod"
                      value="phone"
                      checked={contactMethod === 'phone'}
                      onChange={() => setContactMethod('phone')}
                      className="sr-only"
                    />
                    <span>Phone Call</span>
                  </label>
                  <label className={`border rounded-lg p-2 flex items-center justify-center gap-1.5 cursor-pointer text-[11px] ${contactMethod === 'email' ? 'border-sky-600 bg-sky-50 text-sky-900 font-semibold' : 'border-slate-200 text-slate-700'}`}>
                    <input
                      type="radio"
                      name="contactMethod"
                      value="email"
                      checked={contactMethod === 'email'}
                      onChange={() => setContactMethod('email')}
                      className="sr-only"
                    />
                    <span>Email</span>
                  </label>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-2.5 px-4 bg-slate-900 hover:bg-sky-900 text-white font-semibold rounded-lg text-xs flex items-center justify-center gap-2 transition-colors disabled:opacity-50"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{loading ? 'Submitting Enquiry...' : 'Submit Enquiry & Get Reference'}</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
