import express, { type Request, type Response, type NextFunction, type Express } from 'express';
import path from 'path';
import fs from 'fs';
import dotenv from 'dotenv';

dotenv.config();

// Initial seed data
export const initialData = {
  settings: {
    businessName: 'Flying Tesla Car',
    tagline: 'Quality Fish. Sustainable Farming. Reliable Supply.',
    location: 'Lagos & Ogun State, Nigeria',
    farmAddress: 'Plot 12, Agro-Industrial Estate, Epe Expressway, Lagos / Sagamu Farm Hub, Ogun State',
    phone: '08038594959',
    whatsappNumber: '08038594959',
    email: 'golden@gmail.com',
    operatingHours: 'Monday – Saturday: 7:00 AM – 6:00 PM (Hatchery hotline 24/7)',
    currencySymbol: '₦',
    currencyCode: 'NGN',
    enableOnlineCheckout: true,
    paystackPublicKey: 'pk_test_sample_paystack_key_here',
    flutterwavePublicKey: 'flw_pk_test_sample_flutterwave_key_here',
    bankName: 'Guaranty Trust Bank (GTBank)',
    bankAccountName: 'Flying Tesla Car Enterprises',
    bankAccountNumber: '0123456789',
    heroHeadline: 'Quality Fish. Sustainable Farming. Reliable Supply.',
    heroDescription: 'From high-vitality fingerlings and table-size African catfish to modern pond construction and farm setup consultancy across Nigeria.',
    aboutMission: 'To lead sustainable aquaculture in West Africa by producing disease-resistant fingerlings, premium table fish, and empowering farmers through practical modern fish farming consultancy.',
    aboutStory: 'Founded by passionate agricultural engineers, Flying Tesla Car has grown from a humble 2-pond setup into a premier modern hatchery and production facility holding over 150,000 fish across concrete, tarpaulin, and earthen facilities.',
    aboutPhilosophy: 'We prioritize biosecurity, balanced nutrition, water oxygenation, and ethical farming techniques to ensure high feed conversion ratios (FCR) and zero hormone misuse.'
  },
  products: [
    {
      id: 'prod-001',
      name: 'Table-Size African Catfish (Clarias gariepinus)',
      category: 'catfish',
      species: 'Clarias gariepinus / Heterobranchus hybrid',
      sizeRange: '1.0kg – 2.5kg per fish',
      minOrderQty: 10,
      unit: 'kg',
      priceType: 'fixed',
      price: 2800,
      stockStatus: 'available',
      availableQty: 4500,
      description: 'Lively, thick, well-fed African table catfish harvested directly from aerated earthen and concrete ponds. Glistening skin, firm flesh, and zero muddy odor.',
      specifications: [
        'Organically fed with high-protein 42% floating pellets',
        'Average weight: 1.2kg – 1.8kg each',
        'Direct live pond-side weigh-in or iced delivery',
        'Minimum order: 10kg'
      ],
      deliveryInfo: 'Live tank transport available across Lagos, Ogun, and Ibadan. Customer farm pickup welcomed.',
      images: [
        '/images/product_catfish_illustration_1792237958851.jpg',
        '/images/table_size_african_catfish_1792238068004.jpg'
      ],
      isFeatured: true,
      isPublished: true,
      createdAt: '2026-03-01T08:00:00.000Z'
    },
    {
      id: 'prod-002',
      name: 'Fresh Nile Tilapia (Oreochromis niloticus)',
      category: 'tilapia',
      species: 'Oreochromis niloticus (Nile Tilapia)',
      sizeRange: '400g – 900g per fish',
      minOrderQty: 5,
      unit: 'kg',
      priceType: 'fixed',
      price: 3400,
      stockStatus: 'available',
      availableQty: 1800,
      description: 'Fresh, succulent Nile Tilapia raised in continuous flow-through fresh water ponds. Ruby-silver scales, sweet delicate flavor, ideal for grilling, peppersoup, and hotel kitchens.',
      specifications: [
        'Flow-through fresh pond ecosystem',
        'High lean protein content and omega-3 fatty acids',
        'Harvested on order for peak freshness',
        'Descaled and gutted packaging on request'
      ],
      deliveryInfo: 'Chilled in clean food-grade insulated ice crates. Same-day dispatch to restaurants and households.',
      images: [
        '/images/product_oyin_fish_1792238368673.jpg',
        '/images/product_tilapia_fish_new_1792238334495.jpg'
      ],
      isFeatured: true,
      isPublished: true,
      createdAt: '2026-03-02T09:00:00.000Z'
    },
    {
      id: 'prod-003',
      name: 'High-Vitality Catfish Fingerlings',
      category: 'fingerlings',
      species: 'Dutch Clarias Gariepinus (Imported Broodstock F1)',
      sizeRange: '3cm – 5cm (4 – 5 weeks old)',
      minOrderQty: 1000,
      unit: '1,000 pcs',
      priceType: 'fixed',
      price: 35000,
      stockStatus: 'available',
      availableQty: 60000,
      description: 'Vigorous, actively feeding fingerlings bred from certified pedigree broodstocks. Dewormed, graded for uniform size to eliminate cannibalism, with high survival rate (>95%).',
      specifications: [
        'Uniformly sorted in our indoor recirculating nursery',
        'High disease resistance and rapid appetite',
        'Treated with prophylactic salt and biosecurity baths',
        'Oxygen-bagged for up to 24-hour inter-state journeys'
      ],
      deliveryInfo: 'Packaged in oxygenated transparent polybags (500–1,000 pcs per bag). Nationwide bus/logistics delivery available.',
      images: ['/images/product_fingerlings_nursery_1791630333808.jpg'],
      isFeatured: true,
      isPublished: true,
      createdAt: '2026-03-03T10:00:00.000Z'
    },
    {
      id: 'prod-004',
      name: 'Sturdy Catfish Juveniles (Shooter Grade)',
      category: 'fingerlings',
      species: 'Clarias gariepinus / Heterobranchus longifilis',
      sizeRange: '7cm – 10cm (7 – 8 weeks old)',
      minOrderQty: 500,
      unit: '500 pcs',
      priceType: 'fixed',
      price: 30000,
      stockStatus: 'available',
      availableQty: 25000,
      description: 'Hardy juveniles past the delicate nursing stage. Ready for direct stocking into concrete, tarpaulin, or earthen grow-out ponds with negligible mortality risk.',
      specifications: [
        'Average weight: 8g – 15g each',
        'Already trained on 1.5mm – 2mm floating pellets',
        'Rigorous 3-tier grading before packaging',
        'Recommended for rapid 4-month table-size turnaround'
      ],
      deliveryInfo: 'Special oxygen bags with water conditioner. Safe delivery across South-West and South-South regions.',
      images: ['/images/product_fingerlings_nursery_1791630333808.jpg'],
      isFeatured: false,
      isPublished: true,
      createdAt: '2026-03-04T11:00:00.000Z'
    },
    {
      id: 'prod-005',
      name: 'Traditional Oven-Smoked Dry Catfish',
      category: 'processed',
      species: 'Clarias gariepinus',
      sizeRange: 'Pack of 5 large pieces (Approx 1kg dry weight)',
      minOrderQty: 2,
      unit: 'pack (1kg)',
      priceType: 'fixed',
      price: 8500,
      stockStatus: 'available',
      availableQty: 320,
      description: 'Hygienically cleaned and slowly kiln-smoked over aromatic fruitwood and charcoal without sand, bitter soot, or chemical preservatives. Long shelf life, vacuum-sealed.',
      specifications: [
        '100% sand-free and bitter soot-free smoking chamber',
        'Retains rich natural fish oils and aroma',
        'Vacuum-sealed packaging, shelf stable up to 6 months',
        'NAFDAC compliant standards for local consumption & export'
      ],
      deliveryInfo: 'Delivered nationwide via courier dispatch or pickup at our farm offices.',
      images: ['/images/product_catfish_fresh_1791630312114.jpg'],
      isFeatured: true,
      isPublished: true,
      createdAt: '2026-03-05T12:00:00.000Z'
    },
    {
      id: 'prod-006',
      name: 'High-Protein Floating Fish Feed (Extruded Pellets)',
      category: 'feed',
      species: 'Aquaculture Growth Formula',
      sizeRange: '2mm Starter & 4mm Grower Pellets',
      minOrderQty: 1,
      unit: 'bag (15kg)',
      priceType: 'fixed',
      price: 21500,
      stockStatus: 'available',
      availableQty: 150,
      description: 'Premium balanced extruded floating aquafeed packed with fish meal, spirulina, and essential amino acids for optimal Feed Conversion Ratio (FCR 1:1.1).',
      specifications: [
        'Crude Protein: 45% (Starter) / 42% (Grower)',
        'Extruded floating buoyancy > 15 minutes',
        'Fortified with Vitamin C and digestive enzymes',
        'Minimal water fouling and low waste discharge'
      ],
      deliveryInfo: 'Sold in 15kg moisture-proof woven bags. Bulk pallet discounts available.',
      images: ['/images/hero_golden_fish_pond_1792236669262.jpg'],
      isFeatured: false,
      isPublished: true,
      createdAt: '2026-03-06T13:00:00.000Z'
    }
  ],
  services: [
    {
      id: 'serv-001',
      name: 'Fish Farm Setup & Master Planning',
      slug: 'farm-setup-planning',
      category: 'Engineering & Setup',
      description: 'End-to-end site survey, water source assessment, soil suitability testing, and hydraulic layout for scalable aquaculture facilities.',
      longDescription: 'Whether converting personal land or developing a 10-acre commercial aquaculture park, our senior farm engineers design optimized layouts that minimize pumping costs, guarantee flood safety, and streamline daily operational workflows.',
      image: '/images/service_pond_construction_1791630345398.jpg',
      benefits: [
        'Detailed architectural 2D/3D civil blueprint',
        'Water flow hydraulics and automated drainage schematics',
        'Solar and diesel backup pumping calculations',
        'Phased capital budget and 3-year return on investment forecast'
      ],
      requirements: ['Land location details', 'Land dimensions or survey plan', 'Intended production target (e.g., 5 tons/cycle)'],
      pricingType: 'quote',
      startingPrice: 150000,
      estimatedDuration: '1 to 2 weeks for design & feasibility report',
      isPublished: true
    },
    {
      id: 'serv-002',
      name: 'Pond Construction (Earthen, Tarpaulin & Concrete)',
      slug: 'pond-construction',
      category: 'Construction',
      description: 'Turnkey construction of durable heavy-duty tarpaulin tanks, reinforced concrete ponds, and commercial earthen ponds with centralized drainage.',
      longDescription: 'We build leak-proof, crack-resistant aquaculture structures built to withstand tropical environmental conditions. Our team handles excavation, civil reinforcement, plumbing manifolds, bottom drain valves, and surface aeration mounts.',
      image: '/images/service_pond_construction_1791630345398.jpg',
      benefits: [
        'Anti-seepage guaranteed construction with 500gsm+ tarpaulin or vibration-compacted concrete',
        'Central sump drainage design for 5-minute sediment flushing',
        'Overflow safety discharge channels for heavy rainy seasons',
        '6-month structural warranty on all built ponds'
      ],
      requirements: ['Excavation site access', 'Available water source (borehole/river)'],
      pricingType: 'quote',
      startingPrice: 250000,
      estimatedDuration: '2 to 4 weeks depending on pond count',
      isPublished: true
    },
    {
      id: 'serv-003',
      name: 'Practical Aquaculture Training & Hatchery Apprenticeship',
      slug: 'aquaculture-training',
      category: 'Training',
      description: 'Hands-on practical training covering broodstock selection, hormone injection, egg stripping, nursery management, water parameters, and feed formulation.',
      longDescription: 'Step into our live hatchery tanks and gain real practical competence. You will personally handle broodstock fish, administer pituitary/ovaprim extracts, manage incubation trays, feed artemia, and troubleshoot cannibalism and fungal blooms.',
      image: '/images/product_fingerlings_nursery_1791630333808.jpg',
      benefits: [
        '100% practical live hatchery exposure (no theoretical fluff)',
        'Comprehensive manual and chemical dosage reference guide',
        'Direct mentorship access for your first 2 breeding batches',
        'Official Certificate of Aquaculture Competence'
      ],
      requirements: ['Open to aspiring farm owners, farm managers, and students'],
      pricingType: 'fixed',
      startingPrice: 65000,
      estimatedDuration: '3-day intensive weekend or 2-week full immersion',
      isPublished: true
    },
    {
      id: 'serv-004',
      name: 'Farm Management Support & On-Site Audit',
      slug: 'farm-management-audit',
      category: 'Consultancy',
      description: 'Troubleshooting low growth rates, high mortality, poor Feed Conversion Ratio (FCR), and water quality degradation on active fish farms.',
      longDescription: 'If your fish are not growing to 1kg within 4-5 months, or if you are losing fingerlings unexpectedly, our specialist veterinarians and aquaculturists conduct on-site diagnostic audits to optimize feeding schedules, biosecurity, and water parameters.',
      image: '/images/hero_golden_fish_pond_1792236669262.jpg',
      benefits: [
        'Multi-parameter water analysis (Dissolved Oxygen, pH, Ammonia, Nitrite, Salinity)',
        'Parasite and pathology microscopic screening',
        'Feed management recalibration to cut production cost by up to 25%',
        'Actionable written turnaround protocol within 48 hours'
      ],
      requirements: ['Accessible operating fish farm in South-West Nigeria'],
      pricingType: 'quote',
      startingPrice: 85000,
      estimatedDuration: '1 full day on-site + 30 days follow-up monitoring',
      isPublished: true
    },
    {
      id: 'serv-005',
      name: 'Bulk Fish Supply & Corporate Off-Take Contracts',
      slug: 'bulk-fish-supply',
      category: 'Wholesale & Supply',
      description: 'Reliable weekly or monthly delivery of live or processed catfish and tilapia to hotels, restaurants, boarding schools, and market associations.',
      longDescription: 'Never experience stockout disappointments again. We partner with commercial buyers on guaranteed volume contracts with standardized sizing, transparent scale weighing, and scheduled temperature-controlled deliveries.',
      image: '/images/product_catfish_fresh_1791630312114.jpg',
      benefits: [
        'Guaranteed volume supply even during festive peak seasons',
        'Strict weight-calibrated batches (e.g. strict 1.2kg – 1.5kg range)',
        'Flexible credit terms for vetted institutional clients',
        'Direct farm-gate wholesale price advantage'
      ],
      requirements: ['Minimum order 100kg per delivery cycle'],
      pricingType: 'quote',
      startingPrice: 0,
      estimatedDuration: 'Scheduled recurring delivery cycles',
      isPublished: true
    }
  ],
  enquiries: [
    {
      id: 'ENQ-2026-1001',
      fullName: 'Engr. Babatunde Adeyemi',
      phone: '+234 802 345 6789',
      email: 'babatunde.adeyemi@primeagric.ng',
      companyOrFarm: 'PrimeAgric Ventures',
      enquiryType: 'bulk_supply',
      productId: 'prod-001',
      productName: 'Table-Size African Catfish (Clarias gariepinus)',
      quantityRequired: '500 kg',
      preferredDate: '2026-10-25',
      location: 'Victoria Island, Lagos',
      budget: '₦1,400,000',
      message: 'We operate three hotel restaurants on the island and require a consistent weekly supply of 500kg table catfish. Please confirm transport availability and weigh-in arrangements.',
      preferredContactMethod: 'whatsapp',
      status: 'contacted',
      internalNotes: 'Contacted Babatunde via WhatsApp. Scheduled sample batch delivery for next Tuesday.',
      followUpDate: '2026-10-15',
      createdAt: '2026-10-08T09:30:00.000Z'
    },
    {
      id: 'ENQ-2026-1002',
      fullName: 'Mrs. Chidinma Okafor',
      phone: '+234 814 567 8901',
      email: 'chidinma.okafor@gmail.com',
      companyOrFarm: 'Greenfields Homestead',
      enquiryType: 'product',
      productId: 'prod-003',
      productName: 'High-Vitality Catfish Fingerlings',
      quantityRequired: '5,000 pcs',
      preferredDate: '2026-10-20',
      location: 'Abeokuta, Ogun State',
      budget: '₦180,000',
      message: 'Starting my 2 tarpaulin ponds this month. Need 5,000 fast-growing fingerlings oxygen-bagged for transport to Abeokuta.',
      preferredContactMethod: 'phone',
      status: 'quotation_sent',
      internalNotes: 'Quotation sent via SMS and WhatsApp. Awaiting confirmation of pond water conditioning.',
      followUpDate: '2026-10-14',
      createdAt: '2026-10-09T14:15:00.000Z'
    }
  ],
  serviceRequests: [
    {
      id: 'SRV-2026-2001',
      fullName: 'Dr. Kunle Adeleke',
      phone: '+234 805 123 4567',
      email: 'k.adeleke@medicare.org',
      location: 'Ikorodu, Lagos State',
      serviceId: 'serv-002',
      serviceName: 'Pond Construction (Earthen, Tarpaulin & Concrete)',
      farmSizeOrCapacity: '6 Concrete Ponds (30,000 fish total target)',
      pondType: 'concrete',
      preferredDate: '2026-11-01',
      budget: '₦3,500,000',
      projectDescription: 'We have 2 plots of dry land in Ikorodu with an industrial borehole already drilled. We need complete civil excavation, concrete casting, plumbing discharge valves, and overhead tank piping for a 30,000 capacity catfish setup.',
      status: 'Under Review',
      internalNotes: 'Site inspection booked with Chief Engineer for Friday.',
      createdAt: '2026-10-07T11:00:00.000Z'
    },
    {
      id: 'SRV-2026-2002',
      fullName: 'Blessing Danjuma',
      phone: '+234 809 876 5432',
      email: 'blessing.danjuma@yahoo.com',
      location: 'Sagamu, Ogun State',
      serviceId: 'serv-003',
      serviceName: 'Practical Aquaculture Training & Hatchery Apprenticeship',
      farmSizeOrCapacity: 'Individual Professional Trainee',
      pondType: 'new_site',
      preferredDate: '2026-10-28',
      budget: '₦65,000',
      projectDescription: 'Interested in the 3-day intensive hatchery management workshop to learn artificial breeding and fingerling nursing.',
      status: 'Approved',
      internalNotes: 'Payment verified. Trainee manual prepared.',
      createdAt: '2026-10-09T16:45:00.000Z'
    }
  ],
  orders: [
    {
      id: 'ORD-2026-3001',
      customerName: 'Chief Emmanuel Nwosu',
      customerPhone: '+234 802 999 1122',
      customerEmail: 'nwosu.investments@gmail.com',
      deliveryType: 'farm_pickup',
      deliveryAddress: 'Farm Gate Pickup Station, Epe Hub',
      deliveryState: 'Lagos',
      orderType: 'online_order',
      items: [
        {
          productId: 'prod-001',
          productName: 'Table-Size African Catfish (Clarias gariepinus)',
          unit: 'kg',
          quantity: 50,
          unitPrice: 2800,
          subtotal: 140000
        },
        {
          productId: 'prod-005',
          productName: 'Traditional Oven-Smoked Dry Catfish',
          unit: 'pack (1kg)',
          quantity: 4,
          unitPrice: 8500,
          subtotal: 34000
        }
      ],
      subtotal: 174000,
      deliveryFee: 0,
      totalAmount: 174000,
      paymentMethod: 'bank_transfer',
      paymentStatus: 'Paid',
      orderStatus: 'Ready for Collection',
      customerNotes: 'Will arrive with pickup truck by 10 AM Saturday.',
      internalNotes: 'Weighing verified. Fish placed in holding aeration tank.',
      createdAt: '2026-10-09T10:20:00.000Z'
    }
  ],
  testimonials: [
    {
      id: 'test-001',
      clientName: 'Alhaji Mustapha Bello',
      clientRole: 'Commercial Fish Farmer',
      farmOrLocation: 'Bello Agric Ventures, Ibadan',
      content: 'We stocked 20,000 fingerlings in May. The uniformity was incredible—we recorded under 4% mortality and harvested an average weight of 1.4kg at 18 weeks. The broodstock genetics are genuinely superior.',
      rating: 5,
      date: 'August 2026',
      isApproved: true
    },
    {
      id: 'test-002',
      clientName: 'Mrs. Funke Balogun',
      clientRole: 'Executive Chef & Procurement Director',
      farmOrLocation: 'Ocean View Dining Lounge, Lekki Phase 1',
      content: 'Fresh, firm, and completely free of that muddy pond taste that ruins catfish pepper soup. Scheduled delivery is punctual and our patrons frequently compliment the quality of the fish.',
      rating: 5,
      date: 'September 2026',
      isApproved: true
    },
    {
      id: 'test-003',
      clientName: 'Samuel Ogundipe',
      clientRole: 'Farm Owner & New Entrant',
      farmOrLocation: 'Harmony Ponds, Epe',
      content: 'The engineering team constructed our 4 tarpaulin nursery tanks and audited our water flow system. Their practical guidance saved us millions in avoidable feed waste and piping blunders.',
      rating: 5,
      date: 'October 2026',
      isApproved: true
    }
  ],
  faqs: [
    {
      id: 'faq-001',
      category: 'Orders & Supply',
      question: 'What is the minimum order quantity (MOQ) for live table catfish and fingerlings?',
      answer: 'For live table-size catfish and tilapia, our minimum order is 10kg at the farm gate or 50kg for refrigerated/live tank delivery. For hatchery stock, fingerlings have a minimum order of 1,000 pieces, while shooter juveniles have a minimum order of 500 pieces.'
    },
    {
      id: 'faq-002',
      category: 'Logistics & Packaging',
      question: 'How do you transport delicate fingerlings across other states without high mortality?',
      answer: 'We condition all fingerlings for 24 hours prior to travel (stopping feeding so digestive tracts are empty), treat them with prophylactic salt, and pack them in heavy-gauge double polyethylene bags filled with pure medical-grade oxygen. This guarantees safe transit for up to 24 hours nationwide.'
    },
    {
      id: 'faq-003',
      category: 'Services & Setup',
      question: 'Can your team travel to my state to construct ponds or assess my farm?',
      answer: 'Yes! Our engineering and consultancy team executes pond construction and farm setup projects across all South-West, South-South, and North-Central states. We conduct preliminary site analysis via satellite and site media, followed by mobilization of our civil technical crew.'
    },
    {
      id: 'faq-004',
      category: 'Payment & Checkout',
      question: 'How do I pay for my order or service request?',
      answer: 'You can choose between submitting a quotation request for personalized invoice discussion, direct bank transfer to our verified corporate bank account, or secure online checkout (Paystack/Flutterwave). We verify all bank transfers swiftly and issue formal branded receipts.'
    },
    {
      id: 'faq-005',
      category: 'Feed & FCR',
      question: 'What feed conversion ratio (FCR) can I expect with your fingerlings?',
      answer: 'Under standard water quality conditions (dissolved oxygen > 5mg/L, water temperature 27–31°C, pH 6.8–7.5) and recommended 42%+ crude protein floating feed, our Dutch F1 strain achieves an average FCR of 1:1.05 to 1:1.15.'
    }
  ]
};

