import { Product, ProductCategory, PriceList } from '@/types';

export const mockCategories: ProductCategory[] = [
  { id: '1', name: 'Fresh Milk', code: 'MILK' },
  { id: '2', name: 'Yogurt', code: 'YOGURT' },
  { id: '3', name: 'Cheese', code: 'CHEESE' },
  { id: '4', name: 'Butter', code: 'BUTTER' },
  { id: '5', name: 'Ice Cream', code: 'ICECREAM' },
];

export const mockProducts: Product[] = [
  {
    id: '1',
    code: 'MILK001',
    name: 'Holland Fresh Milk 1L',
    description: 'Premium fresh milk in 1-liter packaging',
    category: mockCategories[0],
    unit: 'Liter',
    basePrice: 45.00,
    vatRate: 15,
    status: 'active',
    batchTracked: true,
    expiryTracked: true,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-15T10:00:00Z',
  },
  {
    id: '2',
    code: 'MILK002',
    name: 'Holland Fresh Milk 500ml',
    description: 'Premium fresh milk in 500ml packaging',
    category: mockCategories[0],
    unit: 'Bottle',
    basePrice: 25.00,
    vatRate: 15,
    status: 'active',
    batchTracked: true,
    expiryTracked: true,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-15T10:00:00Z',
  },
  {
    id: '3',
    code: 'YOG001',
    name: 'Holland Natural Yogurt 200g',
    description: 'Creamy natural yogurt',
    category: mockCategories[1],
    unit: 'Cup',
    basePrice: 18.00,
    vatRate: 15,
    status: 'active',
    batchTracked: true,
    expiryTracked: true,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-15T10:00:00Z',
  },
  {
    id: '4',
    code: 'YOG002',
    name: 'Holland Strawberry Yogurt 200g',
    description: 'Delicious strawberry flavored yogurt',
    category: mockCategories[1],
    unit: 'Cup',
    basePrice: 20.00,
    vatRate: 15,
    status: 'active',
    batchTracked: true,
    expiryTracked: true,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-15T10:00:00Z',
  },
  {
    id: '5',
    code: 'CHE001',
    name: 'Holland Cheddar Cheese 250g',
    description: 'Aged cheddar cheese block',
    category: mockCategories[2],
    unit: 'Block',
    basePrice: 85.00,
    vatRate: 15,
    status: 'active',
    batchTracked: true,
    expiryTracked: true,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-15T10:00:00Z',
  },
  {
    id: '6',
    code: 'CHE002',
    name: 'Holland Mozzarella Cheese 200g',
    description: 'Fresh mozzarella cheese',
    category: mockCategories[2],
    unit: 'Pack',
    basePrice: 75.00,
    vatRate: 15,
    status: 'active',
    batchTracked: true,
    expiryTracked: true,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-15T10:00:00Z',
  },
  {
    id: '7',
    code: 'BUT001',
    name: 'Holland Salted Butter 250g',
    description: 'Premium salted butter',
    category: mockCategories[3],
    unit: 'Pack',
    basePrice: 65.00,
    vatRate: 15,
    status: 'active',
    batchTracked: true,
    expiryTracked: true,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-15T10:00:00Z',
  },
  {
    id: '8',
    code: 'ICE001',
    name: 'Holland Vanilla Ice Cream 500ml',
    description: 'Premium vanilla ice cream',
    category: mockCategories[4],
    unit: 'Tub',
    basePrice: 95.00,
    vatRate: 15,
    status: 'active',
    batchTracked: true,
    expiryTracked: true,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-15T10:00:00Z',
  },
  {
    id: '9',
    code: 'ICE002',
    name: 'Holland Chocolate Ice Cream 500ml',
    description: 'Rich chocolate ice cream',
    category: mockCategories[4],
    unit: 'Tub',
    basePrice: 98.00,
    vatRate: 15,
    status: 'active',
    batchTracked: true,
    expiryTracked: true,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-15T10:00:00Z',
  },
  {
    id: '10',
    code: 'MILK003',
    name: 'Holland Skimmed Milk 1L',
    description: 'Low-fat skimmed milk',
    category: mockCategories[0],
    unit: 'Liter',
    basePrice: 42.00,
    vatRate: 15,
    status: 'active',
    batchTracked: true,
    expiryTracked: true,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-15T10:00:00Z',
  },
];

