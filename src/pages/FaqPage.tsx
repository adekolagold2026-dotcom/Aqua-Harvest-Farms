import React, { useState } from 'react';
import { ChevronDown, Search, MessageSquare } from 'lucide-react';
import { FAQ, WebsiteSettings } from '../types';
import { formatWhatsAppPhone } from '../utils/phone';

interface FaqPageProps {
  faqs: FAQ[];
  settings: WebsiteSettings;
  onNavigate: (view: string, param?: string) => void;
  onOpenEnquiry: () => void;
}

export const FaqPage: React.FC<FaqPageProps> = ({ faqs, settings, onNavigate, onOpenEnquiry }) => {
  const [openId, setOpenId] = useState<string | null>(faqs[0]?.id || null);
  const [search, setSearch] = useState('');

  const toggle = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  const filteredFaqs = faqs.filter(f =>
    f.question.toLowerCase().includes(search.toLowerCase()) ||
    f.answer.toLowerCase().includes(search.toLowerCase())
  );

  const cleanWhatsApp = formatWhatsAppPhone(settings.whatsappNumber);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      
      <div className="border-b border-slate-200 pb-6 text-center max-w-2xl mx-auto">
        <div className="text-xs font-semibold text-sky-800 uppercase tracking-wider mb-1">
          Knowledge Base & Support
        </div>
        <h1 className="text-3xl font-extrabold text-slate-900 font-display">
          Frequently Asked Questions
        </h1>
        <p className="text-sm text-slate-600 mt-2">
          Find straightforward answers regarding fingerlings care, transit guarantees, pond construction, and payment terms.
        </p>

        {/* Search input */}
        <div className="mt-6 relative max-w-md mx-auto">
          <Search className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search questions (e.g. transport, survival, feed, minimum order)..."
            className="w-full pl-9 pr-4 py-2.5 text-xs border border-slate-300 rounded-xl focus:outline-none focus:border-sky-600 bg-white"
          />
        </div>
      </div>

      {/* Accordion */}
      <div className="space-y-3">
        {filteredFaqs.map(faq => {
          const isOpen = openId === faq.id;
          return (
            <div
              key={faq.id}
              className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs transition-colors"
            >
              <button
                onClick={() => toggle(faq.id)}
                className="w-full p-4 text-left flex items-center justify-between gap-4 font-semibold text-sm text-slate-900 hover:text-sky-700 transition-colors"
              >
                <span>{faq.question}</span>
                <ChevronDown
                  className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-200 ${
                    isOpen ? 'transform rotate-180 text-sky-700' : ''
                  }`}
                />
              </button>
              {isOpen && (
                <div className="px-4 pb-5 pt-1 text-xs text-slate-600 leading-relaxed border-t border-slate-100 bg-slate-50/50">
                  {faq.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Still have questions */}
      <div className="bg-slate-100 rounded-2xl p-6 sm:p-8 text-center space-y-3">
        <h3 className="text-base font-bold text-slate-900">Have a Question Not Answered Here?</h3>
        <p className="text-xs text-slate-600 max-w-md mx-auto">
          Our aquaculture consultants are available to help you plan stocking densities, water testing, or pond building.
        </p>
        <div className="pt-2 flex flex-wrap justify-center gap-3">
          <button
            onClick={() => {
              const text = `Hello ${settings.businessName}, I have a question regarding fish farming that was not on your FAQ page.`;
              window.open(`https://wa.me/${cleanWhatsApp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
            }}
            className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold rounded-lg flex items-center gap-1.5 transition-colors"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Ask via WhatsApp</span>
          </button>
          <button
            onClick={onOpenEnquiry}
            className="px-4 py-2 bg-slate-900 hover:bg-sky-900 text-white text-xs font-semibold rounded-lg transition-colors"
          >
            Submit an Enquiry Form
          </button>
        </div>
      </div>

    </div>
  );
};
