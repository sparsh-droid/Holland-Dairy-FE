import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { RotateCcw, Search, Plus, Minus, X, AlertTriangle, Package, User, ShoppingCart } from 'lucide-react';
import { Customer, Product, ReturnItem, ReturnReason } from '@/types';
import { mockCustomers } from '@/mock/customers';
import { mockProducts } from '@/mock/products';
import { getOrders } from '@/mock/orders';
import { createReturn } from '@/mock/returns';
import '../../styles/returns-management.css';

const NewReturn: React.FC = () => {
  const navigate = useNavigate();
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [customerSearch, setCustomerSearch] = useState('');
  const [selectedOrder, setSelectedOrder] = useState<string>('');
  const [customerOrders, setCustomerOrders] = useState<any[]>([]);
  const [returnItems, setReturnItems] = useState<ReturnItem[]>([]);
  const [returnReason, setReturnReason] = useState<ReturnReason>('damaged');
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const filteredCustomers = mockCustomers.filter(customer =>
    customer.name.toLowerCase().includes(customerSearch.toLowerCase()) ||
    customer.code.toLowerCase().includes(customerSearch.toLowerCase())
  );

  const returnReasons = [
    { value: 'damaged', label: 'Damaged', description: 'Product was damaged during transport or storage' },
    { value: 'expired', label: 'Expired', description: 'Product has passed expiry date' },
    { value: 'wrong_product', label: 'Wrong Product', description: 'Incorrect product was delivered' },
    { value: 'excess_stock', label: 'Excess Stock', description: 'Customer has excess inventory' },
    { value: 'quality_issue', label: 'Quality Issue', description: 'Product quality does not meet standards' },
    { value: 'other', label: 'Other', description: 'Other reason not listed above' },
  ];

  useEffect(() => {
    if (selectedCustomer) {
      getOrders().then(orders => {
        const customerOrderList = orders.filter(order => 
          order.customerId === selectedCustomer.id && 
          (order.status === 'delivered' || order.status === 'shipped')
        );
        setCustomerOrders(customerOrderList);
      });
    }
  }, [selectedCustomer]);

  const addProductToReturn = (product: Product) => {
    const existingItem = returnItems.find(item => item.productId === product.id);
    
    if (existingItem) {
      updateReturnQuantity(existingItem.id, existingItem.quantity + 1);
    } else {
      const newItem: ReturnItem = {
        id: Date.now().toString(),
        productId: product.id,
        product,
        quantity: 1,
        unitPrice: product.basePrice,
        reason: returnReason,
        condition: getConditionFromReason(returnReason),
      };
      setReturnItems([...returnItems, newItem]);
    }
  };

  const updateReturnQuantity = (itemId: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      setReturnItems(returnItems.filter(item => item.id !== itemId));
      return;
    }

    setReturnItems(returnItems.map(item => 
      item.id === itemId ? { ...item, quantity: newQuantity } : item
    ));
  };

  const updateItemReason = (itemId: string, reason: ReturnReason) => {
    setReturnItems(returnItems.map(item => 
      item.id === itemId 
        ? { ...item, reason, condition: getConditionFromReason(reason) }
        : item
    ));
  };

  const removeReturnItem = (itemId: string) => {
    setReturnItems(returnItems.filter(item => item.id !== itemId));
  };

  const getConditionFromReason = (reason: ReturnReason): 'sellable' | 'damaged' | 'expired' => {
    switch (reason) {
      case 'damaged':
      case 'quality_issue':
        return 'damaged';
      case 'expired':
        return 'expired';
      case 'wrong_product':
      case 'excess_stock':
        return 'sellable';
      default:
        return 'damaged';
    }
  };

  const calculateTotal = () => {
    return returnItems.reduce((total, item) => total + (item.quantity * item.unitPrice), 0);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCustomer || returnItems.length === 0) return;

    setIsSubmitting(true);
    try {
      const returnData = {
        customerId: selectedCustomer.id,
        orderId: selectedOrder || undefined,
        reason: returnReason,
        items: returnItems,
        totalAmount: calculateTotal(),
        notes,
      };

      await createReturn(returnData);
      navigate('/returns');
    } catch (error) {
      console.error('Failed to create return:', error);
      alert('Failed to create return. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="returns-container">
      <div className="max-w-7xl mx-auto p-6">
        {/* Enhanced Header */}
        <div className="returns-header">
          <div className="returns-header-content">
            <div className="returns-icon">
              <RotateCcw className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="returns-title">New Return</h1>
              <p className="returns-subtitle">Create a new product return request</p>
            </div>
          </div>
          <button
            onClick={() => navigate('/returns')}
            className="returns-btn-secondary"
          >
            Cancel
          </button>
        </div>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Customer Selection */}
            <div className="returns-card returns-animate-in">
              <div className="returns-card-header">
                <h2 className="returns-card-title">Select Customer</h2>
              </div>
              <div className="returns-card-content">
                <div className="returns-form-group">
                  <div className="returns-search-input">
                    <Search className="returns-search-icon h-5 w-5" />
                    <input
                      type="text"
                      placeholder="Search customers..."
                      value={customerSearch}
                      onChange={(e) => setCustomerSearch(e.target.value)}
                      className="returns-form-input"
                    />
                  </div>
                </div>
                
                {selectedCustomer ? (
                  <div className="returns-selected-customer">
                    <div className="returns-selected-customer-info">
                      <div className="returns-selected-customer-avatar">
                        <User className="h-6 w-6" />
                      </div>
                      <div className="returns-selected-customer-details">
                        <h3>{selectedCustomer.name}</h3>
                        <p>{selectedCustomer.code} • {selectedCustomer.type}</p>
                        <p className="text-sm">{selectedCustomer.contact.contactPerson}</p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedCustomer(null)}
                      className="returns-btn-secondary"
                    >
                      Change
                    </button>
                  </div>
                ) : (
                  <div className="returns-customer-list">
                    {filteredCustomers.map((customer) => (
                      <div
                        key={customer.id}
                        onClick={() => setSelectedCustomer(customer)}
                        className="returns-customer-item"
                      >
                        <div className="returns-customer-avatar">
                          <User className="h-5 w-5" />
                        </div>
                        <div className="returns-customer-info">
                          <h4>{customer.name}</h4>
                          <p>{customer.code} • {customer.type}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Order Selection */}
            {selectedCustomer && customerOrders.length > 0 && (
              <div className="returns-card returns-animate-in">
                <div className="returns-card-header">
                  <h2 className="returns-card-title">Select Order (Optional)</h2>
                </div>
                <div className="returns-card-content">
                  <select
                    value={selectedOrder}
                    onChange={(e) => setSelectedOrder(e.target.value)}
                    className="returns-form-input"
                  >
                    <option value="">Select an order (optional)</option>
                    {customerOrders.map((order) => (
                      <option key={order.id} value={order.id}>
                        {order.orderNumber} - ETB {order.total.toLocaleString()} ({order.status})
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            )}

            {/* Return Reason */}
            {selectedCustomer && (
              <div className="returns-card returns-animate-in">
                <div className="returns-card-header">
                  <h2 className="returns-card-title">Return Reason</h2>
                </div>
                <div className="returns-card-content">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {returnReasons.map(({ value, label, description }) => (
                      <button
                        key={value}
                        type="button"
                        onClick={() => setReturnReason(value as ReturnReason)}
                        className={`p-4 border rounded-xl text-left transition-all duration-200 ${
                          returnReason === value
                            ? 'border-red-400 bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900/20 dark:to-red-800/20 text-red-800 dark:text-red-200 shadow-lg shadow-red-100 dark:shadow-red-900/20'
                            : 'border-gray-200 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700/50 hover:border-red-300 dark:hover:border-red-600 hover:shadow-md'
                        }`}
                      >
                        <div className="font-medium mb-2 text-gray-900 dark:text-white">{label}</div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{description}</p>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Product Selection */}
            {selectedCustomer && (
              <div className="returns-card returns-animate-in">
                <div className="returns-card-header">
                  <h2 className="returns-card-title">Add Products to Return</h2>
                </div>
                <div className="returns-card-content">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-h-80 overflow-y-auto">
                    {mockProducts.slice(0, 9).map((product) => (
                      <div
                        key={product.id}
                        className="p-4 border border-gray-200 dark:border-gray-600 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-all duration-200 hover:border-red-300 dark:hover:border-red-600 hover:shadow-md"
                      >
                        <div className="flex items-center space-x-3 mb-3">
                          <div className="w-10 h-10 bg-gradient-to-br from-indigo-100 to-indigo-200 dark:from-indigo-900/30 dark:to-indigo-800/30 rounded-lg flex items-center justify-center">
                            <Package className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
                          </div>
                          <div className="flex-1">
                            <h3 className="font-medium text-sm text-gray-900 dark:text-white">{product.name}</h3>
                            <p className="text-xs text-gray-600 dark:text-gray-400">{product.code}</p>
                          </div>
                        </div>
                        <p className="text-sm font-semibold text-emerald-600 dark:text-emerald-400 mb-3">
                          ETB {product.basePrice.toFixed(2)}
                        </p>
                        <button
                          type="button"
                          onClick={() => addProductToReturn(product)}
                          className="returns-btn-primary w-full"
                        >
                          <Plus className="h-4 w-4" />
                          Add to Return
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Return Items */}
            {returnItems.length > 0 && (
              <div className="returns-card returns-animate-in">
                <div className="returns-card-header">
                  <h2 className="returns-card-title">Return Items</h2>
                </div>
                <div className="returns-card-content">
                  <div className="space-y-4">
                    {returnItems.map((item) => (
                      <div key={item.id} className="p-4 border border-red-200 dark:border-red-800/30 rounded-xl bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900/10 dark:to-red-800/10 shadow-sm">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center space-x-3 mb-3">
                              <div className="w-10 h-10 bg-gradient-to-br from-red-100 to-red-200 dark:from-red-900/30 dark:to-red-800/30 rounded-lg flex items-center justify-center shadow-sm">
                                <Package className="h-5 w-5 text-red-600 dark:text-red-400" />
                              </div>
                              <div>
                                <h3 className="font-medium text-gray-900 dark:text-white">{item.product.name}</h3>
                                <p className="text-sm text-gray-600 dark:text-gray-400">{item.product.code}</p>
                                <p className="text-sm text-emerald-600 dark:text-emerald-400">ETB {item.unitPrice.toFixed(2)} per unit</p>
                              </div>
                            </div>
                            
                            <div className="mt-3">
                              <label className="returns-form-label">
                                Return Reason
                              </label>
                              <select
                                value={item.reason}
                                onChange={(e) => updateItemReason(item.id, e.target.value as ReturnReason)}
                                className="returns-form-input"
                              >
                                {returnReasons.map(({ value, label }) => (
                                  <option key={value} value={value}>{label}</option>
                                ))}
                              </select>
                            </div>
                          </div>
                          
                          <div className="flex items-center gap-4 ml-6">
                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => updateReturnQuantity(item.id, item.quantity - 1)}
                                className="w-8 h-8 rounded-lg bg-red-100 dark:bg-red-900/30 hover:bg-red-200 dark:hover:bg-red-900/50 text-red-600 dark:text-red-400 flex items-center justify-center transition-all duration-200"
                              >
                                <Minus className="h-4 w-4" />
                              </button>
                              <span className="w-12 text-center font-medium text-gray-900 dark:text-white">{item.quantity}</span>
                              <button
                                type="button"
                                onClick={() => updateReturnQuantity(item.id, item.quantity + 1)}
                                className="w-8 h-8 rounded-lg bg-red-100 dark:bg-red-900/30 hover:bg-red-200 dark:hover:bg-red-900/50 text-red-600 dark:text-red-400 flex items-center justify-center transition-all duration-200"
                              >
                                <Plus className="h-4 w-4" />
                              </button>
                            </div>
                            
                            <div className="text-right">
                              <p className="font-semibold text-gray-900 dark:text-white">ETB {(item.quantity * item.unitPrice).toFixed(2)}</p>
                              <span className={`text-xs px-2.5 py-1 rounded-full font-medium border ${
                                item.condition === 'sellable' 
                                  ? 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800/30'
                                  : item.condition === 'expired'
                                  ? 'bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800/30'
                                  : 'bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300 border-red-200 dark:border-red-800/30'
                              }`}>
                                {item.condition}
                              </span>
                            </div>
                            
                            <button
                              type="button"
                              onClick={() => removeReturnItem(item.id)}
                              className="w-8 h-8 rounded-lg bg-red-100 dark:bg-red-900/30 hover:bg-red-200 dark:hover:bg-red-900/50 text-red-600 dark:text-red-400 flex items-center justify-center transition-all duration-200"
                            >
                              <X className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Notes */}
            {selectedCustomer && (
              <div className="returns-card returns-animate-in">
                <div className="returns-card-header">
                  <h2 className="returns-card-title">Additional Notes</h2>
                </div>
                <div className="returns-card-content">
                  <textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Add any additional notes about the return..."
                    className="returns-form-input resize-none"
                    rows={4}
                  />
                </div>
              </div>
            )}
          </div>

          {/* Return Summary Sidebar */}
          <div className="space-y-6">
            <div className="returns-card returns-summary returns-animate-slide">
              <div className="returns-summary-header">
                <h2 className="returns-summary-title">
                  <AlertTriangle className="h-5 w-5" />
                  Return Summary
                </h2>
              </div>
              
              <div className="returns-summary-content">
                {returnItems.length === 0 ? (
                  <div className="returns-summary-empty">
                    <div className="returns-summary-empty-icon">
                      <Package className="h-8 w-8" />
                    </div>
                    <p className="font-medium text-gray-500 dark:text-gray-400">No items to return</p>
                  </div>
                ) : (
                  <div className="space-y-6">
                    <div className="space-y-3">
                      <div className="returns-summary-item">
                        <span className="text-gray-600 dark:text-gray-400">Items to Return:</span>
                        <span className="font-semibold text-gray-900 dark:text-white">{returnItems.length}</span>
                      </div>
                      
                      <div className="returns-summary-item">
                        <span className="text-gray-600 dark:text-gray-400">Total Quantity:</span>
                        <span className="font-semibold text-gray-900 dark:text-white">
                          {returnItems.reduce((sum, item) => sum + item.quantity, 0)}
                        </span>
                      </div>
                      
                      <div className="returns-summary-total">
                        <div className="flex justify-between items-center">
                          <span className="font-semibold text-red-900 dark:text-red-100">Return Value:</span>
                          <span className="text-xl font-bold text-red-600 dark:text-red-400">ETB {calculateTotal().toFixed(2)}</span>
                        </div>
                      </div>
                    </div>

                    {/* Condition Breakdown */}
                    <div className="pt-4 border-t border-gray-100 dark:border-gray-700">
                      <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">Condition Breakdown</h3>
                      <div className="space-y-2">
                        {['sellable', 'damaged', 'expired'].map(condition => {
                          const count = returnItems.filter(item => item.condition === condition).length;
                          if (count === 0) return null;
                          
                          return (
                            <div key={condition} className="returns-summary-item">
                              <span className="capitalize text-sm text-gray-600 dark:text-gray-400">{condition}:</span>
                              <span className="font-medium text-sm text-gray-900 dark:text-white">{count} items</span>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={!selectedCustomer || returnItems.length === 0 || isSubmitting}
                      className="returns-btn-primary w-full py-3.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                    >
                      {isSubmitting ? 'Creating Return...' : 'Create Return'}
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default NewReturn;