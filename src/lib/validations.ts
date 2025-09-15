import { z } from 'zod';

// Base schemas
export const addressSchema = z.object({
  street: z.string().min(1, 'Street address is required'),
  city: z.string().min(1, 'City is required'),
  region: z.string().min(1, 'Region is required'),
  postalCode: z.string().optional(),
  country: z.string().min(1, 'Country is required'),
});

export const contactInfoSchema = z.object({
  phone: z.string().min(10, 'Phone number must be at least 10 digits').regex(/^\+?[\d\s-()]+$/, 'Invalid phone number format'),
  email: z.string().email('Invalid email address').optional().or(z.literal('')),
  contactPerson: z.string().min(1, 'Contact person is required'),
});

export const geoLocationSchema = z.object({
  latitude: z.number().min(-90).max(90),
  longitude: z.number().min(-180).max(180),
  accuracy: z.number().positive().optional(),
  timestamp: z.string().datetime(),
});

// Customer validation schemas
export const creditProfileSchema = z.object({
  creditLimit: z.number().min(0, 'Credit limit must be non-negative'),
  currentBalance: z.number().min(0, 'Current balance must be non-negative'),
  paymentTerms: z.number().int().min(1, 'Payment terms must be at least 1 day').max(365, 'Payment terms cannot exceed 365 days'),
  creditStatus: z.enum(['good', 'warning', 'blocked']),
});

export const customerSchema = z.object({
  id: z.string().optional(),
  name: z.string().min(2, 'Customer name must be at least 2 characters').max(100, 'Customer name cannot exceed 100 characters'),
  code: z.string().optional(),
  type: z.enum(['retail', 'wholesale', 'distributor']),
  address: addressSchema,
  contact: contactInfoSchema,
  creditProfile: creditProfileSchema,
  geoLocation: geoLocationSchema.optional(),
  status: z.enum(['active', 'inactive', 'suspended']),
  createdAt: z.string().datetime().optional(),
  updatedAt: z.string().datetime().optional(),
});

export const customerFormSchema = z.object({
  name: z.string().min(2, 'Customer name must be at least 2 characters').max(100, 'Customer name cannot exceed 100 characters'),
  type: z.enum(['retail', 'wholesale', 'distributor']),
  contactPerson: z.string().min(1, 'Contact person is required'),
  phone: z.string().min(10, 'Phone number must be at least 10 digits').regex(/^\+?[\d\s-()]+$/, 'Invalid phone number format'),
  email: z.string().email('Invalid email address').optional().or(z.literal('')),
  street: z.string().min(1, 'Street address is required'),
  city: z.string().min(1, 'City is required'),
  region: z.string().min(1, 'Region is required'),
  country: z.string().min(1, 'Country is required'),
  creditLimit: z.number().min(0, 'Credit limit must be non-negative'),
  paymentTerms: z.number().int().min(1, 'Payment terms must be at least 1 day').max(365, 'Payment terms cannot exceed 365 days'),
  status: z.enum(['active', 'inactive', 'suspended']),
});

// Product validation schemas
export const productCategorySchema = z.object({
  id: z.string(),
  name: z.string().min(1, 'Category name is required'),
  code: z.string().min(1, 'Category code is required'),
});

export const productSchema = z.object({
  id: z.string().optional(),
  code: z.string().optional(),
  name: z.string().min(2, 'Product name must be at least 2 characters').max(100, 'Product name cannot exceed 100 characters'),
  description: z.string().max(500, 'Description cannot exceed 500 characters').optional(),
  category: productCategorySchema,
  unit: z.string().min(1, 'Unit is required'),
  basePrice: z.number().positive('Base price must be positive'),
  vatRate: z.number().min(0, 'VAT rate must be non-negative').max(1, 'VAT rate cannot exceed 100%'),
  status: z.enum(['active', 'inactive', 'discontinued']),
  batchTracked: z.boolean(),
  expiryTracked: z.boolean(),
  createdAt: z.string().datetime().optional(),
  updatedAt: z.string().datetime().optional(),
});

