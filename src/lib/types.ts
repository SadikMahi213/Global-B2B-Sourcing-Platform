// ============================================================
// Types for B2B Multi-Vendor Wholesale Marketplace
// ============================================================

export type UserRole = "buyer" | "supplier" | "admin";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar: string;
  company?: string;
  phone?: string;
  country?: string;
  createdAt: string;
}

export interface Supplier {
  id: string;
  companyName: string;
  companyNameAr?: string;
  logo: string;
  coverImage: string;
  description: string;
  yearsInBusiness: number;
  employeeCount: number;
  factorySize: string;
  factoryLocation: string;
  country: string;
  city: string;
  mainExportMarkets: string[];
  certifications: string[];
  oemCapability: boolean;
  odmCapability: boolean;
  responseRate: number;
  responseTime: string;
  tradeAssurance: boolean;
  verifiedSupplier: boolean;
  productionCapacity: string;
  monthlyRevenue: string;
  mainCategories: string[];
  factoryImages: string[];
  productImages: string[];
  website?: string;
  socialLinks?: {
    linkedin?: string;
    alibaba?: string;
    website?: string;
  };
  contactPerson: string;
  contactEmail: string;
  contactPhone: string;
  rating: number;
  totalProducts: number;
  totalOrders: number;
  yearEstablished: number;
  businessType: string;
  acceptedPaymentTerms: string[];
  minimumOrder: string;
  memberSince: string;
}

export interface ProductColor {
  name: string;
  hex: string;
  image?: string;
}

export interface ProductImage {
  url: string;
  alt: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  category: string;
  subcategory: string;
  images: ProductImage[];
  colors: ProductColor[];
  moq: number;
  wholesalePrice: number;
  wholesalePriceRange?: { min: number; max: number };
  currency: string;
  exportReady: boolean;
  countryOfOrigin: string;
  oemAvailable: boolean;
  odmAvailable: boolean;
  stockAvailable: boolean;
  stockQuantity?: number;
  material: string;
  gsm: string;
  sizeRange: string;
  productionCapacityPerMonth: string;
  leadTime: string;
  packagingDetails: string;
  certifications: string[];
  factoryLocation: string;
  availableShippingMethods: string[];
  hsCode: string;
  paymentTerms: string[];
  sampleAvailable: boolean;
  sampleLeadTime: string;
  sampleCost: string;
  sustainabilityCompliance: boolean;
  qualityInspectionStatus: "passed" | "pending" | "failed";
  supplierId: string;
  supplierName: string;
  supplierLogo: string;
  supplierCountry: string;
  supplierRating: number;
  featured: boolean;
  discount?: number;
  tags: string[];
  createdAt: string;
  updatedAt: string;
  views: number;
  inquiries: number;
}

export interface StockLot {
  id: string;
  productName: string;
  description: string;
  images: ProductImage[];
  availableQuantity: number;
  remainingQuantity: number;
  clearancePrice: number;
  originalPrice: number;
  currency: string;
  warehouseLocation: string;
  immediateDispatch: boolean;
  readyStock: boolean;
  supplierId: string;
  supplierName: string;
  supplierLogo: string;
  category: string;
  material: string;
  sizeRange: string;
  colorVariants: string[];
  condition: string;
  reasonForClearance: string;
  minimumLotSize: number;
  paymentTerms: string[];
  createdAt: string;
}

export interface RFQ {
  id: string;
  productName: string;
  productId?: string;
  buyerId: string;
  buyerName: string;
  buyerCompany: string;
  buyerCountry: string;
  supplierId: string;
  supplierName: string;
  quantity: number;
  unit: string;
  targetPrice: number;
  currency: string;
  deliveryCountry: string;
  requirements: string;
  status: "pending" | "quoted" | "negotiating" | "won" | "lost" | "cancelled";
  createdAt: string;
  updatedAt: string;
  responses: RFQResponse[];
  category: string;
}

export interface RFQResponse {
  id: string;
  rfqId: string;
  supplierId: string;
  supplierName: string;
  quotedPrice: number;
  currency: string;
  deliveryTime: string;
  paymentTerms: string[];
  message: string;
  createdAt: string;
  updatedAt: string;
  status: "pending" | "accepted" | "rejected" | "countered";
}

export interface Inquiry {
  id: string;
  productId?: string;
  productName: string;
  supplierId: string;
  supplierName: string;
  buyerId: string;
  buyerName: string;
  buyerCompany: string;
  buyerEmail: string;
  buyerPhone: string;
  message: string;
  quantity?: number;
  requirements?: string;
  status: "new" | "read" | "replied" | "closed";
  createdAt: string;
  repliedAt?: string;
}

export interface AnalyticsData {
  totalUsers: number;
  totalSuppliers: number;
  totalProducts: number;
  totalOrders: number;
  totalRevenue: number;
  activeRFQs: number;
  pendingInquiries: number;
  conversionRate: number;
  monthlyData: MonthlyData[];
  categoryDistribution: CategoryData[];
  countryDistribution: CountryData[];
  topSuppliers: TopSupplierData[];
  topProducts: TopProductData[];
}

export interface MonthlyData {
  month: string;
  rfqs: number;
  inquiries: number;
  orders: number;
  revenue: number;
  buyers: number;
}

export interface CategoryData {
  name: string;
  count: number;
  revenue: number;
  growth: number;
}

export interface CountryData {
  country: string;
  suppliers: number;
  products: number;
  flag: string;
}

export interface TopSupplierData {
  id: string;
  name: string;
  logo: string;
  products: number;
  orders: number;
  revenue: number;
  rating: number;
}

export interface TopProductData {
  id: string;
  name: string;
  views: number;
  inquiries: number;
  price: number;
  image: string;
}
