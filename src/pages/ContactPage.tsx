import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, MessageSquare, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { WebsiteSettings } from '../types';
import { api } from '../services/api';
import { formatWhatsAppPhone } from '../utils/phone';

interface ContactPageProps {
  settings: WebsiteSettings;
  onNavigate: (view: string, param?: string) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ settings, onNavigate }) => {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [location, setLocation] = useState('');
  const [enquiryType, setEnquiryType] = useState<'product' | 'service' | 'general' | 'bulk_supply'>('general');
  const [message, setMessage] = useState('');
  const [preferredContact, setPreferredContact] = useState<'whatsapp' | 'phone' | 'email'>('whatsapp');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [reference, setReference] = useState<string | null>(null);

  const cleanWhatsApp = formatWhatsAppPhone(settings.whatsappNumber);

  const openDirectWhatsApp = () => {
    const text = `Hello ${settings.businessName}, I would like to make an inquiry regarding your fish farming services.`;
    window.open(`https://wa.me/${cleanWhatsApp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim() || !message.trim()) {
      setError('Please provide your name, phone number, and enquiry details.');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await api.submitEnquiry({
        fullName: fullName.trim(),
        phone: phone.trim(),
        email: email.trim() || undefined,
        location: location.trim() || 'Nigeria',
        enquiryType,
        message: message.trim(),
        preferredContactMethod: preferredContact
      });
      setReference(res.referenceNumber);
    } catch (err: any) {
      setError(err.message || 'Failed to submit enquiry.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      
      {/* Header */}
      <div className="border-b border-slate-200 pb-6 max-w-3xl">
        <div className="flex items-center gap-2 text-xs font-semibold text-sky-800 uppercase tracking-wider mb-1">
          <span>Get In Touch</span>
          <span aria-hidden="true">·</span>
          <span>Farm Gate & Nursery Desk</span>
        </div>
        <h1 className="text-3xl font-extrabold text-slate-900 font-display">
          Contact Our Farm Team
        </h1>
        <p className="text-sm text-slate-600 mt-2 leading-relaxed">
          Whether you need live table fish supply, 10,000 fingerlings for your next stocking cycle, or pond engineering consultancy, our desk is ready to assist.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Left Column: Contact Cards */}
        <div className="lg:col-span-5 space-y-6">
          
          <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-4 shadow-xs">
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
              Farm Headquarters & Locations
            </h3>

            <div className="space-y-4 text-xs text-slate-600">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-sky-700 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-slate-900 block">Farm Locations:</strong>
                  <span>{settings.farmAddress || settings.location}</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-sky-700 shrink-0" />
                <div>
                  <strong className="text-slate-900 block">Phone Desk:</strong>
                  <span>{settings.phone}</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-sky-700 shrink-0" />
                <div>
                  <strong className="text-slate-900 block">Email Address:</strong>
                  <span>{settings.email}</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-sky-700 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-slate-900 block">Operating Hours:</strong>
                  <span>{settings.operatingHours}</span>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={openDirectWhatsApp}
                className="w-full py-2.5 px-4 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs rounded-lg transition-colors flex items-center justify-center gap-2 shadow-xs"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Chat Instantly on WhatsApp Desk</span>
              </button>
            </div>
          </div>

          {/* Farm Visit Guidelines */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-2 text-xs">
            <h4 className="font-bold text-slate-900">Farm Gate Visit Guidelines</h4>
            <p className="text-slate-600 leading-relaxed">
              To preserve strict biosecurity in our breeding hatchery, farm gate visits for fingerling inspection or live harvest weigh-ins require prior booking via phone or the enquiry form.
            </p>
          </div>

        </div>

        {/* Right Column: Contact & Enquiry Form */}
        <div className="lg:col-span-7">
          <div className="bg-white rounded-xl border border-slate-200 p-6 sm:p-8 shadow-xs">
            <h2 className="text-lg font-bold text-slate-900 font-display mb-1">
              Send an Enquiry or Message
            </h2>
            <p className="text-xs text-slate-500 mb-6">
              Fill out this form to connect with our production or technical team.
            </p>

            {reference ? (
              <div className="py-8 text-center space-y-4">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                <h3 className="text-lg font-bold text-slate-900">Message Received!</h3>
                <p className="text-xs text-slate-600">
                  Your enquiry tracking reference is:
                </p>
                <div className="inline-block px-4 py-2 bg-sky-50 border border-sky-200 text-sky-950 font-mono font-bold text-sm rounded-lg">
                  {reference}
                </div>
                <p className="text-xs text-slate-500 max-w-sm mx-auto">
                  Our farm manager will contact you promptly.
                </p>
                <button
                  onClick={() => {
                    setReference(null);
                    setMessage('');
                  }}
                  className="px-4 py-2 bg-slate-900 text-white rounded-lg text-xs font-semibold"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                {error && (
                  <div className="p-3 bg-rose-50 border border-rose-200 text-rose-700 rounded-lg flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{error}</span>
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
                      placeholder="e.g. Babatunde Adeyemi"
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-sky-600"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-700 font-medium mb-1">
                      Phone Number <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={e => setPhone(e.target.value)}
                      placeholder="e.g. +234 803 123 4567"
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-sky-600"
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
                      placeholder="e.g. babatunde@example.com"
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-sky-600"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-700 font-medium mb-1">
                      Your City / Location
                    </label>
                    <input
                      type="text"
                      value={location}
                      onChange={e => setLocation(e.target.value)}
                      placeholder="e.g. Ikeja, Lagos"
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-sky-600"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-slate-700 font-medium mb-1">
                    Enquiry Subject / Type
                  </label>
                  <select
                    value={enquiryType}
                    onChange={e => setEnquiryType(e.target.value as any)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-sky-600 bg-white"
                  >
                    <option value="general">General Farm Question</option>
                    <option value="product">Fish Products & Stock Availability</option>
                    <option value="bulk_supply">Bulk Restaurant / Market Supply</option>
                    <option value="service">Aquaculture Pond Setup & Training</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-700 font-medium mb-1">
                    Your Message / Requirement <span className="text-rose-500">*</span>
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={message}
                    onChange={e => setMessage(e.target.value)}
                    placeholder="Specify fish quantities, expected date, or technical questions..."
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-sky-600"
                  />
                </div>

                <div>
                  <label className="block text-slate-700 font-medium mb-1">
                    Preferred Response Method
                  </label>
                  <div className="flex gap-4">
                    <label className="flex items-center gap-1.5 cursor-pointer text-slate-700">
                      <input
                        type="radio"
                        name="preferredContact"
                        value="whatsapp"
                        checked={preferredContact === 'whatsapp'}
                        onChange={() => setPreferredContact('whatsapp')}
                      />
                      <span>WhatsApp</span>
                    </label>
                    <label className="flex items-center gap-1.5 cursor-pointer text-slate-700">
                      <input
                        type="radio"
                        name="preferredContact"
                        value="phone"
                        checked={preferredContact === 'phone'}
                        onChange={() => setPreferredContact('phone')}
                      />
                      <span>Phone Call</span>
                    </label>
                    <label className="flex items-center gap-1.5 cursor-pointer text-slate-700">
                      <input
                        type="radio"
                        name="preferredContact"
                        value="email"
                        checked={preferredContact === 'email'}
                        onChange={() => setPreferredContact('email')}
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
                    <span>{loading ? 'Submitting...' : 'Send Message & Log Enquiry'}</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

      </div>

    </div>
  );
};