export const productFormSchema = z.object({
  name: z.string().min(2, 'Product name must be at least 2 characters').max(100, 'Product name cannot exceed 100 characters'),
  description: z.string().max(500, 'Description cannot exceed 500 characters').optional(),
  categoryId: z.string().min(1, 'Category is required'),
  unit: z.string().min(1, 'Unit is required'),
  basePrice: z.number().positive('Base price must be positive'),
  vatRate: z.number().min(0, 'VAT rate must be non-negative').max(100, 'VAT rate cannot exceed 100%'),
  status: z.enum(['active', 'inactive', 'discontinued']),
  batchTracked: z.boolean(),
  expiryTracked: z.boolean(),
});

// Order validation schemas
export const orderItemSchema = z.object({
  id: z.string().optional(),
  productId: z.string().min(1, 'Product is required'),
  quantity: z.number().positive('Quantity must be positive'),
  unitPrice: z.number().positive('Unit price must be positive'),
  discount: z.number().min(0, 'Discount must be non-negative').max(100, 'Discount cannot exceed 100%'),
  vatRate: z.number().min(0, 'VAT rate must be non-negative').max(1, 'VAT rate cannot exceed 100%'),
  lineTotal: z.number().min(0, 'Line total must be non-negative'),
  batchNumber: z.string().optional(),
  expiryDate: z.string().datetime().optional(),
});

