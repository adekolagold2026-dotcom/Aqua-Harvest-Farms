import React from 'react';
import { ArrowRight, MessageSquare, Check, ShieldCheck, Waves, Award, Truck, ChevronRight } from 'lucide-react';
import { Product, Service, WebsiteSettings, Testimonial } from '../types';
import { useCart } from '../context/CartContext';
import { formatWhatsAppPhone } from '../utils/phone';

interface HomePageProps {
  settings: WebsiteSettings;
  products: Product[];
  services: Service[];
  testimonials: Testimonial[];
  onNavigate: (view: string, param?: string) => void;
  onOpenEnquiry: (product?: Product | null, service?: Service | null) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  settings,
  products,
  services,
  testimonials,
  onNavigate,
  onOpenEnquiry
}) => {
  const { addToCart } = useCart();
  const featuredProducts = products.filter(p => p.isFeatured).slice(0, 4);

  const cleanWhatsAppPhone = formatWhatsAppPhone(settings.whatsappNumber);

  const openWhatsAppGeneral = () => {
    const text = `Hello ${settings.businessName}, I would like to inquire about your fish products, fingerlings, and farm setup services.`;
    window.open(`https://wa.me/${cleanWhatsAppPhone}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="space-y-20 pb-20">
      
      {/* 1. Hero Section */}
      <section className="relative bg-slate-900 text-white overflow-hidden min-h-[580px] flex items-center">
        {/* Background Image with Scrim Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="/src/assets/images/hero_golden_fish_pond_1792236669262.jpg"
            alt={`${settings.businessName || 'Flying Tesla Car'} Commercial Pond`}
            className="w-full h-full object-cover object-center brightness-70"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/60 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="max-w-2xl space-y-6">
            
            {/* Clean typography kicker (No pills) */}
            <div className="flex items-center gap-2 text-xs font-semibold text-sky-400 tracking-wider uppercase">
              <span>Commercial Aquaculture</span>
              <span aria-hidden="true">·</span>
              <span>Hatchery Facility</span>
              <span aria-hidden="true">·</span>
              <span>Farm Engineering</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight font-display text-white leading-tight text-balance">
              {settings.heroHeadline || 'Quality Fish. Sustainable Farming. Reliable Supply.'}
            </h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl">
              {settings.heroDescription || 'From high-vitality fingerlings and table-size African catfish to modern pond construction and farm setup consultancy across Nigeria.'}
            </p>

            {/* CTAs */}
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                onClick={() => onNavigate('products')}
                className="px-6 py-3.5 bg-sky-600 hover:bg-sky-500 text-white font-semibold text-sm rounded-lg transition-colors flex items-center gap-2 shadow-lg hover:shadow-sky-600/30 whitespace-nowrap shrink-0"
              >
                <span>Explore Products</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => onOpenEnquiry(null, null)}
                className="px-6 py-3.5 bg-white/10 hover:bg-white/20 text-white backdrop-blur-xs font-semibold text-sm rounded-lg border border-white/20 transition-colors whitespace-nowrap shrink-0"
              >
                Make an Enquiry
              </button>

              <button
                onClick={openWhatsAppGeneral}
                className="px-5 py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm rounded-lg transition-colors flex items-center gap-2 whitespace-nowrap shrink-0"
              >
                <MessageSquare className="w-4 h-4" />
                <span>WhatsApp Desk</span>
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* KPI Proof Strip (Below Hero Split) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 sm:-mt-12 relative z-20">
        <div className="bg-white rounded-xl shadow-lg border border-slate-200/80 p-6 grid grid-cols-2 lg:grid-cols-4 gap-6 text-center divide-y lg:divide-y-0 lg:divide-x divide-slate-100">
          <div className="pt-2 lg:pt-0">
            <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-display tabular-nums">
              150,000+
            </div>
            <p className="text-xs text-slate-500 mt-1 font-medium">Fish in Active Production</p>
          </div>
          <div className="pt-2 lg:pt-0">
            <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-display tabular-nums">
              &gt; 95%
            </div>
            <p className="text-xs text-slate-500 mt-1 font-medium">Fingerlings Survival Rate</p>
          </div>
          <div className="pt-4 lg:pt-0">
            <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-display tabular-nums">
              60+
            </div>
            <p className="text-xs text-slate-500 mt-1 font-medium">Ponds & Farms Constructed</p>
          </div>
          <div className="pt-4 lg:pt-0">
            <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-display tabular-nums">
              24/7
            </div>
            <p className="text-xs text-slate-500 mt-1 font-medium">Logistics & Oxygen Transport</p>
          </div>
        </div>
      </section>

      {/* 2. About Preview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-5">
            <div className="text-xs font-semibold text-sky-800 uppercase tracking-wider">
              About Our Aquaculture Hub
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-display text-balance">
              Sustainable Fish Farming Rooted in Technical Precision
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              {settings.aboutStory}
            </p>
            <div className="space-y-3 pt-2">
              <div className="flex items-start gap-3 text-xs text-slate-700">
                <Check className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                <span><strong>Pedigree Dutch Broodstock:</strong> Fast growth to 1.2kg+ in under 5 months with optimum feed conversion.</span>
              </div>
              <div className="flex items-start gap-3 text-xs text-slate-700">
                <Check className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                <span><strong>Clean Water Ecosystem:</strong> Continuous aeration and bio-filtered recirculation tanks eliminating off-flavors.</span>
              </div>
              <div className="flex items-start gap-3 text-xs text-slate-700">
                <Check className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                <span><strong>Oxygen-Packed Transit:</strong> Guaranteed live delivery of fingerlings across South-West and nationwide hubs.</span>
              </div>
            </div>
            <div className="pt-3">
              <button
                onClick={() => onNavigate('about')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-700 hover:text-sky-900 transition-colors"
              >
                <span>Read Full Farm Story & Facilities</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="relative">
            <div className="aspect-4/3 rounded-xl overflow-hidden shadow-lg border border-slate-200">
              <img
                src="/src/assets/images/golden_farm_facilities_1792238052565.jpg"
                alt={`${settings.businessName || 'Flying Tesla Car'} commercial raceway ponds and facilities`}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Featured Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 pb-4 border-b border-slate-200">
          <div>
            <div className="text-xs font-semibold text-sky-800 uppercase tracking-wider mb-1">
              Fresh Harvest & Nursery
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-display">
              Featured Fish Products
            </h2>
          </div>
          <button
            onClick={() => onNavigate('products')}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-700 hover:text-sky-900 transition-colors shrink-0"
          >
            <span>View All Products</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map(product => (
            <div
              key={product.id}
              className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md transition-shadow flex flex-col group"
            >
              {/* Product Image */}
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

              {/* Card Body */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  {/* Clean unboxed metadata */}
                  <div className="flex items-center gap-2 text-[11px] text-slate-500 mb-1.5">
                    <span className="capitalize">{product.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className={product.stockStatus === 'available' ? 'text-emerald-700 font-medium' : 'text-amber-700'}>
                      {product.stockStatus === 'available' ? 'In Stock' : 'Limited Stock'}
                    </span>
                  </div>

                  <h3
                    onClick={() => onNavigate('product-detail', product.id)}
                    className="text-sm font-bold text-slate-900 line-clamp-2 cursor-pointer hover:text-sky-700 transition-colors"
                  >
                    {product.name}
                  </h3>

                  <p className="text-xs text-slate-500 mt-1 line-clamp-2">
                    {product.sizeRange}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-100">
                  <div className="flex items-baseline justify-between mb-3">
                    <span className="text-base font-bold text-slate-900 tabular-nums">
                      {product.priceType === 'fixed'
                        ? `${settings.currencySymbol}${product.price.toLocaleString()}`
                        : 'Quote Based'}
                    </span>
                    <span className="text-xs text-slate-500">
                      / {product.unit}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => addToCart(product, product.minOrderQty)}
                      className="w-full py-2 px-2 text-center text-xs font-semibold bg-slate-900 hover:bg-sky-900 text-white rounded-lg transition-colors truncate"
                    >
                      Add to Basket
                    </button>
                    <button
                      onClick={() => onOpenEnquiry(product, null)}
                      className="w-full py-2 px-2 text-center text-xs font-medium border border-slate-300 hover:bg-slate-50 text-slate-700 rounded-lg transition-colors truncate"
                    >
                      Enquire
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Aquaculture Services Preview */}
      <section className="bg-slate-900 text-white py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <div className="text-xs font-semibold text-sky-400 uppercase tracking-wider mb-2">
              Engineering & Advisory
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold font-display">
              Professional Aquaculture Services
            </h2>
            <p className="text-sm text-slate-400 mt-2 leading-relaxed">
              We guide farm owners from greenfield site selection through pond excavation, plumbing, and profitable farm management.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.slice(0, 3).map(service => (
              <div
                key={service.id}
                className="bg-slate-950/80 rounded-xl border border-slate-800 p-6 flex flex-col justify-between hover:border-slate-700 transition-colors"
              >
                <div className="space-y-4">
                  <div className="aspect-16/9 rounded-lg overflow-hidden bg-slate-900">
                    <img
                      src={service.image}
                      alt={service.name}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <h3 className="text-base font-bold text-white font-display">
                    {service.name}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed line-clamp-3">
                    {service.description}
                  </p>
                  <ul className="space-y-1.5 pt-2">
                    {service.benefits.slice(0, 2).map((b, i) => (
                      <li key={i} className="text-xs text-slate-300 flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-emerald-400 mt-0.5 shrink-0" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-6 mt-6 border-t border-slate-800/80 flex items-center justify-between">
                  <span className="text-xs text-sky-400 font-medium">
                    {service.startingPrice ? `From ${settings.currencySymbol}${service.startingPrice.toLocaleString()}` : 'Custom Quote'}
                  </span>
                  <button
                    onClick={() => onOpenEnquiry(null, service)}
                    className="text-xs font-semibold text-white bg-slate-800 hover:bg-sky-700 px-3 py-1.5 rounded-lg transition-colors"
                  >
                    Request Service
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center pt-10">
            <button
              onClick={() => onNavigate('services')}
              className="inline-flex items-center gap-2 text-xs font-semibold text-sky-400 hover:text-sky-300 transition-colors"
            >
              <span>Explore All Aquaculture Setup & Training Services</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 5. Why Choose Us */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="text-xs font-semibold text-sky-800 uppercase tracking-wider mb-2">
            The {settings.businessName || 'Flying Tesla Car'} Standard
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-display">
            Why Commercial Buyers & Farmers Trust Us
          </h2>
          <p className="text-sm text-slate-600 mt-2">
            Verified agricultural standards designed to protect your investment and ensure wholesome protein on every plate.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs space-y-3">
            <div className="w-10 h-10 rounded-lg bg-sky-50 text-sky-700 flex items-center justify-center">
              <Award className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-slate-900">Certified Broodstock Genetics</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              We exclusively breed from imported and line-tested Dutch Clarias broodstocks. Our fingerlings grow vigorously with minimal shooter aggression.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs space-y-3">
            <div className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-slate-900">Zero Antibiotics & Hormone Abuse</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              We prioritize biosecurity, water disinfection, and balanced probiotics over chemical suppression, producing safe fish suitable for hotel standards.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs space-y-3">
            <div className="w-10 h-10 rounded-lg bg-indigo-50 text-indigo-700 flex items-center justify-center">
              <Truck className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-slate-900">Oxygen-Packed Inter-State Logistics</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Every fingerling batch is purged, graded, and sealed in medical-grade oxygen containers guaranteeing 24-hour transit safety across Nigeria.
            </p>
          </div>
        </div>
      </section>

      {/* 6. How It Works (Customer Journey) */}
      <section className="bg-slate-100/70 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-display">
              Simple 4-Step Order & Advisory Flow
            </h2>
            <p className="text-xs text-slate-600 mt-1">
              Seamless journey from enquiry to farm-gate pickup or on-site delivery.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs space-y-2">
              <div className="text-xs font-mono font-bold text-sky-700">01. Select Products</div>
              <h4 className="text-sm font-bold text-slate-900">Browse Fish & Feed</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Review available fish sizes, fingerlings batches, or required engineering services.
              </p>
            </div>

            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs space-y-2">
              <div className="text-xs font-mono font-bold text-sky-700">02. Submit Request</div>
              <h4 className="text-sm font-bold text-slate-900">Instant Quotation or Bag</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Submit an enquiry with your required volume or add products to your basket for checkout.
              </p>
            </div>

            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs space-y-2">
              <div className="text-xs font-mono font-bold text-sky-700">03. Confirmation</div>
              <h4 className="text-sm font-bold text-slate-900">Stock & Date Verification</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Our farm sales desk contacts you via WhatsApp or phone to confirm harvest timing and transport.
              </p>
            </div>

            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs space-y-2">
              <div className="text-xs font-mono font-bold text-sky-700">04. Dispatch / Pickup</div>
              <h4 className="text-sm font-bold text-slate-900">Live Delivery</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Receive live aerated transit or collect at our farm gate with calibrated digital weigh-in.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Testimonials */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 pb-4 border-b border-slate-200">
          <div>
            <div className="text-xs font-semibold text-sky-800 uppercase tracking-wider mb-1">
              Client Feedback
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-display">
              What Commercial Farmers & Chefs Say
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map(item => (
            <div
              key={item.id}
              className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs flex flex-col justify-between"
            >
              <p className="text-xs text-slate-700 leading-relaxed italic mb-6">
                "{item.content}"
              </p>
              <div className="pt-4 border-t border-slate-100">
                <div className="font-bold text-xs text-slate-900">{item.clientName}</div>
                <div className="text-[11px] text-slate-500">{item.clientRole} · {item.farmOrLocation}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 8. Call to Action */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-sky-900 via-slate-900 to-slate-950 text-white rounded-2xl p-8 sm:p-12 shadow-xl flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-3 max-w-xl text-center md:text-left">
            <h3 className="text-2xl sm:text-3xl font-extrabold font-display">
              Ready to Stock Your Ponds or Secure Wholesale Supply?
            </h3>
            <p className="text-xs sm:text-sm text-slate-300">
              Speak with our hatchery agronomists today for advice on stocking ratios, pond construction, or immediate table-size harvests.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
            <button
              onClick={() => onOpenEnquiry(null, null)}
              className="px-6 py-3 bg-white text-slate-900 hover:bg-slate-100 font-semibold text-xs rounded-lg transition-colors shadow-sm whitespace-nowrap"
            >
              Request a Quotation
            </button>
            <button
              onClick={openWhatsAppGeneral}
              className="px-5 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs rounded-lg transition-colors flex items-center gap-2 whitespace-nowrap"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Chat on WhatsApp</span>
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};
