import { z } from 'zod';

// Return Reason Schema
export const returnReasonSchema = z.enum([
  'damaged',
  'expired',
  'wrong_product',
  'excess_stock',
  'quality_issue',
  'other'
]);

// Return Item Condition Schema
export const returnItemConditionSchema = z.enum([
  'sellable',
  'damaged',
  'expired'
]);

// Return Status Schema
export const returnStatusSchema = z.enum([
  'pending',
  'approved',
  'rejected',
  'processed'
]);

// Return Item Schema
export const returnItemSchema = z.object({
  id: z.string().min(1, 'Item ID is required'),
  productId: z.string().min(1, 'Product ID is required'),
  quantity: z.number()
    .min(1, 'Quantity must be at least 1')
    .max(10000, 'Quantity cannot exceed 10,000'),
  unitPrice: z.number()
    .min(0, 'Unit price cannot be negative')
    .max(100000, 'Unit price cannot exceed 100,000'),
  reason: returnReasonSchema,
  condition: returnItemConditionSchema,
  batchNumber: z.string().optional(),
  expiryDate: z.string().optional(),
});

// Create Return Item Schema (for form validation)
export const createReturnItemSchema = returnItemSchema.omit({ id: true });

// Return Schema
export const returnSchema = z.object({
  id: z.string().min(1, 'Return ID is required'),
  returnNumber: z.string().min(1, 'Return number is required'),
  orderId: z.string().optional(),
  customerId: z.string().min(1, 'Customer ID is required'),
  returnDate: z.string().min(1, 'Return date is required'),
  reason: returnReasonSchema,
  items: z.array(returnItemSchema)
    .min(1, 'At least one item is required')
    .max(50, 'Cannot have more than 50 items in a single return'),
  status: returnStatusSchema,
  totalAmount: z.number()
    .min(0, 'Total amount cannot be negative')
    .max(1000000, 'Total amount cannot exceed 1,000,000'),
  creditNoteNumber: z.string().optional(),
  notes: z.string().max(1000, 'Notes cannot exceed 1000 characters').optional(),
  syncStatus: z.enum(['synced', 'pending', 'failed']),
});

// Create Return Schema (for form validation)
export const createReturnSchema = z.object({
  customerId: z.string().min(1, 'Customer is required'),
  orderId: z.string().optional(),
  reason: returnReasonSchema,
  items: z.array(createReturnItemSchema)
    .min(1, 'At least one item is required')
    .max(50, 'Cannot have more than 50 items in a single return'),
  totalAmount: z.number()
    .min(0.01, 'Total amount must be greater than 0')
    .max(1000000, 'Total amount cannot exceed 1,000,000'),
  notes: z.string().max(1000, 'Notes cannot exceed 1000 characters').optional(),
});

// Update Return Status Schema
export const updateReturnStatusSchema = z.object({
  status: returnStatusSchema,
  creditNoteNumber: z.string().optional(),
  notes: z.string().max(1000, 'Notes cannot exceed 1000 characters').optional(),
});

// Return Filter Schema
export const returnFilterSchema = z.object({
  search: z.string().optional(),
  status: z.union([returnStatusSchema, z.literal('all')]).optional(),
  reason: z.union([returnReasonSchema, z.literal('all')]).optional(),
  customerId: z.string().optional(),
  dateFrom: z.string().optional(),
  dateTo: z.string().optional(),
  minAmount: z.number().min(0).optional(),
  maxAmount: z.number().min(0).optional(),
});

// Return Summary Schema
export const returnSummarySchema = z.object({
  totalReturns: z.number().min(0),
  pendingReturns: z.number().min(0),
  approvedReturns: z.number().min(0),
  rejectedReturns: z.number().min(0).optional(),
  processedReturns: z.number().min(0).optional(),
  totalReturnValue: z.number().min(0),
  pendingValue: z.number().min(0),
  reasonBreakdown: z.record(z.string(), z.number()),
  returnRate: z.number().min(0).max(100),
  averageProcessingTime: z.number().min(0).optional(),
});

// Return Analytics Schema
export const returnAnalyticsSchema = z.object({
  dateRange: z.enum(['7', '30', '90', '365']),
  groupBy: z.enum(['day', 'week', 'month']).optional(),
  includeReasons: z.boolean().optional(),
  includeCustomers: z.boolean().optional(),
  includeProducts: z.boolean().optional(),
});

// Credit Note Schema
export const creditNoteSchema = z.object({
  id: z.string().min(1, 'Credit note ID is required'),
  creditNoteNumber: z.string().min(1, 'Credit note number is required'),
  returnId: z.string().min(1, 'Return ID is required'),
  customerId: z.string().min(1, 'Customer ID is required'),
  issueDate: z.string().min(1, 'Issue date is required'),
  amount: z.number()
    .min(0.01, 'Amount must be greater than 0')
    .max(1000000, 'Amount cannot exceed 1,000,000'),
  vatAmount: z.number().min(0).optional(),
  totalAmount: z.number()
    .min(0.01, 'Total amount must be greater than 0')
    .max(1000000, 'Total amount cannot exceed 1,000,000'),
  status: z.enum(['draft', 'issued', 'applied', 'cancelled']),
  notes: z.string().max(1000, 'Notes cannot exceed 1000 characters').optional(),
});

// Return Approval Schema
export const returnApprovalSchema = z.object({
  returnId: z.string().min(1, 'Return ID is required'),
  action: z.enum(['approve', 'reject']),
  notes: z.string().max(1000, 'Notes cannot exceed 1000 characters').optional(),
  generateCreditNote: z.boolean().optional(),
  adjustInventory: z.boolean().optional(),
});

