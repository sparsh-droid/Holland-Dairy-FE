import { Return, ReturnItem, ReturnReason, ReturnSummary } from '@/types';
import { mockCustomers } from './customers';
import { mockProducts } from './products';

export const mockReturns: Return[] = [
  {
    id: '1',
    returnNumber: 'RET001',
    orderId: '1',
    customerId: '1',
    customer: mockCustomers[0],
    returnDate: '2024-01-16T14:30:00Z',
    reason: 'damaged' as ReturnReason,
    items: [
      {
        id: '1',
        productId: '1',
        product: mockProducts[0],
        quantity: 2,
        unitPrice: 45.00,
        reason: 'damaged' as ReturnReason,
        condition: 'damaged',
        batchNumber: 'BATCH001',
        expiryDate: '2024-02-15',
      },
    ],
    status: 'approved',
    totalAmount: 90.00,
    creditNoteNumber: 'CN001',
    notes: 'Packaging damaged during transport, products leaked',
    syncStatus: 'synced',
  },
  {
    id: '2',
    returnNumber: 'RET002',
    customerId: '2',
    customer: mockCustomers[1],
    returnDate: '2024-01-15T11:20:00Z',
    reason: 'expired' as ReturnReason,
    items: [
      {
        id: '2',
        productId: '3',
        product: mockProducts[2],
        quantity: 10,
        unitPrice: 18.00,
        reason: 'expired' as ReturnReason,
        condition: 'expired',
        batchNumber: 'BATCH003',
        expiryDate: '2024-01-14',
      },
    ],
    status: 'approved',
    totalAmount: 180.00,
    creditNoteNumber: 'CN002',
    notes: 'Products expired before sale, customer noticed expiry date',
    syncStatus: 'synced',
  },
  {
    id: '3',
    returnNumber: 'RET003',
    customerId: '3',
    customer: mockCustomers[2],
    returnDate: '2024-01-14T16:45:00Z',
    reason: 'excess_stock' as ReturnReason,
    items: [
      {
        id: '3',
        productId: '5',
        product: mockProducts[4],
        quantity: 5,
        unitPrice: 75.00,
        reason: 'excess_stock' as ReturnReason,
        condition: 'sellable',
        batchNumber: 'BATCH005',
        expiryDate: '2024-03-01',
      },
    ],
    status: 'pending',
    totalAmount: 375.00,
    notes: 'Customer over-ordered, wants to return excess stock',
    syncStatus: 'pending',
  },
  {
    id: '4',
    returnNumber: 'RET004',
    customerId: '4',
    customer: mockCustomers[3],
    returnDate: '2024-01-13T09:15:00Z',
    reason: 'wrong_product' as ReturnReason,
    items: [
      {
        id: '4',
        productId: '4',
        product: mockProducts[3],
        quantity: 15,
        unitPrice: 20.00,
        reason: 'wrong_product' as ReturnReason,
        condition: 'sellable',
        batchNumber: 'BATCH004',
        expiryDate: '2024-01-28',
      },
    ],
    status: 'approved',
    totalAmount: 300.00,
    creditNoteNumber: 'CN003',
    notes: 'Customer ordered strawberry yogurt but received natural yogurt',
    syncStatus: 'synced',
  },
  {
    id: '5',
    returnNumber: 'RET005',
    customerId: '5',
    customer: mockCustomers[4],
    returnDate: '2024-01-16T13:00:00Z',
    reason: 'quality_issue' as ReturnReason,
    items: [
      {
        id: '5',
        productId: '2',
        product: mockProducts[1],
        quantity: 6,
        unitPrice: 25.00,
        reason: 'quality_issue' as ReturnReason,
        condition: 'damaged',
        batchNumber: 'BATCH002',
        expiryDate: '2024-02-10',
      },
    ],
    status: 'pending',
    totalAmount: 150.00,
    notes: 'Customer complained about unusual taste and smell',
    syncStatus: 'pending',
  },
];

export const getReturns = (): Promise<Return[]> => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(mockReturns), 500);
  });
};

export const getReturnById = (id: string): Promise<Return | null> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const returnItem = mockReturns.find(r => r.id === id);
      resolve(returnItem || null);
    }, 300);
  });
};

export const getReturnsByCustomer = (customerId: string): Promise<Return[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const filtered = mockReturns.filter(r => r.customerId === customerId);
      resolve(filtered);
    }, 400);
  });
};

export const createReturn = (returnData: Partial<Return>): Promise<Return> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const newReturn: Return = {
        id: Date.now().toString(),
        returnNumber: `RET${String(mockReturns.length + 1).padStart(3, '0')}`,
        customerId: returnData.customerId!,
        customer: mockCustomers.find(c => c.id === returnData.customerId)!,
        returnDate: new Date().toISOString(),
        reason: returnData.reason!,
        items: returnData.items || [],
        status: 'pending',
        totalAmount: returnData.totalAmount || 0,
        notes: returnData.notes || '',
        syncStatus: 'pending',
        ...returnData,
      };
      mockReturns.push(newReturn);
      resolve(newReturn);
    }, 800);
  });
};

export const updateReturnStatus = (id: string, status: string, creditNoteNumber?: string): Promise<Return> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const returnItem = mockReturns.find(r => r.id === id);
      if (returnItem) {
        returnItem.status = status as any;
        if (creditNoteNumber) {
          returnItem.creditNoteNumber = creditNoteNumber;
        }
        returnItem.syncStatus = 'synced';
        resolve(returnItem);
      } else {
        reject(new Error('Return not found'));
      }
    }, 400);
  });
};

export const getReturnSummary = (): Promise<ReturnSummary> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const totalReturns = mockReturns.length;
      const pendingReturns = mockReturns.filter(r => r.status === 'pending').length;
      const approvedReturns = mockReturns.filter(r => r.status === 'approved').length;
      const totalReturnValue = mockReturns.reduce((sum, r) => sum + r.totalAmount, 0);
      const pendingValue = mockReturns
        .filter(r => r.status === 'pending')
        .reduce((sum, r) => sum + r.totalAmount, 0);
      
      // Return reasons breakdown
      const reasonBreakdown = mockReturns.reduce((acc, r) => {
        acc[r.reason] = (acc[r.reason] || 0) + 1;
        return acc;
      }, {} as Record<string, number>);
      
      const summary: ReturnSummary = {
        totalReturns,
        pendingReturns,
        approvedReturns,
        totalReturnValue,
        pendingValue,
        reasonBreakdown,
        returnRate: 2.5, // Mock return rate percentage
      };
      
      resolve(summary);
    }, 300);
  });
};