const IS_VERCEL = Boolean(process.env.VERCEL || process.env.VERCEL_ENV);
const BUNDLED_DB_FILE = path.resolve(process.cwd(), 'data', 'db.json');
const WRITABLE_DB_FILE = IS_VERCEL ? '/tmp/aquafarm-db.json' : BUNDLED_DB_FILE;

let memoryDB: any = null;

function normalizeAssetPaths(data: any): any {
  if (!data || typeof data !== 'object') return data;
  const serialized = JSON.stringify(data).replace(/\/src\/assets\/images\//g, '/images/');
  return JSON.parse(serialized);
}

function getDB() {
  if (memoryDB) return memoryDB;

  try {
    if (fs.existsSync(WRITABLE_DB_FILE)) {
      const content = fs.readFileSync(WRITABLE_DB_FILE, 'utf-8');
      memoryDB = normalizeAssetPaths(JSON.parse(content));
      return memoryDB;
    }

    if (IS_VERCEL && fs.existsSync(BUNDLED_DB_FILE)) {
      const content = fs.readFileSync(BUNDLED_DB_FILE, 'utf-8');
      memoryDB = normalizeAssetPaths(JSON.parse(content));
      try {
        fs.writeFileSync(WRITABLE_DB_FILE, JSON.stringify(memoryDB, null, 2), 'utf-8');
      } catch {
        // Non-fatal in read-only or ephemeral environments
      }
      return memoryDB;
    }

    memoryDB = normalizeAssetPaths(structuredClone(initialData));
    try {
      const dir = path.dirname(WRITABLE_DB_FILE);
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }
      fs.writeFileSync(WRITABLE_DB_FILE, JSON.stringify(memoryDB, null, 2), 'utf-8');
    } catch {
      // Non-fatal in read-only environments
    }
    return memoryDB;
  } catch (err) {
    console.error('Error reading db.json, falling back to in-memory seed:', err);
    memoryDB = normalizeAssetPaths(structuredClone(initialData));
    return memoryDB;
  }
}

