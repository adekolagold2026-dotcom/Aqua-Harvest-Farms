import React from 'react';
import { WebsiteSettings } from '../types';

export const PrivacyPolicyPage: React.FC<{ settings: WebsiteSettings }> = ({ settings }) => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12 space-y-6 text-slate-800">
      <h1 className="text-3xl font-extrabold font-display border-b border-slate-200 pb-4">
        Privacy & Customer Data Policy
      </h1>
      <p className="text-xs text-slate-500">Effective Date: October 2026</p>

      <section className="space-y-3 text-xs leading-relaxed text-slate-600">
        <h2 className="text-base font-bold text-slate-900">1. Information We Collect</h2>
        <p>
          At {settings.businessName}, we respect customer confidentiality. When you submit an enquiry, order, or service request, we collect contact details (full name, phone number, email address), delivery coordinates, and farm specifications strictly to prepare formal quotations, arrange transport logistics, and support customer orders.
        </p>

        <h2 className="text-base font-bold text-slate-900">2. Usage of Contact Information</h2>
        <p>
          Your phone number and WhatsApp details are utilized strictly for order verification, harvest scheduling, live transit tracking, and quotation fulfillment. We never sell, rent, or lease customer data to third-party marketing brokers.
        </p>

        <h2 className="text-base font-bold text-slate-900">3. Security & Payment Integrity</h2>
        <p>
          Online transactions conducted on our portal are verified via reputable payment processors. We do not store raw payment card data, CVVs, or personal banking PINs on our servers.
        </p>
      </section>
    </div>
  );
};

export const TermsPage: React.FC<{ settings: WebsiteSettings }> = ({ settings }) => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12 space-y-6 text-slate-800">
      <h1 className="text-3xl font-extrabold font-display border-b border-slate-200 pb-4">
        Terms of Supply & Aquaculture Services
      </h1>
      <p className="text-xs text-slate-500">Effective Date: October 2026</p>

      <section className="space-y-3 text-xs leading-relaxed text-slate-600">
        <h2 className="text-base font-bold text-slate-900">1. Live Fish & Fingerlings Dispatch Terms</h2>
        <p>
          Fingerlings and juveniles are conditioned and oxygen-packaged with medical-grade oxygen prior to release. Buyers must inspect packages immediately upon receipt. In the unlikely event of transit mortality exceeding standard allowable limits (5%), photo or video evidence within 2 hours of arrival qualifies for compensation or replacement stock.
        </p>

        <h2 className="text-base font-bold text-slate-900">2. Weigh-in and Farm Gate Scale Accuracy</h2>
        <p>
          Live table-size catfish and tilapia are weighed pond-side using certified digital hanging or platform scales in the presence of the buyer or their appointed transport agent.
        </p>

        <h2 className="text-base font-bold text-slate-900">3. Pond Construction & Civil Engineering</h2>
        <p>
          Pond construction projects proceed under formal signed project schedules and staged milestone payments. Site readiness (access roads, water borehole, electricity/generator availability) must be provided by the client as agreed prior to technical crew mobilization.
        </p>
      </section>
    </div>
  );
};
