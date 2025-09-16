import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Minus, Search, ShoppingCart, Calculator, Tag, X } from 'lucide-react';
import { Customer, Product, OrderItem, Order } from '@/types';
import { mockCustomers } from '@/mock/customers';
import { mockProducts } from '@/mock/products';
import { getApplicablePromotions, calculatePromotionDiscount } from '@/mock/promotions';
import { createOrder } from '@/mock/orders';

const NewOrder: React.FC = () => {
  const navigate = useNavigate();
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [customerSearch, setCustomerSearch] = useState('');
  const [productSearch, setProductSearch] = useState('');
  const [orderItems, setOrderItems] = useState<OrderItem[]>([]);
  const [availablePromotions, setAvailablePromotions] = useState<any[]>([]);
  const [appliedPromotions, setAppliedPromotions] = useState<any[]>([]);
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const filteredCustomers = mockCustomers.filter(customer =>
    customer.name.toLowerCase().includes(customerSearch.toLowerCase()) ||
    customer.code.toLowerCase().includes(customerSearch.toLowerCase())
  );

  const filteredProducts = mockProducts.filter(product =>
    product.name.toLowerCase().includes(productSearch.toLowerCase()) ||
    product.code.toLowerCase().includes(productSearch.toLowerCase())
  );

  // Load applicable promotions when customer or items change
  useEffect(() => {
    if (selectedCustomer && orderItems.length > 0) {
      const productIds = orderItems.map(item => item.productId);
      getApplicablePromotions(selectedCustomer.id, productIds).then(setAvailablePromotions);
    }
  }, [selectedCustomer, orderItems]);

  const addProduct = (product: Product) => {
    const existingItem = orderItems.find(item => item.productId === product.id);
    
    if (existingItem) {
      updateQuantity(existingItem.id, existingItem.quantity + 1);
    } else {
      const newItem: OrderItem = {
        id: Date.now().toString(),
        productId: product.id,
        product,
        quantity: 1,
        unitPrice: product.basePrice,
        discount: 0,
        vatRate: product.vatRate,
        lineTotal: product.basePrice,
      };
      setOrderItems([...orderItems, newItem]);
    }
  };

  const updateQuantity = (itemId: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      setOrderItems(orderItems.filter(item => item.id !== itemId));
      return;
    }

    setOrderItems(orderItems.map(item => {
      if (item.id === itemId) {
        const lineTotal = (item.unitPrice - item.discount) * newQuantity;
        return { ...item, quantity: newQuantity, lineTotal };
      }
      return item;
    }));
  };

  const removeItem = (itemId: string) => {
    setOrderItems(orderItems.filter(item => item.id !== itemId));
  };

  const applyPromotion = (promotion: any) => {
    const discount = calculatePromotionDiscount(promotion, orderItems);
    if (discount > 0) {
      setAppliedPromotions([...appliedPromotions, { ...promotion, discountAmount: discount }]);
    }
  };

  const removePromotion = (promotionId: string) => {
    setAppliedPromotions(appliedPromotions.filter(p => p.id !== promotionId));
  };

  const calculateTotals = () => {
    const subtotal = orderItems.reduce((sum, item) => sum + item.lineTotal, 0);
    const totalPromotionDiscount = appliedPromotions.reduce((sum, promo) => sum + promo.discountAmount, 0);
    const discountedSubtotal = subtotal - totalPromotionDiscount;
    const vatAmount = discountedSubtotal * 0.15; // 15% VAT
    const total = discountedSubtotal + vatAmount;

    return {
      subtotal,
      discountAmount: totalPromotionDiscount,
      vatAmount,
      total,
    };
  };

  const handleSubmit = async () => {
    if (!selectedCustomer || orderItems.length === 0) return;

    setIsSubmitting(true);
    try {
      const totals = calculateTotals();
      const orderData: Partial<Order> = {
        customerId: selectedCustomer.id,
        items: orderItems,
        subtotal: totals.subtotal,
        vatAmount: totals.vatAmount,
        discountAmount: totals.discountAmount,
        total: totals.total,
        notes,
        promotions: appliedPromotions,
      };

      await createOrder(orderData);
      navigate('/orders');
    } catch (error) {
      console.error('Failed to create order:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const totals = calculateTotals();

  return (
    <div className="space-y-8 max-w-7xl mx-auto hd-animate-fade-in hd-typography-lock">
      {/* Enhanced Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold gradient-text mb-2">New Order</h1>
          <p className="text-lg text-gray-600 dark:text-gray-400">Create a new order for your customers</p>
        </div>
        <button
          onClick={() => navigate('/orders')}
          className="btn-enhanced hd-btn-secondary px-6 py-3 text-base font-semibold"
        >
          Cancel
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Customer Selection */}
        <div className="lg:col-span-2 space-y-8">
          <div className="enhanced-card hover-lift">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 hd-gradient-primary rounded-xl flex items-center justify-center">
                <Search className="h-5 w-5 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Select Customer</h2>
            </div>
            
            <div className="relative mb-6">
              <Search className="absolute left-4 top-4 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search customers..."
                value={customerSearch}
                onChange={(e) => setCustomerSearch(e.target.value)}
                className="form-enhanced w-full pl-12 pr-4 py-4 text-base"
              />
            </div>
            
            {selectedCustomer ? (
              <div className="p-6 glass-effect rounded-xl border-2 border-blue-200 dark:border-blue-800 hd-animate-scale-in">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 hd-gradient-primary rounded-xl flex items-center justify-center">
                      <span className="text-white font-bold text-lg">
                        {selectedCustomer.name.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-blue-900 dark:text-blue-300">{selectedCustomer.name}</h3>
                      <p className="text-sm font-medium text-blue-700 dark:text-blue-400">{selectedCustomer.code} • {selectedCustomer.type}</p>
                      <p className="text-sm text-blue-600 dark:text-blue-500">{selectedCustomer.contact.contactPerson}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedCustomer(null)}
                    className="btn-enhanced hd-btn-secondary px-4 py-2"
                  >
                    Change
                  </button>
                </div>
              </div>
            ) : (
              <div className="max-h-64 overflow-y-auto space-y-3">
                {filteredCustomers.map((customer, index) => (
                  <div
                    key={customer.id}
                    onClick={() => setSelectedCustomer(customer)}
                    className="p-4 enhanced-card hover-lift cursor-pointer transition-all duration-200"
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 hd-gradient-accent rounded-lg flex items-center justify-center">
                          <span className="text-white font-bold text-sm">
                            {customer.name.charAt(0)}
                          </span>
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900 dark:text-white">{customer.name}</h3>
                          <p className="text-sm text-gray-600 dark:text-gray-400">{customer.code} • {customer.type}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-semibold text-emerald-600 dark:text-emerald-400">
                          Credit: ETB {customer.creditProfile.creditLimit.toLocaleString()}
                        </p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          Balance: ETB {customer.creditProfile.currentBalance.toLocaleString()}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Enhanced Product Selection */}
          {selectedCustomer && (
            <div className="enhanced-card hover-lift hd-animate-slide-in">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 hd-gradient-accent rounded-xl flex items-center justify-center">
                  <Plus className="h-5 w-5 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Add Products</h2>
              </div>
              
              <div className="relative mb-6">
                <Search className="absolute left-4 top-4 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search products..."
                  value={productSearch}
                  onChange={(e) => setProductSearch(e.target.value)}
                  className="form-enhanced w-full pl-12 pr-4 py-4 text-base"
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-80 overflow-y-auto">
                {filteredProducts.map((product, index) => (
                  <div
                    key={product.id}
                    className="enhanced-card hover-lift cursor-pointer group"
                    onClick={() => addProduct(product)}
                    style={{ animationDelay: `${index * 30}ms` }}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                          {product.name}
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400 font-medium">{product.code}</p>
                        <p className="text-lg font-bold text-emerald-600 dark:text-emerald-400 mt-1">
                          ETB {product.basePrice.toFixed(2)}
                        </p>
                      </div>
                      <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center group-hover:bg-blue-600 group-hover:scale-110 transition-all duration-200">
                        <Plus className="h-5 w-5 text-blue-600 group-hover:text-white" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Enhanced Order Items */}
          {orderItems.length > 0 && (
            <div className="enhanced-card hover-lift hd-animate-slide-in">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
                  <ShoppingCart className="h-5 w-5 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Order Items</h2>
              </div>
              
              <div className="space-y-4">
                {orderItems.map((item, index) => (
                  <div
                    key={item.id}
                    className="enhanced-card hover-lift group"
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <h3 className="font-bold text-gray-900 dark:text-white text-lg">{item.product.name}</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400 font-medium">{item.product.code}</p>
                        <p className="text-sm text-emerald-600 dark:text-emerald-400 font-semibold">
                          ETB {item.unitPrice.toFixed(2)} per {item.product.unit}
                        </p>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-3 bg-gray-100 dark:bg-gray-800 rounded-xl p-2">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="w-8 h-8 rounded-lg bg-white dark:bg-gray-700 hover:bg-red-50 dark:hover:bg-red-900/20 hover:text-red-600 flex items-center justify-center transition-all duration-200 hover-lift"
                          >
                            <Minus className="h-4 w-4" />
                          </button>
                          <span className="w-12 text-center font-bold text-lg">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="w-8 h-8 rounded-lg bg-white dark:bg-gray-700 hover:bg-green-50 dark:hover:bg-green-900/20 hover:text-green-600 flex items-center justify-center transition-all duration-200 hover-lift"
                          >
                            <Plus className="h-4 w-4" />
                          </button>
                        </div>
                        <div className="text-right min-w-[100px]">
                          <p className="font-bold text-xl text-gray-900 dark:text-white">ETB {item.lineTotal.toFixed(2)}</p>
                        </div>
                        <button
                          onClick={() => removeItem(item.id)}
                          className="w-10 h-10 rounded-xl bg-red-100 dark:bg-red-900/20 hover:bg-red-500 text-red-600 hover:text-white flex items-center justify-center transition-all duration-200 hover-lift"
                        >
                          <X className="h-5 w-5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Enhanced Available Promotions */}
          {availablePromotions.length > 0 && (
            <div className="enhanced-card hover-lift hd-animate-slide-in">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl flex items-center justify-center">
                  <Tag className="h-5 w-5 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Available Promotions</h2>
              </div>
              
              <div className="space-y-4">
                {availablePromotions.map((promotion, index) => (
                  <div
                    key={promotion.id}
                    className="p-6 glass-effect rounded-xl border-2 border-green-200 dark:border-green-800 hover-lift"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <h3 className="font-bold text-green-900 dark:text-green-300 text-lg">{promotion.name}</h3>
                        <p className="text-green-700 dark:text-green-400 font-medium">{promotion.description}</p>
                      </div>
                      <button
                        onClick={() => applyPromotion(promotion)}
                        disabled={appliedPromotions.some(p => p.id === promotion.id)}
                        className={`btn-enhanced px-6 py-3 text-base font-semibold ${
                          appliedPromotions.some(p => p.id === promotion.id)
                            ? 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 cursor-not-allowed'
                            : 'hd-btn-primary'
                        }`}
                      >
                        {appliedPromotions.some(p => p.id === promotion.id) ? 'Applied ✓' : 'Apply Promotion'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Enhanced Notes */}
          <div className="enhanced-card hover-lift hd-animate-slide-in">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-gradient-to-r from-amber-500 to-orange-500 rounded-xl flex items-center justify-center">
                <svg className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Order Notes</h2>
            </div>
            
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Add any special instructions or notes..."
              className="form-enhanced w-full p-4 text-base min-h-[120px] resize-none"
              rows={4}
            />
          </div>
        </div>

        {/* Enhanced Order Summary */}
        <div className="space-y-8">
          <div className="enhanced-card hover-lift sticky top-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 hd-gradient-primary rounded-xl flex items-center justify-center">
                <Calculator className="h-6 w-6 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Order Summary</h2>
            </div>
            
            {orderItems.length === 0 ? (
              <div className="text-center py-12">
                <div className="w-20 h-20 mx-auto mb-4 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center">
                  <ShoppingCart className="h-10 w-10 text-gray-400" />
                </div>
                <p className="text-xl font-medium text-gray-500 dark:text-gray-400">No items in order</p>
                <p className="text-gray-400 dark:text-gray-500 mt-2">Add products to see order summary</p>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                    <span className="font-semibold text-gray-700 dark:text-gray-300">Subtotal:</span>
                    <span className="font-bold text-lg text-gray-900 dark:text-white">ETB {totals.subtotal.toFixed(2)}</span>
                  </div>
                  
                  {appliedPromotions.length > 0 && (
                    <div className="space-y-2">
                      <div className="flex justify-between items-center p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                        <span className="font-semibold text-green-700 dark:text-green-300">Promotions:</span>
                        <span className="font-bold text-lg text-green-600 dark:text-green-400">-ETB {totals.discountAmount.toFixed(2)}</span>
                      </div>
                      {appliedPromotions.map((promo) => (
                        <div key={promo.id} className="flex items-center justify-between p-2 ml-4 bg-green-100 dark:bg-green-900/30 rounded-lg">
                          <span className="text-sm font-medium text-green-800 dark:text-green-300">{promo.name}</span>
                          <button
                            onClick={() => removePromotion(promo.id)}
                            className="w-6 h-6 rounded-full bg-red-100 dark:bg-red-900/30 hover:bg-red-500 text-red-600 hover:text-white flex items-center justify-center transition-all duration-200"
                          >
                            <X className="h-3 w-3" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                  
                  <div className="flex justify-between items-center p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                    <span className="font-semibold text-blue-700 dark:text-blue-300">VAT (15%):</span>
                    <span className="font-bold text-lg text-blue-600 dark:text-blue-400">ETB {totals.vatAmount.toFixed(2)}</span>
                  </div>
                  
                  <div className="border-t-2 border-gray-200 dark:border-gray-700 pt-4">
                    <div className="flex justify-between items-center p-4 glass-effect rounded-xl">
                      <span className="text-xl font-bold text-gray-900 dark:text-white">Total:</span>
                      <span className="text-2xl font-bold gradient-text">ETB {totals.total.toFixed(2)}</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-4 pt-6">
                  <button
                    onClick={handleSubmit}
                    disabled={!selectedCustomer || orderItems.length === 0 || isSubmitting}
                    className="btn-enhanced hd-btn-primary w-full py-4 text-lg font-bold disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <div className="flex items-center justify-center gap-3">
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        Creating Order...
                      </div>
                    ) : (
                      'Create Order'
                    )}
                  </button>
                  
                  <button
                    onClick={() => {/* Save as draft logic */}}
                    disabled={!selectedCustomer || orderItems.length === 0}
                    className="btn-enhanced hd-btn-secondary w-full py-4 text-lg font-bold disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Save as Draft
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewOrder;