export const mockPriceLists: PriceList[] = [
  {
    id: '1',
    name: 'Retail Price List',
    customerType: 'retail',
    effectiveDate: '2024-01-01T00:00:00Z',
    prices: [
      { productId: '1', price: 45.00, minQuantity: 1 },
      { productId: '2', price: 25.00, minQuantity: 1 },
      { productId: '3', price: 18.00, minQuantity: 1 },
      { productId: '4', price: 20.00, minQuantity: 1 },
      { productId: '5', price: 85.00, minQuantity: 1 },
      { productId: '6', price: 75.00, minQuantity: 1 },
      { productId: '7', price: 65.00, minQuantity: 1 },
      { productId: '8', price: 95.00, minQuantity: 1 },
      { productId: '9', price: 98.00, minQuantity: 1 },
      { productId: '10', price: 42.00, minQuantity: 1 },
    ],
  },
  {
    id: '2',
    name: 'Wholesale Price List',
    customerType: 'wholesale',
    effectiveDate: '2024-01-01T00:00:00Z',
    prices: [
      { productId: '1', price: 40.00, minQuantity: 12 },
      { productId: '2', price: 22.00, minQuantity: 24 },
      { productId: '3', price: 16.00, minQuantity: 20 },
      { productId: '4', price: 18.00, minQuantity: 20 },
      { productId: '5', price: 75.00, minQuantity: 10 },
      { productId: '6', price: 68.00, minQuantity: 12 },
      { productId: '7', price: 58.00, minQuantity: 15 },
      { productId: '8', price: 85.00, minQuantity: 8 },
      { productId: '9', price: 88.00, minQuantity: 8 },
      { productId: '10', price: 38.00, minQuantity: 12 },
    ],
  },
  {
    id: '3',
    name: 'Distributor Price List',
    customerType: 'distributor',
    effectiveDate: '2024-01-01T00:00:00Z',
    prices: [
      { productId: '1', price: 35.00, minQuantity: 50 },
      { productId: '2', price: 20.00, minQuantity: 100 },
      { productId: '3', price: 14.00, minQuantity: 50 },
      { productId: '4', price: 16.00, minQuantity: 50 },
      { productId: '5', price: 68.00, minQuantity: 25 },
      { productId: '6', price: 62.00, minQuantity: 30 },
      { productId: '7', price: 52.00, minQuantity: 40 },
      { productId: '8', price: 78.00, minQuantity: 20 },
      { productId: '9', price: 82.00, minQuantity: 20 },
      { productId: '10', price: 33.00, minQuantity: 50 },
    ],
  },
];

export const getProducts = (): Promise<Product[]> => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(mockProducts), 500);
  });
};

export const getProductById = (id: string): Promise<Product | null> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const product = mockProducts.find(p => p.id === id);
      resolve(product || null);
    }, 300);
  });
};

export const getProductsByCategory = (categoryId: string): Promise<Product[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const filtered = mockProducts.filter(p => p.category.id === categoryId);
      resolve(filtered);
    }, 400);
  });
};

export const searchProducts = (query: string): Promise<Product[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const filtered = mockProducts.filter(product =>
        product.name.toLowerCase().includes(query.toLowerCase()) ||
        product.code.toLowerCase().includes(query.toLowerCase()) ||
        product.description?.toLowerCase().includes(query.toLowerCase())
      );
      resolve(filtered);
    }, 400);
  });
};

export const getPriceList = (customerType: string): Promise<PriceList | null> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const priceList = mockPriceLists.find(pl => pl.customerType === customerType);
      resolve(priceList || null);
    }, 300);
  });
};

export const getProductPrice = (productId: string, customerType: string, quantity: number): Promise<number> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const priceList = mockPriceLists.find(pl => pl.customerType === customerType);
      if (priceList) {
        const productPrice = priceList.prices.find(p => 
          p.productId === productId && quantity >= p.minQuantity
        );
        if (productPrice) {
          resolve(productPrice.price);
          return;
        }
      }
      
      // Fallback to base price
      const product = mockProducts.find(p => p.id === productId);
      resolve(product?.basePrice || 0);
    }, 200);
  });
};