function saveDB(data: any) {
  memoryDB = data;
  try {
    const dir = path.dirname(WRITABLE_DB_FILE);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(WRITABLE_DB_FILE, JSON.stringify(data, null, 2), 'utf-8');
  } catch (err) {
    console.error('Error writing db.json (kept in memory):', err);
  }
}

const ADMIN_SECRET = process.env.ADMIN_TOKEN || 'aquafarm_admin_session_token_2026';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'admin123';

function authenticateAdmin(req: Request, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;
  if (!authHeader) {
    return res.status(401).json({ error: 'Unauthorized: Missing authorization header' });
  }
  const token = authHeader.replace(/^Bearer\s+/i, '');
  if (token !== ADMIN_SECRET) {
    return res.status(403).json({ error: 'Forbidden: Invalid or expired admin credentials' });
  }
  next();
}

export function createApiApp(): Express {
  const app = express();

  app.use(express.json({ limit: '10mb' }));
  app.use(express.urlencoded({ extended: true, limit: '10mb' }));

  // Settings
  app.get('/api/settings', (_req: Request, res: Response) => {
    const db = getDB();
    res.json(db.settings);
  });

  app.put('/api/settings', authenticateAdmin, (req: Request, res: Response) => {
    const db = getDB();
    db.settings = { ...db.settings, ...req.body };
    saveDB(db);
    res.json({ success: true, settings: db.settings });
  });

  // Admin Auth
  app.post('/api/admin/login', (req: Request, res: Response) => {
    const { password } = req.body;
    if (!password || password !== ADMIN_PASSWORD) {
      return res.status(401).json({ error: 'Invalid password. Please check your credentials.' });
    }
    const db = getDB();
    res.json({
      success: true,
      token: ADMIN_SECRET,
      user: {
        role: 'Administrator',
        email: db.settings?.email || 'golden@gmail.com',
        name: `${db.settings?.businessName || 'Flying Tesla Car'} Manager`
      }
    });
  });

  app.get('/api/admin/session', (req: Request, res: Response) => {
    const authHeader = req.headers.authorization;
    if (!authHeader) {
      return res.status(401).json({ authenticated: false });
    }
    const token = authHeader.replace(/^Bearer\s+/i, '');
    if (token !== ADMIN_SECRET) {
      return res.status(403).json({ authenticated: false });
    }
    res.json({ authenticated: true, role: 'Administrator' });
  });

  // Stats overview for dashboard
  app.get('/api/stats', authenticateAdmin, (_req: Request, res: Response) => {
    const db = getDB();
    const totalProducts = db.products.length;
    const availableProducts = db.products.filter((p: any) => p.stockStatus === 'available').length;
    const newEnquiries = db.enquiries.filter((e: any) => e.status === 'new').length;
    const pendingServiceRequests = db.serviceRequests.filter((s: any) => s.status === 'New' || s.status === 'Under Review').length;
    const recentOrdersCount = db.orders.length;
    const totalOrdersValue = db.orders.reduce((sum: number, o: any) => sum + (o.totalAmount || 0), 0);

    const enquiriesByStatus: Record<string, number> = {};
    db.enquiries.forEach((e: any) => {
      enquiriesByStatus[e.status] = (enquiriesByStatus[e.status] || 0) + 1;
    });

    const serviceRequestsByStatus: Record<string, number> = {};
    db.serviceRequests.forEach((s: any) => {
      serviceRequestsByStatus[s.status] = (serviceRequestsByStatus[s.status] || 0) + 1;
    });

    res.json({
      totalProducts,
      availableProducts,
      newEnquiries,
      pendingServiceRequests,
      recentOrdersCount,
      totalOrdersValue,
      enquiriesByStatus,
      serviceRequestsByStatus
    });
  });

  // Products
  app.get('/api/products', (req: Request, res: Response) => {
    const db = getDB();
    const { category, stock, featured } = req.query;
    let list = db.products || [];

    if (category && category !== 'all') {
      list = list.filter((p: any) => p.category === category);
    }
    if (stock && stock !== 'all') {
      list = list.filter((p: any) => p.stockStatus === stock);
    }
    if (featured === 'true') {
      list = list.filter((p: any) => p.isFeatured);
    }

    res.json(list);
  });

  app.get('/api/products/:id', (req: Request, res: Response) => {
    const db = getDB();
    const product = db.products.find((p: any) => p.id === req.params.id);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }
    res.json(product);
  });

  app.post('/api/products', authenticateAdmin, (req: Request, res: Response) => {
    const db = getDB();
    const newProduct = {
      ...req.body,
      id: `prod-${Date.now().toString().slice(-5)}`,
      createdAt: new Date().toISOString()
    };
    db.products.unshift(newProduct);
    saveDB(db);
    res.status(201).json(newProduct);
  });

  app.put('/api/products/:id', authenticateAdmin, (req: Request, res: Response) => {
    const db = getDB();
    const index = db.products.findIndex((p: any) => p.id === req.params.id);
    if (index === -1) {
      return res.status(404).json({ error: 'Product not found' });
    }
    db.products[index] = { ...db.products[index], ...req.body };
    saveDB(db);
    res.json(db.products[index]);
  });

  app.delete('/api/products/:id', authenticateAdmin, (req: Request, res: Response) => {
    const db = getDB();
    const initialLen = db.products.length;
    db.products = db.products.filter((p: any) => p.id !== req.params.id);
    if (db.products.length === initialLen) {
      return res.status(404).json({ error: 'Product not found' });
    }
    saveDB(db);
    res.json({ success: true, message: 'Product deleted' });
  });

  // Services
  app.get('/api/services', (_req: Request, res: Response) => {
    const db = getDB();
    res.json(db.services || []);
  });

  app.get('/api/services/:idOrSlug', (req: Request, res: Response) => {
    const db = getDB();
    const service = db.services.find((s: any) => s.id === req.params.idOrSlug || s.slug === req.params.idOrSlug);
    if (!service) {
      return res.status(404).json({ error: 'Service not found' });
    }
    res.json(service);
  });

  app.post('/api/services', authenticateAdmin, (req: Request, res: Response) => {
    const db = getDB();
    const newService = {
      ...req.body,
      id: `serv-${Date.now().toString().slice(-5)}`,
      slug: req.body.slug || req.body.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
      createdAt: new Date().toISOString()
    };
    db.services.push(newService);
    saveDB(db);
    res.status(201).json(newService);
  });

  app.put('/api/services/:id', authenticateAdmin, (req: Request, res: Response) => {
    const db = getDB();
    const index = db.services.findIndex((s: any) => s.id === req.params.id);
    if (index === -1) {
      return res.status(404).json({ error: 'Service not found' });
    }
    db.services[index] = { ...db.services[index], ...req.body };
    saveDB(db);
    res.json(db.services[index]);
  });

  app.delete('/api/services/:id', authenticateAdmin, (req: Request, res: Response) => {
    const db = getDB();
    db.services = db.services.filter((s: any) => s.id !== req.params.id);
    saveDB(db);
    res.json({ success: true });
  });

  // Enquiries
  app.get('/api/enquiries', authenticateAdmin, (req: Request, res: Response) => {
    const db = getDB();
    const { status, search } = req.query;
    let list = db.enquiries || [];

    if (status && status !== 'all') {
      list = list.filter((e: any) => e.status === status);
    }
    if (search) {
      const q = String(search).toLowerCase();
      list = list.filter((e: any) =>
        e.id.toLowerCase().includes(q) ||
        e.fullName.toLowerCase().includes(q) ||
        e.phone.toLowerCase().includes(q) ||
        (e.productName && e.productName.toLowerCase().includes(q)) ||
        (e.message && e.message.toLowerCase().includes(q))
      );
    }

    res.json(list);
  });

  app.post('/api/enquiries', (req: Request, res: Response) => {
    const { fullName, phone, message } = req.body;
    if (!fullName || !phone || !message) {
      return res.status(400).json({ error: 'Full name, phone number, and enquiry message are required.' });
    }

    const db = getDB();
    const year = new Date().getFullYear();
    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const enquiryId = `ENQ-${year}-${randomSuffix}`;

    const newEnquiry = {
      ...req.body,
      id: enquiryId,
      status: 'new',
      createdAt: new Date().toISOString()
    };

    db.enquiries.unshift(newEnquiry);
    saveDB(db);

    res.status(201).json({
      success: true,
      referenceNumber: enquiryId,
      message: 'Your enquiry has been successfully submitted to our farm team. We will contact you shortly.',
      enquiry: newEnquiry
    });
  });

  app.put('/api/enquiries/:id', authenticateAdmin, (req: Request, res: Response) => {
    const db = getDB();
    const index = db.enquiries.findIndex((e: any) => e.id === req.params.id);
    if (index === -1) {
      return res.status(404).json({ error: 'Enquiry not found' });
    }
    db.enquiries[index] = { ...db.enquiries[index], ...req.body };
    saveDB(db);
    res.json(db.enquiries[index]);
  });

  // Service Requests
  app.get('/api/service-requests', authenticateAdmin, (req: Request, res: Response) => {
    const db = getDB();
    const { status, search } = req.query;
    let list = db.serviceRequests || [];

    if (status && status !== 'all') {
      list = list.filter((s: any) => s.status === status);
    }
    if (search) {
      const q = String(search).toLowerCase();
      list = list.filter((s: any) =>
        s.id.toLowerCase().includes(q) ||
        s.fullName.toLowerCase().includes(q) ||
        s.serviceName.toLowerCase().includes(q) ||
        s.location.toLowerCase().includes(q)
      );
    }

    res.json(list);
  });

  app.post('/api/service-requests', (req: Request, res: Response) => {
    const { fullName, phone, serviceId, projectDescription } = req.body;
    if (!fullName || !phone || !serviceId || !projectDescription) {
      return res.status(400).json({ error: 'Customer name, phone, requested service, and project description are required.' });
    }

    const db = getDB();
    const year = new Date().getFullYear();
    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const requestId = `SRV-${year}-${randomSuffix}`;

    const newRequest = {
      ...req.body,
      id: requestId,
      status: 'New',
      createdAt: new Date().toISOString()
    };

    db.serviceRequests.unshift(newRequest);
    saveDB(db);

    res.status(201).json({
      success: true,
      referenceNumber: requestId,
      message: 'Your service request has been logged. Our aquaculture specialist will review your project and contact you.',
      request: newRequest
    });
  });

  app.put('/api/service-requests/:id', authenticateAdmin, (req: Request, res: Response) => {
    const db = getDB();
    const index = db.serviceRequests.findIndex((s: any) => s.id === req.params.id);
    if (index === -1) {
      return res.status(404).json({ error: 'Service request not found' });
    }
    db.serviceRequests[index] = { ...db.serviceRequests[index], ...req.body };
    saveDB(db);
    res.json(db.serviceRequests[index]);
  });

  // Orders
  app.get('/api/orders', authenticateAdmin, (req: Request, res: Response) => {
    const db = getDB();
    const { status, search } = req.query;
    let list = db.orders || [];

    if (status && status !== 'all') {
      list = list.filter((o: any) => o.orderStatus === status);
    }
    if (search) {
      const q = String(search).toLowerCase();
      list = list.filter((o: any) =>
        o.id.toLowerCase().includes(q) ||
        o.customerName.toLowerCase().includes(q) ||
        o.customerPhone.toLowerCase().includes(q)
      );
    }

    res.json(list);
  });

  app.get('/api/orders/:id', (req: Request, res: Response) => {
    const db = getDB();
    const order = db.orders.find((o: any) => o.id === req.params.id);
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }
    res.json(order);
  });

  app.post('/api/orders', (req: Request, res: Response) => {
    const { customerName, customerPhone, items, deliveryType, orderType, paymentMethod } = req.body;
    if (!customerName || !customerPhone || !items || !items.length) {
      return res.status(400).json({ error: 'Customer name, phone number, and order items are required.' });
    }

    const db = getDB();
    let calculatedSubtotal = 0;
    const verifiedItems = items.map((item: any) => {
      const dbProduct = db.products.find((p: any) => p.id === item.productId);
      const unitPrice = dbProduct ? dbProduct.price : (item.unitPrice || 0);
      const lineTotal = unitPrice * item.quantity;
      calculatedSubtotal += lineTotal;
      return {
        productId: item.productId,
        productName: dbProduct ? dbProduct.name : item.productName,
        unit: dbProduct ? dbProduct.unit : item.unit,
        quantity: item.quantity,
        unitPrice,
        subtotal: lineTotal
      };
    });

    const deliveryFee = deliveryType === 'farm_pickup' ? 0 : 5000;
    const totalAmount = calculatedSubtotal + deliveryFee;

    const year = new Date().getFullYear();
    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const orderId = `ORD-${year}-${randomSuffix}`;

    const isQuote = orderType === 'enquiry_quote' || paymentMethod === 'quotation_request';

    const newOrder = {
      ...req.body,
      id: orderId,
      items: verifiedItems,
      subtotal: calculatedSubtotal,
      deliveryFee,
      totalAmount,
      paymentStatus: isQuote ? 'Pending' : (paymentMethod === 'bank_transfer' ? 'Awaiting Payment' : 'Paid'),
      orderStatus: isQuote ? 'Pending' : (paymentMethod === 'bank_transfer' ? 'Awaiting Payment' : 'Processing'),
      createdAt: new Date().toISOString()
    };

    db.orders.unshift(newOrder);
    saveDB(db);

    res.status(201).json({
      success: true,
      orderId,
      order: newOrder,
      message: isQuote
        ? 'Quotation order request received. Our sales team will verify stock and message you with confirmation.'
        : 'Order logged successfully.'
    });
  });

  app.put('/api/orders/:id', authenticateAdmin, (req: Request, res: Response) => {
    const db = getDB();
    const index = db.orders.findIndex((o: any) => o.id === req.params.id);
    if (index === -1) {
      return res.status(404).json({ error: 'Order not found' });
    }
    db.orders[index] = { ...db.orders[index], ...req.body };
    saveDB(db);
    res.json(db.orders[index]);
  });

  // Testimonials
  app.get('/api/testimonials', (_req: Request, res: Response) => {
    const db = getDB();
    res.json(db.testimonials || []);
  });

  app.post('/api/testimonials', authenticateAdmin, (req: Request, res: Response) => {
    const db = getDB();
    const newTestimonial = {
      ...req.body,
      id: `test-${Date.now().toString().slice(-5)}`,
      date: new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
    };
    db.testimonials.unshift(newTestimonial);
    saveDB(db);
    res.status(201).json(newTestimonial);
  });

  app.put('/api/testimonials/:id', authenticateAdmin, (req: Request, res: Response) => {
    const db = getDB();
    const index = db.testimonials.findIndex((t: any) => t.id === req.params.id);
    if (index === -1) return res.status(404).json({ error: 'Testimonial not found' });
    db.testimonials[index] = { ...db.testimonials[index], ...req.body };
    saveDB(db);
    res.json(db.testimonials[index]);
  });

  app.delete('/api/testimonials/:id', authenticateAdmin, (req: Request, res: Response) => {
    const db = getDB();
    db.testimonials = db.testimonials.filter((t: any) => t.id !== req.params.id);
    saveDB(db);
    res.json({ success: true });
  });

  // FAQs
  app.get('/api/faqs', (_req: Request, res: Response) => {
    const db = getDB();
    res.json(db.faqs || []);
  });

  app.post('/api/faqs', authenticateAdmin, (req: Request, res: Response) => {
    const db = getDB();
    const newFAQ = {
      ...req.body,
      id: `faq-${Date.now().toString().slice(-5)}`
    };
    db.faqs.push(newFAQ);
    saveDB(db);
    res.status(201).json(newFAQ);
  });

  app.put('/api/faqs/:id', authenticateAdmin, (req: Request, res: Response) => {
    const db = getDB();
    const index = db.faqs.findIndex((f: any) => f.id === req.params.id);
    if (index === -1) return res.status(404).json({ error: 'FAQ not found' });
    db.faqs[index] = { ...db.faqs[index], ...req.body };
    saveDB(db);
    res.json(db.faqs[index]);
  });

  app.delete('/api/faqs/:id', authenticateAdmin, (req: Request, res: Response) => {
    const db = getDB();
    db.faqs = db.faqs.filter((f: any) => f.id !== req.params.id);
    saveDB(db);
    res.json({ success: true });
  });

  // CSV Export
  app.get('/api/export/:type', authenticateAdmin, (req: Request, res: Response) => {
    const db = getDB();
    const { type } = req.params;

    if (type === 'enquiries') {
      const rows = [
        ['ID', 'Date', 'Full Name', 'Phone', 'Email', 'Type', 'Product/Service', 'Quantity', 'Location', 'Status', 'Message']
      ];
      db.enquiries.forEach((e: any) => {
        rows.push([
          e.id,
          new Date(e.createdAt).toLocaleDateString(),
          `"${(e.fullName || '').replace(/"/g, '""')}"`,
          `"${(e.phone || '').replace(/"/g, '""')}"`,
          `"${(e.email || '').replace(/"/g, '""')}"`,
          e.enquiryType,
          `"${(e.productName || e.serviceName || '').replace(/"/g, '""')}"`,
          `"${(e.quantityRequired || '').replace(/"/g, '""')}"`,
          `"${(e.location || '').replace(/"/g, '""')}"`,
          e.status,
          `"${(e.message || '').replace(/"/g, '""')}"`
        ]);
      });
      const csv = rows.map(r => r.join(',')).join('\n');
      res.setHeader('Content-Type', 'text/csv');
      res.setHeader('Content-Disposition', 'attachment; filename="enquiries.csv"');
      return res.send(csv);
    }

    if (type === 'service-requests') {
      const rows = [
        ['ID', 'Date', 'Full Name', 'Phone', 'Email', 'Location', 'Service', 'Farm Capacity', 'Pond Type', 'Status', 'Budget']
      ];
      db.serviceRequests.forEach((s: any) => {
        rows.push([
          s.id,
          new Date(s.createdAt).toLocaleDateString(),
          `"${(s.fullName || '').replace(/"/g, '""')}"`,
          `"${(s.phone || '').replace(/"/g, '""')}"`,
          `"${(s.email || '').replace(/"/g, '""')}"`,
          `"${(s.location || '').replace(/"/g, '""')}"`,
          `"${(s.serviceName || '').replace(/"/g, '""')}"`,
          `"${(s.farmSizeOrCapacity || '').replace(/"/g, '""')}"`,
          s.pondType,
          s.status,
          `"${(s.budget || '').replace(/"/g, '""')}"`
        ]);
      });
      const csv = rows.map(r => r.join(',')).join('\n');
      res.setHeader('Content-Type', 'text/csv');
      res.setHeader('Content-Disposition', 'attachment; filename="service_requests.csv"');
      return res.send(csv);
    }

    if (type === 'orders') {
      const rows = [
        ['Order ID', 'Date', 'Customer Name', 'Phone', 'Total Amount', 'Payment Method', 'Payment Status', 'Order Status', 'Items Count']
      ];
      db.orders.forEach((o: any) => {
        rows.push([
          o.id,
          new Date(o.createdAt).toLocaleDateString(),
          `"${(o.customerName || '').replace(/"/g, '""')}"`,
          `"${(o.customerPhone || '').replace(/"/g, '""')}"`,
          o.totalAmount,
          o.paymentMethod,
          o.paymentStatus,
          o.orderStatus,
          o.items?.length || 0
        ]);
      });
      const csv = rows.map(r => r.join(',')).join('\n');
      res.setHeader('Content-Type', 'text/csv');
      res.setHeader('Content-Disposition', 'attachment; filename="orders.csv"');
      return res.send(csv);
    }

    res.status(400).json({ error: 'Unknown export type' });
  });

  // Sitemap.xml & Robots.txt
  app.get('/sitemap.xml', (req: Request, res: Response) => {
    const host = req.get('host');
    const protocol = req.headers['x-forwarded-proto'] || req.protocol || 'https';
    const baseUrl = process.env.APP_URL || (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : (host ? `${protocol}://${host}` : 'https://localhost:3000'));
    const db = getDB();
    const productUrls = db.products.map((p: any) => `
  <url>
    <loc>${baseUrl}/products/${p.id}</loc>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>`).join('');

    const serviceUrls = db.services.map((s: any) => `
  <url>
    <loc>${baseUrl}/services/${s.slug}</loc>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>`).join('');

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${baseUrl}/</loc>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>${baseUrl}/products</loc>
    <changefreq>daily</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>${baseUrl}/services</loc>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>${baseUrl}/about</loc>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>
  <url>
    <loc>${baseUrl}/contact</loc>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>
  <url>
    <loc>${baseUrl}/faqs</loc>
    <changefreq>weekly</changefreq>
    <priority>0.6</priority>
  </url>
  ${productUrls}
  ${serviceUrls}
</urlset>`;

    res.setHeader('Content-Type', 'application/xml');
    res.send(xml);
  });

  app.get('/robots.txt', (req: Request, res: Response) => {
    const host = req.get('host');
    const protocol = req.headers['x-forwarded-proto'] || req.protocol || 'https';
    const baseUrl = process.env.APP_URL || (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : (host ? `${protocol}://${host}` : 'https://localhost:3000'));
    const txt = `User-agent: *
Allow: /
Disallow: /admin
Disallow: /api/

Sitemap: ${baseUrl}/sitemap.xml`;
    res.setHeader('Content-Type', 'text/plain');
    res.send(txt);
  });

  return app;
}

const app = createApiApp();

export default app;
