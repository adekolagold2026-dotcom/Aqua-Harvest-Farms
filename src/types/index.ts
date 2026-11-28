export interface Product {
  id: string;
  name: string;
  category: 'catfish' | 'tilapia' | 'fingerlings' | 'processed' | 'feed' | 'other';
  species: string;
  sizeRange: string;
  minOrderQty: number;
  unit: string; // e.g. "kg", "pcs", "1,000 fingerlings", "bag (15kg)"
  priceType: 'fixed' | 'quote';
  price: number;
  stockStatus: 'available' | 'low_stock' | 'out_of_stock';
  availableQty: number;
  description: string;
  specifications: string[];
  deliveryInfo: string;
  images: string[];
  isFeatured: boolean;
  isPublished: boolean;
  createdAt: string;
}

export interface Service {
  id: string;
  name: string;
  slug: string;
  category: string;
  description: string;
  longDescription: string;
  image: string;
  benefits: string[];
  requirements?: string[];
  pricingType: 'fixed' | 'quote';
  startingPrice?: number;
  estimatedDuration: string;
  isPublished: boolean;
}

export interface CustomerEnquiry {
  id: string;
  fullName: string;
  phone: string;
  email?: string;
  companyOrFarm?: string;
  enquiryType: 'product' | 'service' | 'general' | 'bulk_supply';
  productId?: string;
  productName?: string;
  serviceId?: string;
  serviceName?: string;
  quantityRequired?: string;
  preferredDate?: string;
  location: string;
  budget?: string;
  message: string;
  preferredContactMethod: 'whatsapp' | 'phone' | 'email';
  status: 'new' | 'under_review' | 'contacted' | 'quotation_sent' | 'closed';
  internalNotes?: string;
  followUpDate?: string;
  createdAt: string;
}

export interface ServiceRequest {
  id: string;
  fullName: string;
  phone: string;
  email?: string;
  location: string;
  serviceId: string;
  serviceName: string;
  farmSizeOrCapacity: string;
  pondType: string;
  preferredDate: string;
  budget?: string;
  projectDescription: string;
  status: 'New' | 'Under Review' | 'Contacted' | 'Quotation Sent' | 'Approved' | 'In Progress' | 'Completed' | 'Cancelled';
  internalNotes?: string;
  createdAt: string;
}

export interface OrderItem {
  productId: string;
  productName: string;
  unit: string;
  quantity: number;
  unitPrice: number;
  subtotal: number;
}

export interface Order {
  id: string;
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  deliveryType: 'delivery' | 'farm_pickup';
  deliveryAddress?: string;
  deliveryState?: string;
  orderType: 'enquiry_quote' | 'online_order';
  items: OrderItem[];
  subtotal: number;
  deliveryFee: number;
  totalAmount: number;
  paymentMethod: 'quotation_request' | 'paystack' | 'flutterwave' | 'bank_transfer';
  paymentStatus: 'Pending' | 'Awaiting Payment' | 'Paid' | 'Failed';
  orderStatus: 'Pending' | 'Awaiting Payment' | 'Paid' | 'Processing' | 'Ready for Collection' | 'Dispatched' | 'Delivered' | 'Cancelled';
  customerNotes?: string;
  internalNotes?: string;
  createdAt: string;
}

export interface WebsiteSettings {
  businessName: string;
  tagline: string;
  location: string;
  farmAddress: string;
  phone: string;
  whatsappNumber: string;
  email: string;
  operatingHours: string;
  currencySymbol: string;
  currencyCode: string;
  enableOnlineCheckout: boolean;
  paystackPublicKey: string;
  flutterwavePublicKey: string;
  bankName: string;
  bankAccountName: string;
  bankAccountNumber: string;
  heroHeadline: string;
  heroDescription: string;
  aboutMission: string;
  aboutStory: string;
  aboutPhilosophy: string;
}

export interface Testimonial {
  id: string;
  clientName: string;
  clientRole: string;
  farmOrLocation: string;
  content: string;
  rating: number;
  date: string;
  isApproved: boolean;
}

export interface FAQ {
  id: string;
  category: string;
  question: string;
  answer: string;
}

export interface DashboardStats {
  totalProducts: number;
  availableProducts: number;
  newEnquiries: number;
  pendingServiceRequests: number;
  recentOrdersCount: number;
  totalOrdersValue: number;
  enquiriesByStatus: Record<string, number>;
  serviceRequestsByStatus: Record<string, number>;
}
