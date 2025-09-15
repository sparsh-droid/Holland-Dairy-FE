import { StockItem, StockLocation } from '@/types';
import { mockProducts } from './products';

export const mockStockLocations: StockLocation[] = [
  {
    id: 'VAN001',
    name: 'Van #001 - Route A',
    type: 'van',
    code: 'VAN001',
  },
  {
    id: 'VAN002',
    name: 'Van #002 - Route B',
    type: 'van',
    code: 'VAN002',
  },
  {
    id: 'DEPOT001',
    name: 'Main Depot - Addis Ababa',
    type: 'depot',
    code: 'DEPOT001',
  },
  {
    id: 'WAREHOUSE001',
    name: 'Central Warehouse',
    type: 'warehouse',
    code: 'WH001',
  },
];

export const mockVanStock: StockItem[] = [
  {
    id: '1',
    productId: '1',
    product: mockProducts[0],
    location: mockStockLocations[0],
    quantity: 48,
    reservedQuantity: 24,
    availableQuantity: 24,
    batchNumber: 'BATCH001',
    expiryDate: '2024-02-15',
    lastUpdated: '2024-01-16T08:00:00Z',
  },
  {
    id: '2',
    productId: '2',
    product: mockProducts[1],
    location: mockStockLocations[0],
    quantity: 72,
    reservedQuantity: 12,
    availableQuantity: 60,
    batchNumber: 'BATCH002',
    expiryDate: '2024-02-10',
    lastUpdated: '2024-01-16T08:00:00Z',
  },
  {
    id: '3',
    productId: '3',
    product: mockProducts[2],
    location: mockStockLocations[0],
    quantity: 100,
    reservedQuantity: 50,
    availableQuantity: 50,
    batchNumber: 'BATCH003',
    expiryDate: '2024-01-25',
    lastUpdated: '2024-01-16T08:00:00Z',
  },
  {
    id: '4',
    productId: '4',
    product: mockProducts[3],
    location: mockStockLocations[0],
    quantity: 80,
    reservedQuantity: 20,
    availableQuantity: 60,
    batchNumber: 'BATCH004',
    expiryDate: '2024-01-28',
    lastUpdated: '2024-01-16T08:00:00Z',
  },
  {
    id: '5',
    productId: '5',
    product: mockProducts[4],
    location: mockStockLocations[0],
    quantity: 15,
    reservedQuantity: 0,
    availableQuantity: 15,
    batchNumber: 'BATCH005',
    expiryDate: '2024-03-01',
    lastUpdated: '2024-01-16T08:00:00Z',
  },
  // Van 2 Stock
  {
    id: '6',
    productId: '1',
    product: mockProducts[0],
    location: mockStockLocations[1],
    quantity: 36,
    reservedQuantity: 0,
    availableQuantity: 36,
    batchNumber: 'BATCH006',
    expiryDate: '2024-02-18',
    lastUpdated: '2024-01-16T08:00:00Z',
  },
  {
    id: '7',
    productId: '6',
    product: mockProducts[5],
    location: mockStockLocations[1],
    quantity: 20,
    reservedQuantity: 0,
    availableQuantity: 20,
    batchNumber: 'BATCH007',
    expiryDate: '2024-02-20',
    lastUpdated: '2024-01-16T08:00:00Z',
  },
];

export const mockDepotStock: StockItem[] = [
  {
    id: '8',
    productId: '1',
    product: mockProducts[0],
    location: mockStockLocations[2],
    quantity: 500,
    reservedQuantity: 100,
    availableQuantity: 400,
    batchNumber: 'BATCH001',
    expiryDate: '2024-02-15',
    lastUpdated: '2024-01-16T06:00:00Z',
  },
  {
    id: '9',
    productId: '2',
    product: mockProducts[1],
    location: mockStockLocations[2],
    quantity: 800,
    reservedQuantity: 150,
    availableQuantity: 650,
    batchNumber: 'BATCH002',
    expiryDate: '2024-02-10',
    lastUpdated: '2024-01-16T06:00:00Z',
  },
  {
    id: '10',
    productId: '3',
    product: mockProducts[2],
    location: mockStockLocations[2],
    quantity: 1200,
    reservedQuantity: 200,
    availableQuantity: 1000,
    batchNumber: 'BATCH003',
    expiryDate: '2024-01-25',
    lastUpdated: '2024-01-16T06:00:00Z',
  },
  {
    id: '11',
    productId: '4',
    product: mockProducts[3],
    location: mockStockLocations[2],
    quantity: 600,
    reservedQuantity: 100,
    availableQuantity: 500,
    batchNumber: 'BATCH004',
    expiryDate: '2024-01-28',
    lastUpdated: '2024-01-16T06:00:00Z',
  },
  {
    id: '12',
    productId: '5',
    product: mockProducts[4],
    location: mockStockLocations[2],
    quantity: 200,
    reservedQuantity: 25,
    availableQuantity: 175,
    batchNumber: 'BATCH005',
    expiryDate: '2024-03-01',
    lastUpdated: '2024-01-16T06:00:00Z',
  },
  {
    id: '13',
    productId: '6',
    product: mockProducts[5],
    location: mockStockLocations[2],
    quantity: 150,
    reservedQuantity: 30,
    availableQuantity: 120,
    batchNumber: 'BATCH007',
    expiryDate: '2024-02-20',
    lastUpdated: '2024-01-16T06:00:00Z',
  },
  {
    id: '14',
    productId: '7',
    product: mockProducts[6],
    location: mockStockLocations[2],
    quantity: 300,
    reservedQuantity: 50,
    availableQuantity: 250,
    batchNumber: 'BATCH008',
    expiryDate: '2024-02-25',
    lastUpdated: '2024-01-16T06:00:00Z',
  },
  {
    id: '15',
    productId: '8',
    product: mockProducts[7],
    location: mockStockLocations[2],
    quantity: 100,
    reservedQuantity: 20,
    availableQuantity: 80,
    batchNumber: 'BATCH009',
    expiryDate: '2024-03-15',
    lastUpdated: '2024-01-16T06:00:00Z',
  },
];

export const getVanStock = (vanId?: string): Promise<StockItem[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      if (vanId) {
        const filtered = mockVanStock.filter(item => item.location.id === vanId);
        resolve(filtered);
      } else {
        resolve(mockVanStock);
      }
    }, 500);
  });
};

export const getDepotStock = (): Promise<StockItem[]> => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(mockDepotStock), 500);
  });
};

export const getStockByProduct = (productId: string): Promise<StockItem[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const allStock = [...mockVanStock, ...mockDepotStock];
      const filtered = allStock.filter(item => item.productId === productId);
      resolve(filtered);
    }, 400);
  });
};

export const updateStock = (stockId: string, quantity: number): Promise<StockItem> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const allStock = [...mockVanStock, ...mockDepotStock];
      const stockItem = allStock.find(item => item.id === stockId);
      if (stockItem) {
        stockItem.quantity = quantity;
        stockItem.availableQuantity = quantity - stockItem.reservedQuantity;
        stockItem.lastUpdated = new Date().toISOString();
        resolve(stockItem);
      } else {
        reject(new Error('Stock item not found'));
      }
    }, 300);
  });
};