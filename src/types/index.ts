// User and Authentication Types
export interface User {
  id: string;
  username: string;
  email: string;
  role: UserRole;
  name: string;
  avatar?: string;
  permissions: Permission[];
}

export type UserRole = 'admin' | 'supervisor' | 'sales_rep';

export interface Permission {
  module: string;
  actions: string[];
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  token: string | null;
}

// Customer Types
export interface Customer {
  id: string;
  name: string;
  code: string;
  type: 'retail' | 'wholesale' | 'distributor';
  address: Address;
  contact: ContactInfo;
  creditProfile: CreditProfile;
  geoLocation?: GeoLocation;
  status: 'active' | 'inactive' | 'suspended';
  createdAt: string;
  updatedAt: string;
}

export interface Address {
  street: string;
  city: string;
  region: string;
  postalCode?: string;
  country: string;
}

export interface ContactInfo {
  phone: string;
  email?: string;
  contactPerson: string;
}

export interface CreditProfile {
  creditLimit: number;
  currentBalance: number;
  paymentTerms: number; // days
  creditStatus: 'good' | 'warning' | 'blocked';
}

export interface GeoLocation {
  latitude: number;
  longitude: number;
  accuracy?: number;
  timestamp: string;
}

// Product Types
export interface Product {
  id: string;
  code: string;
  name: string;
  description?: string;
  category: ProductCategory;
  unit: string;
  basePrice: number;
  vatRate: number;
  status: 'active' | 'inactive' | 'discontinued';
  batchTracked: boolean;
  expiryTracked: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ProductCategory {
  id: string;
  name: string;
  code: string;
}

export interface PriceList {
  id: string;
  name: string;
  customerType: string;
  effectiveDate: string;
  expiryDate?: string;
  prices: ProductPrice[];
}

export interface ProductPrice {
  productId: string;
  price: number;
  minQuantity: number;
  maxQuantity?: number;
}

// Order Types
export interface Order {
  id: string;
  orderNumber: string;
  customerId: string;
  customer: Customer;
  orderDate: string;
  deliveryDate?: string;
  status: OrderStatus;
  items: OrderItem[];
  subtotal: number;
  vatAmount: number;
  discountAmount: number;
  total: number;
  paymentStatus: PaymentStatus;
  deliveryStatus: DeliveryStatus;
  salesRepId: string;
  notes?: string;
  promotions: AppliedPromotion[];
  syncStatus: SyncStatus;
  createdAt: string;
  updatedAt: string;
}

export type OrderStatus = 'draft' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
export type PaymentStatus = 'pending' | 'partial' | 'paid' | 'overdue';
export type DeliveryStatus = 'pending' | 'in_transit' | 'delivered' | 'failed';
export type SyncStatus = 'synced' | 'pending' | 'failed';

export interface OrderItem {
  id: string;
  productId: string;
  product: Product;
  quantity: number;
  unitPrice: number;
  discount: number;
  vatRate: number;
  lineTotal: number;
  batchNumber?: string;
  expiryDate?: string;
}

// Inventory Types
export interface StockItem {
  id: string;
  productId: string;
  product: Product;
  location: StockLocation;
  quantity: number;
  reservedQuantity: number;
  availableQuantity: number;
  batchNumber?: string;
  expiryDate?: string;
  lastUpdated: string;
}

export interface StockLocation {
  id: string;
  name: string;
  type: 'depot' | 'van' | 'warehouse';
  code: string;
}

// Payment Types
export interface Payment {
  id: string;
  orderId?: string;
  customerId: string;
  amount: number;
  paymentMethod: PaymentMethod;
  paymentDate: string;
  reference: string;
  status: 'pending' | 'completed' | 'failed' | 'cancelled';
  notes?: string;
  syncStatus: SyncStatus;
  createdAt: string;
}

export type PaymentMethod = 'cash' | 'cheque' | 'bank_transfer' | 'mobile_money' | 'card';

// Promotion Types
export interface Promotion {
  id: string;
  name: string;
  description: string;
  type: PromotionType;
  startDate: string;
  endDate: string;
  conditions: PromotionCondition[];
  benefits: PromotionBenefit[];
  status: 'active' | 'inactive' | 'expired';
  applicableCustomers: string[];
  applicableProducts: string[];
}

export type PromotionType = 'discount' | 'buy_get' | 'volume_discount' | 'cashback';

export interface PromotionCondition {
  type: 'min_quantity' | 'min_amount' | 'product_mix';
  value: number;
  productIds?: string[];
}

export interface PromotionBenefit {
  type: 'percentage_discount' | 'fixed_discount' | 'free_product' | 'cashback';
  value: number;
  productId?: string;
  freeQuantity?: number;
}

export interface AppliedPromotion {
  promotionId: string;
  promotion: Promotion;
  discountAmount: number;
  appliedItems: string[];
}

// Route and Journey Types
export interface Route {
  id: string;
  name: string;
  code: string;
  salesRepId: string;
  customers: RouteCustomer[];
  estimatedDuration: number; // minutes
  distance: number; // km
  status: 'active' | 'inactive';
}

export interface RouteCustomer {
  customerId: string;
  customer: Customer;
  sequence: number;
  estimatedTime: number; // minutes
  visitFrequency: 'daily' | 'weekly' | 'monthly';
}

export interface Journey {
  id: string;
  routeId: string;
  salesRepId: string;
  date: string;
  startTime?: string;
  endTime?: string;
  status: 'planned' | 'in_progress' | 'completed' | 'cancelled';
  visits: Visit[];
  totalDistance: number;
  totalDuration: number;
}

export interface Visit {
  id: string;
  customerId: string;
  customer: Customer;
  plannedTime: string;
  actualArrival?: string;
  actualDeparture?: string;
  status: 'planned' | 'in_progress' | 'completed' | 'skipped';
  orders: Order[];
  notes?: string;
  geoLocation?: GeoLocation;
  photos?: string[];
}

// Asset (POSM) Types
export interface Asset {
  id: string;
  name: string;
  type: AssetType;
  code: string;
  customerId: string;
  customer: Customer;
  status: AssetStatus;
  condition: AssetCondition;
  location: string;
  installDate?: string;
  lastAuditDate?: string;
  photos: string[];
  notes?: string;
}

export type AssetType = 'fridge' | 'cooler' | 'signage' | 'display' | 'pos_material';
export type AssetStatus = 'active' | 'inactive' | 'maintenance' | 'removed';
export type AssetCondition = 'excellent' | 'good' | 'fair' | 'poor' | 'damaged';

export interface AssetAudit {
  id: string;
  assetId: string;
  auditDate: string;
  auditorId: string;
  condition: AssetCondition;
  status: AssetStatus;
  photos: string[];
  notes?: string;
  issues: string[];
  actionRequired?: string;
}

// Competitor Intelligence Types
export interface CompetitorEntry {
  id: string;
  customerId: string;
  customer: Customer;
  competitorName: string;
  products: CompetitorProduct[];
  promotions: string[];
  pricing: CompetitorPricing[];
  photos: string[];
  notes: string;
  capturedBy: string;
  capturedAt: string;
  syncStatus: SyncStatus;
}

export interface CompetitorProduct {
  name: string;
  brand: string;
  price: number;
  availability: 'in_stock' | 'out_of_stock' | 'limited';
}

export interface CompetitorPricing {
  productName: string;
  competitorPrice: number;
  ourPrice: number;
  priceDifference: number;
}

// Return Types
export interface Return {
  id: string;
  returnNumber: string;
  orderId?: string;
  customerId: string;
  customer: Customer;
  returnDate: string;
  reason: ReturnReason;
  items: ReturnItem[];
  status: 'pending' | 'approved' | 'rejected' | 'processed';
  totalAmount: number;
  creditNoteNumber?: string;
  notes?: string;
  syncStatus: SyncStatus;
}

export type ReturnReason = 'damaged' | 'expired' | 'wrong_product' | 'excess_stock' | 'quality_issue' | 'other';

export interface ReturnItem {
  id: string;
  productId: string;
  product: Product;
  quantity: number;
  unitPrice: number;
  reason: ReturnReason;
  condition: 'sellable' | 'damaged' | 'expired';
  batchNumber?: string;
  expiryDate?: string;
}

// Return Summary Types
export interface ReturnSummary {
  totalReturns: number;
  pendingReturns: number;
  approvedReturns: number;
  totalReturnValue: number;
  pendingValue: number;
  reasonBreakdown: Record<string, number>;
  returnRate: number;
}

// Notification Types
export interface Notification {
  id: string;
  title: string;
  message: string;
  type: NotificationType;
  priority: NotificationPriority;
  userId: string;
  read: boolean;
  actionUrl?: string;
  data?: Record<string, any>;
  createdAt: string;
  readAt?: string;
}

export type NotificationType = 'order' | 'payment' | 'stock' | 'route' | 'system' | 'promotion';
export type NotificationPriority = 'low' | 'medium' | 'high' | 'urgent';

// Dashboard KPI Types
export interface KPICard {
  title: string;
  value: number | string;
  change?: number;
  changeType?: 'increase' | 'decrease';
  icon: string;
  color: string;
  format?: 'currency' | 'number' | 'percentage';
}

export interface ChartData {
  name: string;
  value: number;
  [key: string]: any;
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  errors?: string[];
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

// Filter and Search Types
export interface FilterOptions {
  search?: string;
  status?: string;
  dateFrom?: string;
  dateTo?: string;
  customerId?: string;
  productId?: string;
  salesRepId?: string;
  [key: string]: any;
}

export interface SortOptions {
  field: string;
  direction: 'asc' | 'desc';
}

// Offline Storage Types
export interface OfflineRecord {
  id: string;
  type: 'order' | 'payment' | 'visit' | 'asset_audit' | 'competitor_entry';
  data: any;
  timestamp: string;
  syncAttempts: number;
  lastSyncAttempt?: string;
  syncError?: string;
}

// Localization Types
export interface LocaleConfig {
  code: string;
  name: string;
  flag: string;
  rtl: boolean;
}

export type SupportedLocale = 'en' | 'am'; // English, Amharic