// Bulk Return Action Schema
export const bulkReturnActionSchema = z.object({
  returnIds: z.array(z.string().min(1))
    .min(1, 'At least one return must be selected')
    .max(100, 'Cannot process more than 100 returns at once'),
  action: z.enum(['approve', 'reject', 'process', 'export']),
  notes: z.string().max(1000, 'Notes cannot exceed 1000 characters').optional(),
});

// Return Export Schema
export const returnExportSchema = z.object({
  format: z.enum(['csv', 'excel', 'pdf']),
  dateFrom: z.string().optional(),
  dateTo: z.string().optional(),
  status: z.union([returnStatusSchema, z.literal('all')]).optional(),
  reason: z.union([returnReasonSchema, z.literal('all')]).optional(),
  includeItems: z.boolean().optional(),
  includeCustomerDetails: z.boolean().optional(),
});

// Return Quality Metrics Schema
export const returnQualityMetricsSchema = z.object({
  period: z.enum(['week', 'month', 'quarter', 'year']),
  returnRate: z.number().min(0).max(100),
  averageReturnValue: z.number().min(0),
  topReasons: z.array(z.object({
    reason: returnReasonSchema,
    count: z.number().min(0),
    percentage: z.number().min(0).max(100),
  })),
  customerImpact: z.object({
    affectedCustomers: z.number().min(0),
    repeatReturns: z.number().min(0),
    customerSatisfactionImpact: z.number().min(0).max(10).optional(),
  }),
  financialImpact: z.object({
    totalValue: z.number().min(0),
    creditNotesIssued: z.number().min(0),
    inventoryAdjustments: z.number(),
  }),
});

// Type exports for use in components
export type ReturnReason = z.infer<typeof returnReasonSchema>;
export type ReturnItemCondition = z.infer<typeof returnItemConditionSchema>;
export type ReturnStatus = z.infer<typeof returnStatusSchema>;
export type ReturnItem = z.infer<typeof returnItemSchema>;
export type CreateReturnItem = z.infer<typeof createReturnItemSchema>;
export type Return = z.infer<typeof returnSchema>;
export type CreateReturn = z.infer<typeof createReturnSchema>;
export type UpdateReturnStatus = z.infer<typeof updateReturnStatusSchema>;
export type ReturnFilter = z.infer<typeof returnFilterSchema>;
export type ReturnSummary = z.infer<typeof returnSummarySchema>;
export type ReturnAnalytics = z.infer<typeof returnAnalyticsSchema>;
export type CreditNote = z.infer<typeof creditNoteSchema>;
export type ReturnApproval = z.infer<typeof returnApprovalSchema>;
export type BulkReturnAction = z.infer<typeof bulkReturnActionSchema>;
export type ReturnExport = z.infer<typeof returnExportSchema>;
export type ReturnQualityMetrics = z.infer<typeof returnQualityMetricsSchema>;

// Validation helper functions
export const validateReturn = (data: unknown) => {
  return returnSchema.safeParse(data);
};

export const validateCreateReturn = (data: unknown) => {
  return createReturnSchema.safeParse(data);
};

export const validateReturnFilter = (data: unknown) => {
  return returnFilterSchema.safeParse(data);
};

export const validateReturnApproval = (data: unknown) => {
  return returnApprovalSchema.safeParse(data);
};

export const validateBulkReturnAction = (data: unknown) => {
  return bulkReturnActionSchema.safeParse(data);
};

// Custom validation rules
export const customReturnValidations = {
  // Validate that return date is not in the future
  validateReturnDate: (date: string) => {
    const returnDate = new Date(date);
    const today = new Date();
    today.setHours(23, 59, 59, 999); // End of today
    
    if (returnDate > today) {
      return { isValid: false, error: 'Return date cannot be in the future' };
    }
    return { isValid: true };
  },

  // Validate that return items have valid expiry dates
  validateExpiryDates: (items: CreateReturnItem[]) => {
    const errors: string[] = [];
    
    items.forEach((item, index) => {
      if (item.expiryDate) {
        const expiryDate = new Date(item.expiryDate);
        const today = new Date();
        
        if (item.reason === 'expired' && expiryDate > today) {
          errors.push(`Item ${index + 1}: Expiry date must be in the past for expired items`);
        }
      }
    });
    
    return {
      isValid: errors.length === 0,
      errors
    };
  },

  // Validate return value against items
  validateReturnValue: (items: CreateReturnItem[], totalAmount: number) => {
    const calculatedTotal = items.reduce((sum, item) => sum + (item.quantity * item.unitPrice), 0);
    const tolerance = 0.01; // Allow for small rounding differences
    
    if (Math.abs(calculatedTotal - totalAmount) > tolerance) {
      return {
        isValid: false,
        error: `Total amount (${totalAmount}) does not match calculated total (${calculatedTotal.toFixed(2)})`
      };
    }
    
    return { isValid: true };
  },

  // Validate return reason consistency
  validateReasonConsistency: (items: CreateReturnItem[], mainReason: ReturnReason) => {
    const inconsistentItems = items.filter(item => {
      // Allow individual item reasons to be more specific than main reason
      if (mainReason === 'quality_issue') {
        return !['quality_issue', 'damaged', 'expired'].includes(item.reason);
      }
      return item.reason !== mainReason;
    });
    
    if (inconsistentItems.length > 0) {
      return {
        isValid: false,
        error: `Some items have reasons inconsistent with main return reason: ${mainReason}`
      };
    }
    
    return { isValid: true };
  }
};