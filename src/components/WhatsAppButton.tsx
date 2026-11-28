import React, { useState } from 'react';
import { MessageSquare, X, Send } from 'lucide-react';
import { WebsiteSettings } from '../types';
import { formatWhatsAppPhone } from '../utils/phone';

interface WhatsAppButtonProps {
  settings: WebsiteSettings;
}

export const WhatsAppButton: React.FC<WhatsAppButtonProps> = ({ settings }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [customMsg, setCustomMsg] = useState('');

  const cleanPhone = formatWhatsAppPhone(settings.whatsappNumber);

  const handleSend = (text?: string) => {
    const messageToSend = text || customMsg || `Hello ${settings.businessName}, I would like to enquire about your fish products and aquaculture services.`;
    const url = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(messageToSend)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    setIsOpen(false);
    setCustomMsg('');
  };

  const quickPrompts = [
    'Enquiring about live table catfish availability & prices',
    'Booking catfish fingerlings / juveniles for delivery',
    'Consulting on commercial fish pond construction',
    'Requesting wholesale restaurant supply quotation'
  ];

  return (
    <div className="fixed bottom-6 right-6 z-40">
      {/* Quick chat popup */}
      {isOpen && (
        <div className="absolute bottom-16 right-0 w-80 sm:w-96 bg-white rounded-xl shadow-2xl border border-slate-200 overflow-hidden mb-2 animate-in fade-in slide-in-from-bottom-2 duration-200">
          <div className="bg-emerald-700 text-white p-4 flex items-center justify-between">
            <div>
              <div className="font-semibold text-sm">Farm Sales & Hatchery Desk</div>
              <div className="text-xs text-emerald-100">{settings.businessName}</div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-white/80 hover:text-white p-1 rounded-md"
              aria-label="Close WhatsApp chat"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-4 space-y-3 bg-slate-50 text-xs">
            <p className="text-slate-600">
              Chat directly with our farm agronomist and hatchery managers on WhatsApp for instant pricing and delivery scheduling.
            </p>

            <div className="space-y-1.5 pt-1">
              <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">
                Quick Enquiries:
              </span>
              {quickPrompts.map((prompt, i) => (
                <button
                  key={i}
                  onClick={() => handleSend(prompt)}
                  className="w-full text-left p-2 rounded-lg bg-white border border-slate-200 hover:border-emerald-600 hover:bg-emerald-50/50 text-slate-700 transition-colors line-clamp-1"
                >
                  {prompt}
                </button>
              ))}
            </div>

            <div className="pt-2">
              <label htmlFor="wa-custom-msg" className="block text-[11px] font-semibold text-slate-500 mb-1">
                Or type custom message:
              </label>
              <div className="flex gap-2">
                <input
                  id="wa-custom-msg"
                  type="text"
                  value={customMsg}
                  onChange={e => setCustomMsg(e.target.value)}
                  placeholder="e.g. Need 500kg table fish in Lagos..."
                  className="flex-1 px-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:border-emerald-600 bg-white"
                  onKeyDown={e => {
                    if (e.key === 'Enter') handleSend();
                  }}
                />
                <button
                  onClick={() => handleSend()}
                  className="px-3 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg transition-colors flex items-center justify-center shrink-0"
                  aria-label="Send WhatsApp message"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main trigger button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2.5 px-4 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-medium text-xs rounded-full shadow-lg hover:shadow-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:ring-offset-2"
        aria-label="Chat on WhatsApp"
      >
        <MessageSquare className="w-4 h-4 shrink-0" />
        <span className="hidden sm:inline font-semibold tracking-wide">WhatsApp Desk</span>
      </button>
    </div>
  );
};
