import React from 'react';
import { ShieldCheck, Waves, Users, CheckCircle, ArrowRight } from 'lucide-react';
import { WebsiteSettings } from '../types';

interface AboutPageProps {
  settings: WebsiteSettings;
  onNavigate: (view: string, param?: string) => void;
  onOpenEnquiry: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ settings, onNavigate, onOpenEnquiry }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16">
      
      {/* Header */}
      <div className="border-b border-slate-200 pb-8 max-w-3xl">
        <div className="flex items-center gap-2 text-xs font-semibold text-sky-800 uppercase tracking-wider mb-2">
          <span>Our Story & Mission</span>
          <span aria-hidden="true">·</span>
          <span>Responsible Aquaculture</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-display">
          Building Africa's Next-Generation Sustainable Fish Farming Ecosystem
        </h1>
        <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
          {settings.aboutMission}
        </p>
      </div>

      {/* Facilities & Photography Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        <div className="space-y-4">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 font-display">
            From Humble Ponds to Modern Bio-Secure Hatchery
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            {settings.aboutStory}
          </p>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            {settings.aboutPhilosophy}
          </p>
          <div className="pt-2 grid grid-cols-2 gap-4">
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl">
              <div className="text-2xl font-black text-slate-900 tabular-nums font-display">
                150,000+
              </div>
              <div className="text-xs text-slate-500 mt-0.5">Fish Capacity Across Facilities</div>
            </div>
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl">
              <div className="text-2xl font-black text-slate-900 tabular-nums font-display">
                100%
              </div>
              <div className="text-xs text-slate-500 mt-0.5">Hormone-Free Table Harvest</div>
            </div>
          </div>
        </div>

        <div className="aspect-4/3 rounded-2xl overflow-hidden shadow-md border border-slate-200">
          <img
            src="/src/assets/images/golden_farm_facilities_1792238052565.jpg"
            alt={`${settings.businessName || 'Flying Tesla Car'} commercial raceway ponds and facilities`}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>

      {/* 4 Pillars of Farming Integrity */}
      <div className="space-y-8">
        <div className="text-center max-w-xl mx-auto">
          <h2 className="text-2xl font-bold text-slate-900 font-display">Our Farming Philosophy</h2>
          <p className="text-xs text-slate-500 mt-1">Four rigorous operational standards that differentiate our harvest.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs space-y-2">
            <div className="text-sky-700 font-bold text-xs uppercase tracking-wide">01. Biosecurity</div>
            <h4 className="text-sm font-bold text-slate-900">Disease Prevention First</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Strict footbath sanitization, water aeration filtration, and quarantine protocols for any newly introduced broodstocks.
            </p>
          </div>

          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs space-y-2">
            <div className="text-sky-700 font-bold text-xs uppercase tracking-wide">02. Nutrition</div>
            <h4 className="text-sm font-bold text-slate-900">Optimal Feed Conversion</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              We calibrate feeding tables based on ambient water temperature and body weight to ensure 1:1.1 FCR without water fouling.
            </p>
          </div>

          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs space-y-2">
            <div className="text-sky-700 font-bold text-xs uppercase tracking-wide">03. Genetics</div>
            <h4 className="text-sm font-bold text-slate-900">Pedigree Selection</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              We preserve pure Dutch strains and Hetero-clarias hybrids known for deep muscular bodies, small heads, and high yield.
            </p>
          </div>

          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs space-y-2">
            <div className="text-sky-700 font-bold text-xs uppercase tracking-wide">04. Transparency</div>
            <h4 className="text-sm font-bold text-slate-900">Exact Pond-Side Weigh-in</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Calibrated industrial digital weighing scales so buyers receive the exact volume they paid for without shrinkage trickery.
            </p>
          </div>
        </div>
      </div>

      {/* Production Facilities */}
      <div className="bg-slate-900 text-white rounded-2xl p-8 sm:p-12 space-y-8">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold font-display">Farm Production Units & Locations</h2>
          <p className="text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed">
            We operate two primary facilities in South-West Nigeria tailored for different stages of the fish life cycle:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-slate-950 p-6 rounded-xl border border-slate-800 space-y-3">
            <h3 className="text-base font-bold text-sky-400">1. Epe Hatchery & RAS Nursery Center</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Focuses on artificial broodstock conditioning, egg incubation trays, artemia live feeding, and grading fingerlings into shoot-proof batches.
            </p>
            <div className="text-xs text-slate-400">
              Location: Epe Aquaculture Zone, Lagos State
            </div>
          </div>

          <div className="bg-slate-950 p-6 rounded-xl border border-slate-800 space-y-3">
            <h3 className="text-base font-bold text-sky-400">2. Sagamu Commercial Grow-Out Hub</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Features expansive concrete ponds and flow-through earthen structures dedicated to fattening fish to 1.5kg – 2.5kg jumbo table size for wholesale off-take.
            </p>
            <div className="text-xs text-slate-400">
              Location: Sagamu Agricultural Corridor, Ogun State
            </div>
          </div>
        </div>

        <div className="pt-4 flex flex-wrap gap-4">
          <button
            onClick={() => onNavigate('contact')}
            className="px-5 py-2.5 bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-xs rounded-lg transition-colors"
          >
            Schedule a Farm Visit
          </button>
          <button
            onClick={onOpenEnquiry}
            className="px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs rounded-lg transition-colors"
          >
            Submit General Enquiry
          </button>
        </div>
      </div>

    </div>
  );
};
