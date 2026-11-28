import React, { useState } from 'react';
import { CheckCircle2, AlertCircle, ArrowLeft, Send, MessageSquare } from 'lucide-react';
import { Service, WebsiteSettings } from '../types';
import { api } from '../services/api';
import { formatWhatsAppPhone } from '../utils/phone';

interface ServiceRequestPageProps {
  services: Service[];
  preselectedService?: Service | null;
  settings: WebsiteSettings;
  onNavigate: (view: string, param?: string) => void;
}

export const ServiceRequestPage: React.FC<ServiceRequestPageProps> = ({
  services,
  preselectedService,
  settings,
  onNavigate
}) => {
  const [selectedServiceId, setSelectedServiceId] = useState<string>(
    preselectedService ? preselectedService.id : services[0]?.id || ''
  );
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [location, setLocation] = useState('');
  const [farmCapacity, setFarmCapacity] = useState('');
  const [pondType, setPondType] = useState('concrete');
  const [preferredDate, setPreferredDate] = useState('');
  const [budget, setBudget] = useState('');
  const [description, setDescription] = useState('');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [referenceCode, setReferenceCode] = useState<string | null>(null);

  const selectedService = services.find(s => s.id === selectedServiceId);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim() || !description.trim()) {
      setError('Please provide your full name, phone number, and a description of your project.');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const payload = {
        fullName: fullName.trim(),
        phone: phone.trim(),
        email: email.trim() || undefined,
        location: location.trim() || 'Nigeria',
        serviceId: selectedServiceId,
        serviceName: selectedService ? selectedService.name : 'Aquaculture Service',
        farmSizeOrCapacity: farmCapacity.trim() || 'Not specified',
        pondType,
        preferredDate: preferredDate || 'Flexible',
        budget: budget.trim() || undefined,
        projectDescription: description.trim()
      };

      const res = await api.submitServiceRequest(payload);
      setReferenceCode(res.referenceNumber);
    } catch (err: any) {
      setError(err.message || 'Submission failed. Please check network connection.');
    } finally {
      setLoading(false);
    }
  };

  const handleWhatsAppChat = () => {
    const clean = formatWhatsAppPhone(settings.whatsappNumber);
    const serviceName = selectedService ? selectedService.name : 'Aquaculture Service';
    const text = `Hello ${settings.businessName}, I submitted a service request for ${serviceName}. Reference: ${referenceCode || 'Direct'}. Name: ${fullName}. Location: ${location}.`;
    window.open(`https://wa.me/${clean}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Back button */}
      <div>
        <button
          onClick={() => onNavigate('services')}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Aquaculture Services</span>
        </button>
      </div>

      <div className="border-b border-slate-200 pb-5">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-display">
          Aquaculture Service Request & Quotation Form
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 mt-1">
          Tell us about your farm layout, intended fish capacity, or training requirements. Our senior agronomists will review and reach out within 24 hours.
        </p>
      </div>

      {referenceCode ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center space-y-4 shadow-sm">
          <CheckCircle2 className="w-14 h-14 text-emerald-600 mx-auto" />
          <h2 className="text-xl font-bold text-slate-900 font-display">
            Service Request Successfully Logged!
          </h2>
          <p className="text-xs text-slate-600 max-w-md mx-auto">
            Your project enquiry has been registered in our database under tracking code:
          </p>
          <div className="inline-block px-5 py-2.5 bg-sky-50 border border-sky-200 text-sky-950 font-mono font-bold text-lg rounded-xl">
            {referenceCode}
          </div>
          <p className="text-xs text-slate-500 max-w-md mx-auto leading-relaxed">
            Our engineering team will assess your site requirements and contact you via phone or WhatsApp to schedule a site inspection or provide a bill of quantities (BOQ).
          </p>
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              onClick={handleWhatsAppChat}
              className="py-2.5 px-5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold rounded-lg flex items-center justify-center gap-2 transition-colors"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Discuss Project on WhatsApp</span>
            </button>
            <button
              onClick={() => onNavigate('services')}
              className="py-2.5 px-5 border border-slate-300 text-slate-700 hover:bg-slate-50 text-xs font-medium rounded-lg transition-colors"
            >
              Return to Services
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6 shadow-xs">
          {error && (
            <div className="p-3.5 bg-rose-50 border border-rose-200 text-rose-700 rounded-lg flex items-start gap-2.5 text-xs">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {/* Service Selector */}
          <div>
            <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider mb-2">
              Select Requested Aquaculture Service <span className="text-rose-500">*</span>
            </label>
            <select
              value={selectedServiceId}
              onChange={e => setSelectedServiceId(e.target.value)}
              className="w-full px-3.5 py-2.5 text-xs border border-slate-300 rounded-lg focus:outline-none focus:border-sky-600 bg-white"
            >
              {services.map(s => (
                <option key={s.id} value={s.id}>
                  {s.name} ({s.category})
                </option>
              ))}
            </select>
          </div>

          {/* Contact Details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Full Name <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                required
                value={fullName}
                onChange={e => setFullName(e.target.value)}
                placeholder="e.g. Engr. Tunde Adeleke"
                className="w-full px-3.5 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:border-sky-600"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Phone / WhatsApp Number <span className="text-rose-500">*</span>
              </label>
              <input
                type="tel"
                required
                value={phone}
                onChange={e => setPhone(e.target.value)}
                placeholder="e.g. +234 803 123 4567"
                className="w-full px-3.5 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:border-sky-600"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Email Address (Optional)
              </label>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="e.g. tunde@adeleke-farms.ng"
                className="w-full px-3.5 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:border-sky-600"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Farm Location / Project Site <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                required
                value={location}
                onChange={e => setLocation(e.target.value)}
                placeholder="e.g. Epe, Lagos or Sagamu, Ogun State"
                className="w-full px-3.5 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:border-sky-600"
              />
            </div>
          </div>

          {/* Farm Technical Specs */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-slate-100">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Pond System Type
              </label>
              <select
                value={pondType}
                onChange={e => setPondType(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:border-sky-600 bg-white"
              >
                <option value="concrete">Reinforced Concrete Ponds</option>
                <option value="tarpaulin">HDPE / Tarpaulin Tank System</option>
                <option value="earthen">Commercial Earthen Ponds</option>
                <option value="recirculating">Recirculating RAS Nursery</option>
                <option value="new_site">Greenfield Site / Undecided</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Intended Fish Capacity / Size
              </label>
              <input
                type="text"
                value={farmCapacity}
                onChange={e => setFarmCapacity(e.target.value)}
                placeholder="e.g. 20,000 fish target / 2 plots"
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:border-sky-600"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Estimated Project Budget
              </label>
              <input
                type="text"
                value={budget}
                onChange={e => setBudget(e.target.value)}
                placeholder="e.g. ₦1.5M – ₦3.5M"
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:border-sky-600"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">
              Preferred Start Date / Timeline
            </label>
            <input
              type="date"
              value={preferredDate}
              onChange={e => setPreferredDate(e.target.value)}
              className="w-full sm:w-60 px-3.5 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:border-sky-600"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">
              Project Description & Requirements <span className="text-rose-500">*</span>
            </label>
            <textarea
              required
              rows={4}
              value={description}
              onChange={e => setDescription(e.target.value)}
              placeholder="Describe your site status (is borehole drilled? is land cleared?), water source, timeline, and exact deliverables needed..."
              className="w-full px-3.5 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:border-sky-600"
            />
          </div>

          <div className="pt-2">
            <button
              type="submit"
              disabled={loading}
              className="w-full sm:w-auto px-8 py-3 bg-slate-900 hover:bg-sky-900 text-white font-semibold text-xs rounded-lg transition-colors flex items-center justify-center gap-2 shadow-xs disabled:opacity-50"
            >
              <Send className="w-3.5 h-3.5" />
              <span>{loading ? 'Submitting Request...' : 'Submit Service Request & Generate Reference'}</span>
            </button>
          </div>
        </form>
      )}

    </div>
  );
};