export const orderSchema = z.object({
  id: z.string().optional(),
  orderNumber: z.string().optional(),
  customerId: z.string().min(1, 'Customer is required'),
  orderDate: z.string().datetime(),
  deliveryDate: z.string().datetime().optional(),
  status: z.enum(['draft', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled']),
  items: z.array(orderItemSchema).min(1, 'At least one item is required'),
  subtotal: z.number().min(0, 'Subtotal must be non-negative'),
  vatAmount: z.number().min(0, 'VAT amount must be non-negative'),
  discountAmount: z.number().min(0, 'Discount amount must be non-negative'),
  total: z.number().positive('Total must be positive'),
  paymentStatus: z.enum(['pending', 'partial', 'paid', 'overdue']),
  deliveryStatus: z.enum(['pending', 'in_transit', 'delivered', 'failed']),
  salesRepId: z.string().min(1, 'Sales representative is required'),
  notes: z.string().max(1000, 'Notes cannot exceed 1000 characters').optional(),
});

export const orderFormSchema = z.object({
  customerId: z.string().min(1, 'Customer is required'),
  deliveryDate: z.string().optional(),
  items: z.array(z.object({
    productId: z.string().min(1, 'Product is required'),
    quantity: z.number().positive('Quantity must be positive'),
    unitPrice: z.number().positive('Unit price must be positive'),
    discount: z.number().min(0, 'Discount must be non-negative').max(100, 'Discount cannot exceed 100%'),
  })).min(1, 'At least one item is required'),
  notes: z.string().max(1000, 'Notes cannot exceed 1000 characters').optional(),
});

// Payment validation schemas
export const paymentSchema = z.object({
  id: z.string().optional(),
  orderId: z.string().optional(),
  customerId: z.string().min(1, 'Customer is required'),
  amount: z.number().positive('Amount must be positive'),
  paymentMethod: z.enum(['cash', 'cheque', 'bank_transfer', 'mobile_money', 'card']),
  paymentDate: z.string().datetime(),
  reference: z.string().min(1, 'Reference is required'),
  status: z.enum(['pending', 'completed', 'failed', 'cancelled']),
  notes: z.string().max(500, 'Notes cannot exceed 500 characters').optional(),
});

export const paymentFormSchema = z.object({
  customerId: z.string().min(1, 'Customer is required'),
  orderId: z.string().optional(),
  amount: z.number().positive('Amount must be positive'),
  paymentMethod: z.enum(['cash', 'cheque', 'bank_transfer', 'mobile_money', 'card']),
  reference: z.string().min(1, 'Reference is required'),
  notes: z.string().max(500, 'Notes cannot exceed 500 characters').optional(),
});

// Promotion validation schemas
export const promotionConditionSchema = z.object({
  type: z.enum(['min_quantity', 'min_amount', 'product_mix']),
  value: z.number().positive('Condition value must be positive'),
  productIds: z.array(z.string()).optional(),
});

export const promotionBenefitSchema = z.object({
  type: z.enum(['percentage_discount', 'fixed_discount', 'free_product', 'cashback']),
  value: z.number().positive('Benefit value must be positive'),
  productId: z.string().optional(),
  freeQuantity: z.number().positive().optional(),
});

export const promotionSchema = z.object({
  id: z.string().optional(),
  name: z.string().min(2, 'Promotion name must be at least 2 characters').max(100, 'Promotion name cannot exceed 100 characters'),
  description: z.string().min(10, 'Description must be at least 10 characters').max(500, 'Description cannot exceed 500 characters'),
  type: z.enum(['discount', 'buy_get', 'volume_discount', 'cashback']),
  startDate: z.string().datetime(),
  endDate: z.string().datetime(),
  conditions: z.array(promotionConditionSchema).min(1, 'At least one condition is required'),
  benefits: z.array(promotionBenefitSchema).min(1, 'At least one benefit is required'),
  status: z.enum(['active', 'inactive', 'expired']),
  applicableCustomers: z.array(z.string()),
  applicableProducts: z.array(z.string()),
}).refine((data) => new Date(data.endDate) > new Date(data.startDate), {
  message: 'End date must be after start date',
  path: ['endDate'],
});

export const promotionFormSchema = z.object({
  name: z.string().min(2, 'Promotion name must be at least 2 characters').max(100, 'Promotion name cannot exceed 100 characters'),
  description: z.string().min(10, 'Description must be at least 10 characters').max(500, 'Description cannot exceed 500 characters'),
  type: z.enum(['discount', 'buy_get', 'volume_discount', 'cashback']),
  startDate: z.string().min(1, 'Start date is required'),
  endDate: z.string().min(1, 'End date is required'),
  discountType: z.enum(['percentage_discount', 'fixed_discount']),
  discountValue: z.number().positive('Discount value must be positive'),
  minQuantity: z.number().positive('Minimum quantity must be positive').optional(),
  minAmount: z.number().positive('Minimum amount must be positive').optional(),
  applicableCustomers: z.array(z.string()),
  applicableProducts: z.array(z.string()),
  status: z.enum(['active', 'inactive']),
}).refine((data) => new Date(data.endDate) > new Date(data.startDate), {
  message: 'End date must be after start date',
  path: ['endDate'],
});

// Return validation schemas
export const returnItemSchema = z.object({
  id: z.string().optional(),
  productId: z.string().min(1, 'Product is required'),
  quantity: z.number().positive('Quantity must be positive'),
  unitPrice: z.number().positive('Unit price must be positive'),
  reason: z.enum(['damaged', 'expired', 'wrong_product', 'excess_stock', 'quality_issue', 'other']),
  condition: z.enum(['sellable', 'damaged', 'expired']),
  batchNumber: z.string().optional(),
  expiryDate: z.string().datetime().optional(),
});

export const returnSchema = z.object({
  id: z.string().optional(),
  returnNumber: z.string().optional(),
  orderId: z.string().optional(),
  customerId: z.string().min(1, 'Customer is required'),
  returnDate: z.string().datetime(),
  reason: z.enum(['damaged', 'expired', 'wrong_product', 'excess_stock', 'quality_issue', 'other']),
  items: z.array(returnItemSchema).min(1, 'At least one item is required'),
  status: z.enum(['pending', 'approved', 'rejected', 'processed']),
  totalAmount: z.number().min(0, 'Total amount must be non-negative'),
  creditNoteNumber: z.string().optional(),
  notes: z.string().max(1000, 'Notes cannot exceed 1000 characters').optional(),
});

export const returnFormSchema = z.object({
  customerId: z.string().min(1, 'Customer is required'),
  orderId: z.string().optional(),
  reason: z.enum(['damaged', 'expired', 'wrong_product', 'excess_stock', 'quality_issue', 'other']),
  items: z.array(z.object({
    productId: z.string().min(1, 'Product is required'),
    quantity: z.number().positive('Quantity must be positive'),
    reason: z.enum(['damaged', 'expired', 'wrong_product', 'excess_stock', 'quality_issue', 'other']),
    condition: z.enum(['sellable', 'damaged', 'expired']),
  })).min(1, 'At least one item is required'),
  notes: z.string().max(1000, 'Notes cannot exceed 1000 characters').optional(),
});

// Route validation schemas
export const routeCustomerSchema = z.object({
  customerId: z.string().min(1, 'Customer is required'),
  sequence: z.number().int().positive('Sequence must be positive'),
  estimatedTime: z.number().positive('Estimated time must be positive'),
  visitFrequency: z.enum(['daily', 'weekly', 'monthly']),
});

export const routeSchema = z.object({
  id: z.string().optional(),
  name: z.string().min(2, 'Route name must be at least 2 characters').max(100, 'Route name cannot exceed 100 characters'),
  code: z.string().optional(),
  salesRepId: z.string().min(1, 'Sales representative is required'),
  customers: z.array(routeCustomerSchema).min(1, 'At least one customer is required'),
  estimatedDuration: z.number().positive('Estimated duration must be positive'),
  distance: z.number().positive('Distance must be positive'),
  status: z.enum(['active', 'inactive']),
});

export const routeFormSchema = z.object({
  name: z.string().min(2, 'Route name must be at least 2 characters').max(100, 'Route name cannot exceed 100 characters'),
  salesRepId: z.string().min(1, 'Sales representative is required'),
  customers: z.array(z.object({
    customerId: z.string().min(1, 'Customer is required'),
    sequence: z.number().int().positive('Sequence must be positive'),
    estimatedTime: z.number().positive('Estimated time must be positive'),
    visitFrequency: z.enum(['daily', 'weekly', 'monthly']),
  })).min(1, 'At least one customer is required'),
  status: z.enum(['active', 'inactive']),
});

// Asset validation schemas
export const assetSchema = z.object({
  id: z.string().optional(),
  name: z.string().min(2, 'Asset name must be at least 2 characters').max(100, 'Asset name cannot exceed 100 characters'),
  type: z.enum(['fridge', 'cooler', 'signage', 'display', 'pos_material']),
  code: z.string().optional(),
  customerId: z.string().min(1, 'Customer is required'),
  status: z.enum(['active', 'inactive', 'maintenance', 'removed']),
  condition: z.enum(['excellent', 'good', 'fair', 'poor', 'damaged']),
  location: z.string().min(1, 'Location is required'),
  installDate: z.string().datetime().optional(),
  lastAuditDate: z.string().datetime().optional(),
  photos: z.array(z.string()),
  notes: z.string().max(1000, 'Notes cannot exceed 1000 characters').optional(),
});

export const assetFormSchema = z.object({
  name: z.string().min(2, 'Asset name must be at least 2 characters').max(100, 'Asset name cannot exceed 100 characters'),
  type: z.enum(['fridge', 'cooler', 'signage', 'display', 'pos_material']),
  customerId: z.string().min(1, 'Customer is required'),
  status: z.enum(['active', 'inactive', 'maintenance', 'removed']),
  condition: z.enum(['excellent', 'good', 'fair', 'poor', 'damaged']),
  location: z.string().min(1, 'Location is required'),
  installDate: z.string().optional(),
  notes: z.string().max(1000, 'Notes cannot exceed 1000 characters').optional(),
});

// Competitor validation schemas
export const competitorProductSchema = z.object({
  name: z.string().min(1, 'Product name is required'),
  brand: z.string().min(1, 'Brand is required'),
  price: z.number().positive('Price must be positive'),
  availability: z.enum(['in_stock', 'out_of_stock', 'limited']),
});

export const competitorPricingSchema = z.object({
  productName: z.string().min(1, 'Product name is required'),
  competitorPrice: z.number().positive('Competitor price must be positive'),
  ourPrice: z.number().positive('Our price must be positive'),
  priceDifference: z.number(),
});

export const competitorEntrySchema = z.object({
  id: z.string().optional(),
  customerId: z.string().min(1, 'Customer is required'),
  competitorName: z.string().min(2, 'Competitor name must be at least 2 characters').max(100, 'Competitor name cannot exceed 100 characters'),
  products: z.array(competitorProductSchema).min(1, 'At least one product is required'),
  promotions: z.array(z.string()),
  pricing: z.array(competitorPricingSchema),
  photos: z.array(z.string()),
  notes: z.string().min(10, 'Notes must be at least 10 characters').max(1000, 'Notes cannot exceed 1000 characters'),
  capturedBy: z.string().min(1, 'Captured by is required'),
  capturedAt: z.string().datetime(),
});

export const competitorFormSchema = z.object({
  customerId: z.string().min(1, 'Customer is required'),
  competitorName: z.string().min(2, 'Competitor name must be at least 2 characters').max(100, 'Competitor name cannot exceed 100 characters'),
  products: z.array(z.object({
    name: z.string().min(1, 'Product name is required'),
    brand: z.string().min(1, 'Brand is required'),
    price: z.number().positive('Price must be positive'),
    availability: z.enum(['in_stock', 'out_of_stock', 'limited']),
  })).min(1, 'At least one product is required'),
  promotions: z.array(z.string()),
  notes: z.string().min(10, 'Notes must be at least 10 characters').max(1000, 'Notes cannot exceed 1000 characters'),
});

// User and authentication schemas
export const userSchema = z.object({
  id: z.string(),
  username: z.string().min(3, 'Username must be at least 3 characters').max(50, 'Username cannot exceed 50 characters'),
  email: z.string().email('Invalid email address'),
  role: z.enum(['admin', 'supervisor', 'sales_rep']),
  name: z.string().min(2, 'Name must be at least 2 characters').max(100, 'Name cannot exceed 100 characters'),
  avatar: z.string().optional(),
});

export const loginSchema = z.object({
  username: z.string().min(1, 'Username is required'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export const changePasswordSchema = z.object({
  currentPassword: z.string().min(1, 'Current password is required'),
  newPassword: z.string().min(6, 'New password must be at least 6 characters'),
  confirmPassword: z.string().min(1, 'Please confirm your password'),
}).refine((data) => data.newPassword === data.confirmPassword, {
  message: 'Passwords do not match',
  path: ['confirmPassword'],
});

// Export all form schema types
export type CustomerFormData = z.infer<typeof customerFormSchema>;
export type ProductFormData = z.infer<typeof productFormSchema>;
export type OrderFormData = z.infer<typeof orderFormSchema>;
export type PaymentFormData = z.infer<typeof paymentFormSchema>;
export type PromotionFormData = z.infer<typeof promotionFormSchema>;
export type ReturnFormData = z.infer<typeof returnFormSchema>;
export type RouteFormData = z.infer<typeof routeFormSchema>;
export type AssetFormData = z.infer<typeof assetFormSchema>;
export type CompetitorFormData = z.infer<typeof competitorFormSchema>;
export type LoginFormData = z.infer<typeof loginSchema>;
export type ChangePasswordFormData = z.infer<typeof changePasswordSchema>;