import { Payment, PaymentMethod } from '@/types';
import { mockCustomers } from './customers';

export const mockPayments: Payment[] = [
  {
    id: '1',
    orderId: '1',
    customerId: '1',
    amount: 1500.00,
    paymentMethod: 'cash' as PaymentMethod,
    paymentDate: '2024-01-16T09:30:00Z',
    reference: 'CASH001',
    status: 'completed',
    notes: 'Partial payment for order ORD001',
    syncStatus: 'synced',
    createdAt: '2024-01-16T09:30:00Z',
  },
  {
    id: '2',
    orderId: '3',
    customerId: '3',
    amount: 6326.25,
    paymentMethod: 'bank_transfer' as PaymentMethod,
    paymentDate: '2024-01-16T10:15:00Z',
    reference: 'TXN123456789',
    status: 'completed',
    notes: 'Full payment for wholesale order',
    syncStatus: 'synced',
    createdAt: '2024-01-16T10:15:00Z',
  },
  {
    id: '3',
    customerId: '2',
    amount: 500.00,
    paymentMethod: 'mobile_money' as PaymentMethod,
    paymentDate: '2024-01-15T16:45:00Z',
    reference: 'MM789012345',
    status: 'completed',
    notes: 'Account payment - no specific order',
    syncStatus: 'synced',
    createdAt: '2024-01-15T16:45:00Z',
  },
  {
    id: '4',
    orderId: '2',
    customerId: '2',
    amount: 805.00,
    paymentMethod: 'cheque' as PaymentMethod,
    paymentDate: '2024-01-16T14:20:00Z',
    reference: 'CHQ001234',
    status: 'pending',
    notes: 'Cheque payment - pending clearance',
    syncStatus: 'pending',
    createdAt: '2024-01-16T14:20:00Z',
  },
  {
    id: '5',
    customerId: '4',
    amount: 2500.00,
    paymentMethod: 'cash' as PaymentMethod,
    paymentDate: '2024-01-15T11:30:00Z',
    reference: 'CASH002',
    status: 'completed',
    notes: 'Advance payment',
    syncStatus: 'synced',
    createdAt: '2024-01-15T11:30:00Z',
  },
  {
    id: '6',
    customerId: '7',
    amount: 100.00,
    paymentMethod: 'bank_transfer' as PaymentMethod,
    paymentDate: '2025-09-12T07:23:00Z',
    reference: 'TXN987654321',
    status: 'completed',
    notes: 'Bank transfer payment',
    syncStatus: 'synced',
    createdAt: '2025-09-12T07:23:00Z',
  },
  {
    id: '7',
    orderId: '1757662300849',
    customerId: '7',
    amount: 51.00,
    paymentMethod: 'cash' as PaymentMethod,
    paymentDate: '2025-09-12T01:02:00Z',
    reference: 'CASH003',
    status: 'completed',
    notes: 'Cash payment for order',
    syncStatus: 'synced',
    createdAt: '2025-09-12T01:02:00Z',
  },
];

export const getPayments = (): Promise<Payment[]> => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(mockPayments), 500);
  });
};

export const getPaymentById = (id: string): Promise<Payment | null> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const payment = mockPayments.find(p => p.id === id);
      resolve(payment || null);
    }, 300);
  });
};

export const getPaymentsByCustomer = (customerId: string): Promise<Payment[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const filtered = mockPayments.filter(p => p.customerId === customerId);
      resolve(filtered);
    }, 400);
  });
};

export const createPayment = (paymentData: Partial<Payment>): Promise<Payment> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      // Determine status based on payment method
      const getPaymentStatus = (method: PaymentMethod): 'completed' | 'pending' => {
        switch (method) {
          case 'cash':
          case 'mobile_money':
          case 'card':
            return 'completed'; // Instant payment methods
          case 'cheque':
          case 'bank_transfer':
            return 'pending'; // Methods that require clearance
          default:
            return 'pending';
        }
      };

      const status = paymentData.status || getPaymentStatus(paymentData.paymentMethod!);
      const syncStatus = status === 'completed' ? 'synced' : 'pending';

      const newPayment: Payment = {
        id: Date.now().toString(),
        customerId: paymentData.customerId!,
        amount: paymentData.amount!,
        paymentMethod: paymentData.paymentMethod!,
        paymentDate: new Date().toISOString(),
        reference: paymentData.reference || `REF${Date.now()}`,
        status,
        syncStatus,
        createdAt: new Date().toISOString(),
        ...paymentData,
      };
      mockPayments.push(newPayment);
      resolve(newPayment);
    }, 800);
  });
};

// Payment summary data
export const getPaymentSummary = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const today = new Date().toISOString().split('T')[0];
      const todayPayments = mockPayments.filter(p => 
        p.paymentDate.startsWith(today) && p.status === 'completed'
      );
      
      const totalCollected = todayPayments.reduce((sum, p) => sum + p.amount, 0);
      const pendingPayments = mockPayments.filter(p => p.status === 'pending');
      const totalPending = pendingPayments.reduce((sum, p) => sum + p.amount, 0);
      
      resolve({
        todayCollected: totalCollected,
        pendingAmount: totalPending,
        pendingCount: pendingPayments.length,
        totalTransactions: todayPayments.length,
      });
    }, 300);
  });
};