import React from 'react';
import { Check, ArrowRight, MessageSquare, Clock, Wrench, Shield, Compass } from 'lucide-react';
import { Service, WebsiteSettings } from '../types';
import { formatWhatsAppPhone } from '../utils/phone';

interface ServicesPageProps {
  services: Service[];
  settings: WebsiteSettings;
  onNavigate: (view: string, param?: string) => void;
  onRequestService: (service: Service) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({
  services,
  settings,
  onNavigate,
  onRequestService
}) => {
  const cleanWhatsApp = formatWhatsAppPhone(settings.whatsappNumber);

  const openServiceWhatsApp = (s: Service) => {
    const text = `Hello ${settings.businessName}, I would like to request an estimate and schedule for your service: "${s.name}".`;
    window.open(`https://wa.me/${cleanWhatsApp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      
      {/* Header */}
      <div className="border-b border-slate-200 pb-6 max-w-3xl">
        <div className="flex items-center gap-2 text-xs font-semibold text-sky-800 uppercase tracking-wider mb-1">
          <span>Aquaculture Engineering</span>
          <span aria-hidden="true">·</span>
          <span>Hatchery Technical Support</span>
        </div>
        <h1 className="text-3xl font-extrabold text-slate-900 font-display">
          Aquaculture Services & Farm Setup
        </h1>
        <p className="text-sm text-slate-600 mt-2 leading-relaxed">
          From civil pond excavation, tarpaulin lining, and hydraulic aeration design to practical artificial breeding training and on-site water quality audits.
        </p>
      </div>

      {/* Services List */}
      <div className="space-y-10">
        {services.map((service, index) => (
          <div
            key={service.id}
            className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md transition-shadow grid grid-cols-1 lg:grid-cols-12"
          >
            {/* Image */}
            <div className="lg:col-span-5 bg-slate-100 min-h-[260px] relative">
              <img
                src={service.image}
                alt={service.name}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-4 left-4 bg-slate-900/80 backdrop-blur-xs text-white text-[11px] font-semibold px-2.5 py-1 rounded-md">
                {service.category}
              </div>
            </div>

            {/* Service Content */}
            <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h2 className="text-xl sm:text-2xl font-bold text-slate-900 font-display">
                    {service.name}
                  </h2>
                  <div className="text-sm font-extrabold text-sky-900 tabular-nums">
                    {service.startingPrice
                      ? `From ${settings.currencySymbol}${service.startingPrice.toLocaleString()}`
                      : 'Quotation Based'}
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {service.longDescription || service.description}
                </p>

                {/* Key Benefits */}
                <div className="space-y-2 pt-1">
                  <div className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                    Scope of Deliverables:
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {service.benefits.map((b, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs text-slate-700">
                        <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{b}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Duration note */}
                <div className="flex items-center gap-2 text-xs text-slate-500 pt-1">
                  <Clock className="w-3.5 h-3.5 text-slate-400" />
                  <span>Estimated timeline: <strong>{service.estimatedDuration}</strong></span>
                </div>
              </div>

              {/* Actions */}
              <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center gap-3">
                <button
                  onClick={() => onRequestService(service)}
                  className="px-5 py-2.5 bg-slate-900 hover:bg-sky-900 text-white font-semibold text-xs rounded-lg transition-colors flex items-center gap-2 shadow-xs"
                >
                  <span>Request This Service</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => openServiceWhatsApp(service)}
                  className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs rounded-lg transition-colors flex items-center gap-1.5"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>WhatsApp Consultant</span>
                </button>
              </div>

            </div>
          </div>
        ))}
      </div>

      {/* Advisory Banner */}
      <div className="bg-slate-900 text-white rounded-2xl p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <h3 className="text-xl font-bold font-display">Need a Customized Multi-Pond Project Assessment?</h3>
          <p className="text-xs text-slate-300 leading-relaxed">
            Send us your site coordinates or land dimensions. Our farm engineers evaluate soil stability, water availability, and pumping power before you dig.
          </p>
        </div>
        <button
          onClick={() => onNavigate('service-request')}
          className="px-6 py-3 bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-xs rounded-lg shrink-0 transition-colors"
        >
          Submit Full Project Request
        </button>
      </div>

    </div>
  );
};
