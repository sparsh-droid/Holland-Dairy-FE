import { Promotion, PromotionType, PromotionCondition, PromotionBenefit } from '@/types';

export const mockPromotions: Promotion[] = [
  {
    id: '1',
    name: 'Buy 2 Get 1 Free - Milk',
    description: 'Buy 2 Holland Fresh Milk 1L and get 1 free',
    type: 'buy_get' as PromotionType,
    startDate: '2024-01-01T00:00:00Z',
    endDate: '2024-01-31T23:59:59Z',
    conditions: [
      {
        type: 'min_quantity',
        value: 2,
        productIds: ['1'],
      },
    ] as PromotionCondition[],
    benefits: [
      {
        type: 'free_product',
        value: 1,
        productId: '1',
        freeQuantity: 1,
      },
    ] as PromotionBenefit[],
    status: 'active',
    applicableCustomers: ['1', '2', '5'], // retail customers
    applicableProducts: ['1'],
  },
  {
    id: '2',
    name: 'Volume Discount - Yogurt',
    description: '10% discount on yogurt orders above 50 units',
    type: 'volume_discount' as PromotionType,
    startDate: '2024-01-15T00:00:00Z',
    endDate: '2024-02-15T23:59:59Z',
    conditions: [
      {
        type: 'min_quantity',
        value: 50,
        productIds: ['3', '4'],
      },
    ] as PromotionCondition[],
    benefits: [
      {
        type: 'percentage_discount',
        value: 10,
      },
    ] as PromotionBenefit[],
    status: 'active',
    applicableCustomers: [], // all customers
    applicableProducts: ['3', '4'],
  },
  {
    id: '3',
    name: 'Wholesale Cheese Special',
    description: 'ETB 5 off per unit for cheese orders above ETB 1000',
    type: 'discount' as PromotionType,
    startDate: '2024-01-10T00:00:00Z',
    endDate: '2024-01-25T23:59:59Z',
    conditions: [
      {
        type: 'min_amount',
        value: 1000,
        productIds: ['5', '6'],
      },
    ] as PromotionCondition[],
    benefits: [
      {
        type: 'fixed_discount',
        value: 5,
      },
    ] as PromotionBenefit[],
    status: 'active',
    applicableCustomers: ['3', '4'], // wholesale and distributor
    applicableProducts: ['5', '6'],
  },
  {
    id: '4',
    name: 'New Year Ice Cream Bonanza',
    description: '15% cashback on all ice cream purchases',
    type: 'cashback' as PromotionType,
    startDate: '2024-01-01T00:00:00Z',
    endDate: '2024-01-07T23:59:59Z',
    conditions: [
      {
        type: 'min_quantity',
        value: 1,
        productIds: ['8', '9'],
      },
    ] as PromotionCondition[],
    benefits: [
      {
        type: 'cashback',
        value: 15,
      },
    ] as PromotionBenefit[],
    status: 'expired',
    applicableCustomers: [],
    applicableProducts: ['8', '9'],
  },
];

export const getPromotions = (): Promise<Promotion[]> => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(mockPromotions), 500);
  });
};

export const getActivePromotions = (): Promise<Promotion[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const active = mockPromotions.filter(p => p.status === 'active');
      resolve(active);
    }, 400);
  });
};

export const getApplicablePromotions = (customerId: string, productIds: string[]): Promise<Promotion[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const applicable = mockPromotions.filter(promo => {
        if (promo.status !== 'active') return false;
        
        // Check if customer is applicable
        if (promo.applicableCustomers.length > 0 && !promo.applicableCustomers.includes(customerId)) {
          return false;
        }
        
        // Check if any product is applicable
        const hasApplicableProduct = promo.applicableProducts.some(pid => productIds.includes(pid));
        return promo.applicableProducts.length === 0 || hasApplicableProduct;
      });
      resolve(applicable);
    }, 300);
  });
};

export const calculatePromotionDiscount = (promotion: Promotion, orderItems: any[]): number => {
  // Simple promotion calculation logic
  let discount = 0;
  
  promotion.benefits.forEach(benefit => {
    switch (benefit.type) {
      case 'percentage_discount':
        const applicableItems = orderItems.filter(item => 
          promotion.applicableProducts.length === 0 || 
          promotion.applicableProducts.includes(item.productId)
        );
        const applicableTotal = applicableItems.reduce((sum, item) => sum + item.lineTotal, 0);
        discount += (applicableTotal * benefit.value) / 100;
        break;
        
      case 'fixed_discount':
        const applicableQty = orderItems
          .filter(item => promotion.applicableProducts.includes(item.productId))
          .reduce((sum, item) => sum + item.quantity, 0);
        discount += applicableQty * benefit.value;
        break;
        
      case 'cashback':
        // Cashback is handled separately in payment processing
        break;
    }
  });
  
  return discount;
};