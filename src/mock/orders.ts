import { Order, OrderItem, OrderStatus, PaymentStatus, DeliveryStatus } from '@/types';
import { mockCustomers } from './customers';
import { mockProducts } from './products';

export const mockOrders: Order[] = [
  {
    id: '1',
    orderNumber: 'ORD001',
    customerId: '1',
    customer: mockCustomers[0],
    orderDate: '2024-01-16T08:30:00Z',
    deliveryDate: '2024-01-17T10:00:00Z',
    status: 'confirmed' as OrderStatus,
    items: [
      {
        id: '1',
        productId: '1',
        product: mockProducts[0],
        quantity: 24,
        unitPrice: 45.00,
        discount: 0,
        vatRate: 15,
        lineTotal: 1080.00,
        batchNumber: 'BATCH001',
        expiryDate: '2024-02-15',
      },
      {
        id: '2',
        productId: '3',
        product: mockProducts[2],
        quantity: 50,
        unitPrice: 18.00,
        discount: 0,
        vatRate: 15,
        lineTotal: 900.00,
      },
    ],
    subtotal: 1980.00,
    vatAmount: 297.00,
    discountAmount: 0,
    total: 2277.00,
    paymentStatus: 'partial' as PaymentStatus,
    deliveryStatus: 'pending' as DeliveryStatus,
    salesRepId: 'REP001',
    notes: 'Regular weekly order',
    promotions: [],
    syncStatus: 'synced',
    createdAt: '2024-01-16T08:30:00Z',
    updatedAt: '2024-01-16T08:30:00Z',
  },
  {
    id: '2',
    orderNumber: 'ORD002',
    customerId: '2',
    customer: mockCustomers[1],
    orderDate: '2024-01-16T10:15:00Z',
    deliveryDate: '2024-01-17T14:00:00Z',
    status: 'processing' as OrderStatus,
    items: [
      {
        id: '3',
        productId: '2',
        product: mockProducts[1],
        quantity: 12,
        unitPrice: 25.00,
        discount: 0,
        vatRate: 15,
        lineTotal: 300.00,
      },
      {
        id: '4',
        productId: '4',
        product: mockProducts[3],
        quantity: 20,
        unitPrice: 20.00,
        discount: 0,
        vatRate: 15,
        lineTotal: 400.00,
      },
    ],
    subtotal: 700.00,
    vatAmount: 105.00,
    discountAmount: 0,
    total: 805.00,
    paymentStatus: 'pending' as PaymentStatus,
    deliveryStatus: 'pending' as DeliveryStatus,
    salesRepId: 'REP001',
    promotions: [],
    syncStatus: 'synced',
    createdAt: '2024-01-16T10:15:00Z',
    updatedAt: '2024-01-16T10:15:00Z',
  },
  {
    id: '3',
    orderNumber: 'ORD003',
    customerId: '3',
    customer: mockCustomers[2],
    orderDate: '2024-01-15T14:20:00Z',
    deliveryDate: '2024-01-16T09:00:00Z',
    status: 'delivered' as OrderStatus,
    items: [
      {
        id: '5',
        productId: '1',
        product: mockProducts[0],
        quantity: 100,
        unitPrice: 40.00,
        discount: 200.00,
        vatRate: 15,
        lineTotal: 3800.00,
      },
      {
        id: '6',
        productId: '5',
        product: mockProducts[4],
        quantity: 25,
        unitPrice: 75.00,
        discount: 0,
        vatRate: 15,
        lineTotal: 1875.00,
      },
    ],
    subtotal: 5675.00,
    vatAmount: 851.25,
    discountAmount: 200.00,
    total: 6326.25,
    paymentStatus: 'paid' as PaymentStatus,
    deliveryStatus: 'delivered' as DeliveryStatus,
    salesRepId: 'REP002',
    notes: 'Bulk wholesale order with volume discount',
    promotions: [],
    syncStatus: 'synced',
    createdAt: '2024-01-15T14:20:00Z',
    updatedAt: '2024-01-16T09:30:00Z',
  },
];

export const getOrders = (): Promise<Order[]> => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(mockOrders), 500);
  });
};

export const getOrderById = (id: string): Promise<Order | null> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const order = mockOrders.find(o => o.id === id);
      resolve(order || null);
    }, 300);
  });
};

export const createOrder = (orderData: Partial<Order>): Promise<Order> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const newOrder: Order = {
        id: Date.now().toString(),
        orderNumber: `ORD${String(mockOrders.length + 1).padStart(3, '0')}`,
        customerId: orderData.customerId!,
        customer: mockCustomers.find(c => c.id === orderData.customerId)!,
        orderDate: new Date().toISOString(),
        status: 'draft' as OrderStatus,
        items: orderData.items || [],
        subtotal: orderData.subtotal || 0,
        vatAmount: orderData.vatAmount || 0,
        discountAmount: orderData.discountAmount || 0,
        total: orderData.total || 0,
        paymentStatus: 'pending' as PaymentStatus,
        deliveryStatus: 'pending' as DeliveryStatus,
        salesRepId: 'REP001',
        promotions: [],
        syncStatus: 'pending',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        ...orderData,
      };
      mockOrders.push(newOrder);
      resolve(newOrder);
    }, 800);
  });
};