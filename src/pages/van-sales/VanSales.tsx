import React, { useState, useEffect } from 'react';
import { Camera, CreditCard, DollarSign, Receipt, Package, MapPin, Clock, CheckCircle, User, Truck, ArrowRight, Plus, Minus, ShoppingCart, Zap, Star } from 'lucide-react';
import { Customer, Product, OrderItem, Payment } from '@/types';
import { mockCustomers } from '@/mock/customers';
import { mockProducts } from '@/mock/products';
import { getVanStock } from '@/mock/inventory';
import { createOrder } from '@/mock/orders';
import { createPayment } from '@/mock/payments';

interface PODPhoto {
  id: string;
  file: File | null;
  preview: string;
  timestamp: string;
}

const VanSales: React.FC = () => {
  const [currentStep, setCurrentStep] = useState<'customer' | 'products' | 'payment' | 'pod' | 'complete'>('customer');
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [orderItems, setOrderItems] = useState<OrderItem[]>([]);
  const [paymentMethod, setPaymentMethod] = useState<'cash' | 'cheque' | 'mobile_money' | 'card'>('cash');
  const [paymentAmount, setPaymentAmount] = useState<number>(0);
  const [paymentReference, setPaymentReference] = useState('');
  const [podPhotos, setPodPhotos] = useState<PODPhoto[]>([]);
  const [vanStock, setVanStock] = useState<any[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [completedOrder, setCompletedOrder] = useState<any>(null);

  useEffect(() => {
    // Load van stock
    getVanStock('VAN001').then(setVanStock);
  }, []);

  const addProduct = (product: Product) => {
    const stockItem = vanStock.find(s => s.productId === product.id);
    if (!stockItem || stockItem.availableQuantity <= 0) {
      alert('Product not available in van stock');
      return;
    }

    const existingItem = orderItems.find(item => item.productId === product.id);
    
    if (existingItem) {
      if (existingItem.quantity >= stockItem.availableQuantity) {
        alert('Insufficient stock');
        return;
      }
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

    const item = orderItems.find(i => i.id === itemId);
    if (item) {
      const stockItem = vanStock.find(s => s.productId === item.productId);
      if (stockItem && newQuantity > stockItem.availableQuantity) {
        alert('Insufficient stock');
        return;
      }
    }

    setOrderItems(orderItems.map(item => {
      if (item.id === itemId) {
        const lineTotal = (item.unitPrice - item.discount) * newQuantity;
        return { ...item, quantity: newQuantity, lineTotal };
      }
      return item;
    }));
  };

  const calculateTotal = () => {
    const subtotal = orderItems.reduce((sum, item) => sum + item.lineTotal, 0);
    const vatAmount = subtotal * 0.15;
    return subtotal + vatAmount;
  };

  const handlePhotoCapture = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const preview = URL.createObjectURL(file);
      const newPhoto: PODPhoto = {
        id: Date.now().toString(),
        file,
        preview,
        timestamp: new Date().toISOString(),
      };
      setPodPhotos([...podPhotos, newPhoto]);
    }
  };

  const removePhoto = (photoId: string) => {
    setPodPhotos(podPhotos.filter(p => p.id !== photoId));
  };

  const processTransaction = async () => {
    if (!selectedCustomer || orderItems.length === 0) return;

    setIsProcessing(true);
    try {
      const total = calculateTotal();
      
      // Create order
      const orderData = {
        customerId: selectedCustomer.id,
        items: orderItems,
        subtotal: orderItems.reduce((sum, item) => sum + item.lineTotal, 0),
        vatAmount: total - orderItems.reduce((sum, item) => sum + item.lineTotal, 0),
        discountAmount: 0,
        total,
        notes: 'Van sales transaction',
      };
      
      const order = await createOrder(orderData);
      
      // Create payment if amount provided
      if (paymentAmount > 0) {
        const paymentData = {
          orderId: order.id,
          customerId: selectedCustomer.id,
          amount: paymentAmount,
          paymentMethod,
          reference: paymentReference || `VAN${Date.now()}`,
          notes: 'Van sales payment',
        };
        
        await createPayment(paymentData);
      }
      
      setCompletedOrder(order);
      setCurrentStep('complete');
    } catch (error) {
      console.error('Transaction failed:', error);
      alert('Transaction failed. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  const resetTransaction = () => {
    setCurrentStep('customer');
    setSelectedCustomer(null);
    setOrderItems([]);
    setPaymentAmount(0);
    setPaymentReference('');
    setPodPhotos([]);
    setCompletedOrder(null);
  };

  const renderCustomerSelection = () => (
    <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-xl rounded-2xl border border-gray-200/50 dark:border-gray-700/50 shadow-xl shadow-gray-900/5 dark:shadow-black/20 p-8">
      <div className="flex items-center mb-8">
        <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 via-blue-600 to-indigo-600 shadow-lg shadow-blue-500/25 mr-4">
          <User className="h-7 w-7 text-white" />
        </div>
        <div>
          <h2 className="text-2xl font-bold bg-gradient-to-r from-gray-900 via-blue-800 to-indigo-800 dark:from-white dark:via-blue-200 dark:to-indigo-200 bg-clip-text text-transparent">
            Select Customer
          </h2>
          <p className="text-sm text-gray-600 dark:text-gray-400 font-medium">
            Choose a customer to start the transaction
          </p>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-h-96 overflow-y-auto">
        {mockCustomers.slice(0, 9).map((customer) => (
          <div
            key={customer.id}
            onClick={() => {
              setSelectedCustomer(customer);
              setCurrentStep('products');
            }}
            className="group relative overflow-hidden bg-gradient-to-br from-white/80 to-gray-50/80 dark:from-gray-800/80 dark:to-gray-700/80 backdrop-blur-sm border border-gray-200/50 dark:border-gray-600/50 rounded-2xl p-6 cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-blue-500/20 hover:border-blue-300/50 dark:hover:border-blue-500/50"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-indigo-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="relative">
              <div className="flex items-center mb-4">
                <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-110 mr-4">
                  <span className="text-lg font-bold text-white">
                    {customer.name.charAt(0).toUpperCase()}
                  </span>
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-200">
                    {customer.name}
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">{customer.code}</p>
                </div>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center text-sm text-gray-600 dark:text-gray-300">
                  <MapPin className="h-4 w-4 mr-2 text-blue-500" />
                  <span className="font-medium">{customer.contact.contactPerson}</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className={`inline-flex items-center px-3 py-1.5 rounded-full text-xs font-bold shadow-sm ${
                    customer.creditProfile.creditStatus === 'good' 
                      ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-green-200 dark:shadow-green-900/30'
                      : customer.creditProfile.creditStatus === 'warning'
                      ? 'bg-gradient-to-r from-yellow-500 to-orange-500 text-white shadow-yellow-200 dark:shadow-yellow-900/30'
                      : 'bg-gradient-to-r from-red-500 to-rose-500 text-white shadow-red-200 dark:shadow-red-900/30'
                  }`}>
                    <div className="w-1.5 h-1.5 rounded-full bg-white mr-2" />
                    {customer.creditProfile.creditStatus.toUpperCase()}
                  </span>
                  <ArrowRight className="h-5 w-5 text-gray-400 group-hover:text-blue-500 group-hover:translate-x-1 transition-all duration-200" />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderProductSelection = () => (
    <div className="space-y-8">
      {/* Van Stock Products */}
      <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-xl rounded-2xl border border-gray-200/50 dark:border-gray-700/50 shadow-xl shadow-gray-900/5 dark:shadow-black/20 p-8">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center">
            <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-green-500 via-green-600 to-emerald-600 shadow-lg shadow-green-500/25 mr-4">
              <Package className="h-7 w-7 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold bg-gradient-to-r from-gray-900 via-green-800 to-emerald-800 dark:from-white dark:via-green-200 dark:to-emerald-200 bg-clip-text text-transparent">
                Van Stock - Add Products
              </h2>
              <p className="text-sm text-gray-600 dark:text-gray-400 font-medium">
                Select products from available van inventory
              </p>
            </div>
          </div>
          <div className="text-right">
            <div className="text-sm text-gray-600 dark:text-gray-400">Customer:</div>
            <div className="text-lg font-bold text-gray-900 dark:text-white">{selectedCustomer?.name}</div>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 max-h-80 overflow-y-auto">
          {vanStock.map((stockItem) => (
            <div
              key={stockItem.id}
              className="group relative overflow-hidden bg-gradient-to-br from-white/80 to-gray-50/80 dark:from-gray-800/80 dark:to-gray-700/80 backdrop-blur-sm border border-gray-200/50 dark:border-gray-600/50 rounded-2xl p-6 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-green-500/20"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 to-emerald-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white group-hover:text-green-600 dark:group-hover:text-green-400 transition-colors duration-200 line-clamp-2">
                    {stockItem.product.name}
                  </h3>
                  <span className={`inline-flex items-center px-3 py-1.5 rounded-full text-xs font-bold shadow-sm ${
                    stockItem.availableQuantity > 10
                      ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-green-200 dark:shadow-green-900/30'
                      : stockItem.availableQuantity > 0
                      ? 'bg-gradient-to-r from-yellow-500 to-orange-500 text-white shadow-yellow-200 dark:shadow-yellow-900/30'
                      : 'bg-gradient-to-r from-red-500 to-rose-500 text-white shadow-red-200 dark:shadow-red-900/30'
                  }`}>
                    {stockItem.availableQuantity} available
                  </span>
                </div>
                
                <div className="space-y-3 mb-6">
                  <div className="text-xs text-gray-500 dark:text-gray-400 font-mono bg-gray-100 dark:bg-gray-800 px-3 py-1.5 rounded-lg inline-block">
                    {stockItem.product.code}
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-green-600 dark:text-green-400">
                      ETB {stockItem.product.basePrice.toFixed(2)}
                    </span>
                    <span className="text-sm text-gray-600 dark:text-gray-400 font-medium">
                      per {stockItem.product.unit}
                    </span>
                  </div>
                </div>
                
                <button
                  onClick={() => addProduct(stockItem.product)}
                  disabled={stockItem.availableQuantity <= 0}
                  className="w-full inline-flex items-center justify-center px-4 py-3 text-sm font-semibold text-white bg-gradient-to-r from-green-600 via-green-700 to-emerald-700 hover:from-green-700 hover:via-green-800 hover:to-emerald-800 rounded-xl shadow-lg shadow-green-500/25 hover:shadow-green-500/40 transition-all duration-200 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add to Order
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Order Summary */}
      {orderItems.length > 0 && (
        <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-xl rounded-2xl border border-gray-200/50 dark:border-gray-700/50 shadow-xl shadow-gray-900/5 dark:shadow-black/20 p-8">
          <div className="flex items-center mb-8">
            <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-500 via-purple-600 to-violet-600 shadow-lg shadow-purple-500/25 mr-4">
              <ShoppingCart className="h-7 w-7 text-white" />
            </div>
            <div>
              <h3 className="text-2xl font-bold bg-gradient-to-r from-gray-900 via-purple-800 to-violet-800 dark:from-white dark:via-purple-200 dark:to-violet-200 bg-clip-text text-transparent">
                Order Summary
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 font-medium">
                Review and adjust quantities
              </p>
            </div>
          </div>
          
          <div className="space-y-4 mb-8">
            {orderItems.map((item) => (
              <div key={item.id} className="group relative overflow-hidden bg-gradient-to-r from-white/80 to-gray-50/80 dark:from-gray-800/80 dark:to-gray-700/80 backdrop-blur-sm border border-gray-200/50 dark:border-gray-600/50 rounded-2xl p-6 transition-all duration-300 hover:shadow-lg">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{item.product.name}</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400 font-medium">
                      ETB {item.unitPrice.toFixed(2)} per {item.product.unit}
                    </p>
                  </div>
                  
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-3 bg-white/80 dark:bg-gray-700/80 backdrop-blur-sm rounded-xl p-2">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="w-10 h-10 rounded-xl bg-gradient-to-r from-red-500 to-rose-500 hover:from-red-600 hover:to-rose-600 text-white flex items-center justify-center shadow-lg shadow-red-500/25 hover:shadow-red-500/40 transition-all duration-200 hover:scale-110"
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="w-12 text-center text-xl font-bold text-gray-900 dark:text-white">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="w-10 h-10 rounded-xl bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white flex items-center justify-center shadow-lg shadow-green-500/25 hover:shadow-green-500/40 transition-all duration-200 hover:scale-110"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                    
                    <div className="text-right">
                      <div className="text-2xl font-bold text-green-600 dark:text-green-400">
                        ETB {item.lineTotal.toFixed(2)}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="bg-gradient-to-r from-gray-50/80 to-blue-50/80 dark:from-gray-800/80 dark:to-gray-700/80 backdrop-blur-sm rounded-2xl p-6 mb-8">
            <div className="flex justify-between items-center text-2xl font-bold">
              <span className="text-gray-900 dark:text-white">Total Amount:</span>
              <span className="text-green-600 dark:text-green-400">ETB {calculateTotal().toFixed(2)}</span>
            </div>
          </div>
          
          <button
            onClick={() => setCurrentStep('payment')}
            className="w-full inline-flex items-center justify-center px-6 py-4 text-lg font-semibold text-white bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-700 hover:from-blue-700 hover:via-blue-800 hover:to-indigo-800 rounded-xl shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 transition-all duration-200 hover:scale-105"
          >
            <ArrowRight className="h-5 w-5 mr-2" />
            Proceed to Payment
          </button>
        </div>
      )}
    </div>
  );

  const renderPayment = () => (
    <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-xl rounded-2xl border border-gray-200/50 dark:border-gray-700/50 shadow-xl shadow-gray-900/5 dark:shadow-black/20 p-8">
      <div className="flex items-center mb-8">
        <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-orange-500 via-orange-600 to-amber-600 shadow-lg shadow-orange-500/25 mr-4">
          <CreditCard className="h-7 w-7 text-white" />
        </div>
        <div>
          <h2 className="text-2xl font-bold bg-gradient-to-r from-gray-900 via-orange-800 to-amber-800 dark:from-white dark:via-orange-200 dark:to-amber-200 bg-clip-text text-transparent">
            Payment Collection
          </h2>
          <p className="text-sm text-gray-600 dark:text-gray-400 font-medium">
            Collect payment from customer
          </p>
        </div>
      </div>
      
      <div className="bg-gradient-to-r from-green-50/80 to-emerald-50/80 dark:from-green-900/20 dark:to-emerald-900/20 backdrop-blur-sm rounded-2xl p-6 mb-8">
        <div className="text-center">
          <div className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-2">
            Total Amount Due
          </div>
          <div className="text-4xl font-bold text-green-600 dark:text-green-400">
            ETB {calculateTotal().toFixed(2)}
          </div>
        </div>
      </div>

      <div className="space-y-8">
        <div>
          <label className="block text-lg font-semibold text-gray-900 dark:text-white mb-4">Payment Method</label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { value: 'cash', label: 'Cash', icon: DollarSign, color: 'from-green-500 to-emerald-500' },
              { value: 'cheque', label: 'Cheque', icon: Receipt, color: 'from-blue-500 to-blue-600' },
              { value: 'mobile_money', label: 'Mobile Money', icon: CreditCard, color: 'from-purple-500 to-purple-600' },
              { value: 'card', label: 'Card', icon: CreditCard, color: 'from-orange-500 to-orange-600' },
            ].map(({ value, label, icon: Icon, color }) => (
              <button
                key={value}
                onClick={() => setPaymentMethod(value as any)}
                className={`relative overflow-hidden p-6 border-2 rounded-2xl flex flex-col items-center gap-3 transition-all duration-300 hover:scale-105 ${
                  paymentMethod === value
                    ? `border-transparent bg-gradient-to-br ${color} text-white shadow-xl`
                    : 'border-gray-300 dark:border-gray-600 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm hover:bg-gray-50 dark:hover:bg-gray-700/80 text-gray-700 dark:text-gray-300'
                }`}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <Icon className="h-8 w-8" />
                <span className="text-sm font-bold">{label}</span>
                {paymentMethod === value && (
                  <div className="absolute top-2 right-2">
                    <CheckCircle className="h-5 w-5 text-white" />
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-lg font-semibold text-gray-900 dark:text-white mb-3">Payment Amount</label>
            <input
              type="number"
              value={paymentAmount}
              onChange={(e) => setPaymentAmount(Number(e.target.value))}
              placeholder="Enter amount received"
              className="w-full p-4 text-lg font-semibold bg-white/80 dark:bg-gray-900/80 border border-gray-300/50 dark:border-gray-600/50 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 dark:focus:border-blue-400 transition-all duration-200 placeholder-gray-500 dark:placeholder-gray-400 text-gray-900 dark:text-white"
            />
          </div>

          <div>
            <label className="block text-lg font-semibold text-gray-900 dark:text-white mb-3">Reference Number</label>
            <input
              type="text"
              value={paymentReference}
              onChange={(e) => setPaymentReference(e.target.value)}
              placeholder="Enter reference (optional)"
              className="w-full p-4 text-lg font-semibold bg-white/80 dark:bg-gray-900/80 border border-gray-300/50 dark:border-gray-600/50 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 dark:focus:border-blue-400 transition-all duration-200 placeholder-gray-500 dark:placeholder-gray-400 text-gray-900 dark:text-white"
            />
          </div>
        </div>

        <div className="flex gap-4">
          <button
            onClick={() => setCurrentStep('products')}
            className="flex-1 inline-flex items-center justify-center px-6 py-4 text-lg font-semibold text-gray-700 dark:text-gray-200 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-300/50 dark:border-gray-600/50 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700/80 hover:border-gray-400/50 dark:hover:border-gray-500/50 transition-all duration-200 shadow-sm hover:shadow-md"
          >
            Back to Products
          </button>
          <button
            onClick={() => setCurrentStep('pod')}
            className="flex-1 inline-flex items-center justify-center px-6 py-4 text-lg font-semibold text-white bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-700 hover:from-blue-700 hover:via-blue-800 hover:to-indigo-800 rounded-xl shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 transition-all duration-200 hover:scale-105"
          >
            <ArrowRight className="h-5 w-5 mr-2" />
            Continue to POD
          </button>
        </div>
      </div>
    </div>
  );

  const renderPOD = () => (
    <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-xl rounded-2xl border border-gray-200/50 dark:border-gray-700/50 shadow-xl shadow-gray-900/5 dark:shadow-black/20 p-8">
      <div className="flex items-center mb-8">
        <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500 via-indigo-600 to-purple-600 shadow-lg shadow-indigo-500/25 mr-4">
          <Camera className="h-7 w-7 text-white" />
        </div>
        <div>
          <h2 className="text-2xl font-bold bg-gradient-to-r from-gray-900 via-indigo-800 to-purple-800 dark:from-white dark:via-indigo-200 dark:to-purple-200 bg-clip-text text-transparent">
            Proof of Delivery
          </h2>
          <p className="text-sm text-gray-600 dark:text-gray-400 font-medium">
            Capture delivery photos for verification
          </p>
        </div>
      </div>
      
      <div className="space-y-8">
        <div>
          <label className="block text-lg font-semibold text-gray-900 dark:text-white mb-4">Capture Delivery Photos</label>
          <input
            type="file"
            accept="image/*"
            capture="environment"
            onChange={handlePhotoCapture}
            className="w-full p-4 text-lg font-semibold bg-white/80 dark:bg-gray-900/80 border border-gray-300/50 dark:border-gray-600/50 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 dark:focus:border-blue-400 transition-all duration-200 text-gray-900 dark:text-white"
          />
        </div>

        {podPhotos.length > 0 && (
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Captured Photos</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {podPhotos.map((photo) => (
                <div key={photo.id} className="relative group">
                  <img
                    src={photo.preview}
                    alt="POD"
                    className="w-full h-32 object-cover rounded-2xl border border-gray-200/50 dark:border-gray-600/50 shadow-lg group-hover:shadow-xl transition-all duration-300"
                  />
                  <button
                    onClick={() => removePhoto(photo.id)}
                    className="absolute top-2 right-2 w-8 h-8 bg-gradient-to-r from-red-500 to-rose-500 hover:from-red-600 hover:to-rose-600 text-white rounded-full flex items-center justify-center text-sm shadow-lg shadow-red-500/25 hover:shadow-red-500/40 transition-all duration-200 hover:scale-110"
                  >
                    ×
                  </button>
                  <div className="absolute bottom-2 left-2 right-2 bg-black/50 backdrop-blur-sm text-white text-xs font-medium px-2 py-1 rounded-lg">
                    {new Date(photo.timestamp).toLocaleTimeString()}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="flex gap-4">
          <button
            onClick={() => setCurrentStep('payment')}
            className="flex-1 inline-flex items-center justify-center px-6 py-4 text-lg font-semibold text-gray-700 dark:text-gray-200 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-300/50 dark:border-gray-600/50 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700/80 hover:border-gray-400/50 dark:hover:border-gray-500/50 transition-all duration-200 shadow-sm hover:shadow-md"
          >
            Back to Payment
          </button>
          <button
            onClick={processTransaction}
            disabled={isProcessing}
            className="flex-1 inline-flex items-center justify-center px-6 py-4 text-lg font-semibold text-white bg-gradient-to-r from-green-600 via-green-700 to-emerald-700 hover:from-green-700 hover:via-green-800 hover:to-emerald-800 rounded-xl shadow-lg shadow-green-500/25 hover:shadow-green-500/40 transition-all duration-200 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
          >
            {isProcessing ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                Processing...
              </>
            ) : (
              <>
                <CheckCircle className="h-5 w-5 mr-2" />
                Complete Transaction
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );

  const renderComplete = () => (
    <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-xl rounded-2xl border border-gray-200/50 dark:border-gray-700/50 shadow-xl shadow-gray-900/5 dark:shadow-black/20 p-8 text-center">
      <div className="flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-green-500 via-green-600 to-emerald-600 shadow-lg shadow-green-500/25 mx-auto mb-8">
        <CheckCircle className="h-10 w-10 text-white" />
      </div>
      
      <h2 className="text-3xl font-bold bg-gradient-to-r from-green-600 via-green-700 to-emerald-700 bg-clip-text text-transparent mb-4">
        Transaction Complete!
      </h2>
      <p className="text-lg text-gray-600 dark:text-gray-400 font-medium mb-8">
        Order #{completedOrder?.orderNumber} has been successfully processed.
      </p>
      
      <div className="bg-gradient-to-r from-gray-50/80 to-green-50/80 dark:from-gray-800/80 dark:to-gray-700/80 backdrop-blur-sm rounded-2xl p-8 mb-8">
        <div className="grid grid-cols-2 gap-6 text-left">
          <div className="space-y-4">
            <div>
              <span className="text-sm text-gray-600 dark:text-gray-400 font-medium">Customer:</span>
              <div className="text-lg font-bold text-gray-900 dark:text-white">{selectedCustomer?.name}</div>
            </div>
            <div>
              <span className="text-sm text-gray-600 dark:text-gray-400 font-medium">Total Amount:</span>
              <div className="text-lg font-bold text-green-600 dark:text-green-400">ETB {calculateTotal().toFixed(2)}</div>
            </div>
          </div>
          <div className="space-y-4">
            <div>
              <span className="text-sm text-gray-600 dark:text-gray-400 font-medium">Payment Received:</span>
              <div className="text-lg font-bold text-gray-900 dark:text-white">ETB {paymentAmount.toFixed(2)}</div>
            </div>
            <div>
              <span className="text-sm text-gray-600 dark:text-gray-400 font-medium">Items Sold:</span>
              <div className="text-lg font-bold text-gray-900 dark:text-white">{orderItems.length} products</div>
            </div>
          </div>
        </div>
      </div>

      <button
        onClick={resetTransaction}
        className="inline-flex items-center px-8 py-4 text-lg font-semibold text-white bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-700 hover:from-blue-700 hover:via-blue-800 hover:to-indigo-800 rounded-xl shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 transition-all duration-200 hover:scale-105"
      >
        <Plus className="h-5 w-5 mr-2" />
        Start New Transaction
      </button>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/20 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800">
      {/* Modern Header with Glass Effect */}
      <div className="sticky top-0 z-40 backdrop-blur-xl bg-white/80 dark:bg-gray-900/80 border-b border-gray-200/50 dark:border-gray-700/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center space-x-4">
              <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-green-500 via-green-600 to-emerald-600 shadow-lg shadow-green-500/25">
                <Truck className="h-7 w-7 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-gray-900 via-green-800 to-emerald-800 dark:from-white dark:via-green-200 dark:to-emerald-200 bg-clip-text text-transparent">
                  Van Sales POS
                </h1>
                <p className="text-sm text-gray-600 dark:text-gray-400 font-medium">
                  Mobile point of sale system
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-3 text-sm text-gray-600 dark:text-gray-400">
              <Clock className="h-4 w-4" />
              <span className="font-medium">{new Date().toLocaleString()}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Progress Steps */}
        <div className="mb-8">
          <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-xl rounded-2xl border border-gray-200/50 dark:border-gray-700/50 shadow-xl shadow-gray-900/5 dark:shadow-black/20 p-6">
            <div className="flex items-center justify-between">
              {[
                { key: 'customer', label: 'Customer', icon: User },
                { key: 'products', label: 'Products', icon: Package },
                { key: 'payment', label: 'Payment', icon: CreditCard },
                { key: 'pod', label: 'POD', icon: Camera },
                { key: 'complete', label: 'Complete', icon: CheckCircle },
              ].map(({ key, label, icon: Icon }, index) => {
                const stepIndex = ['customer', 'products', 'payment', 'pod', 'complete'].indexOf(currentStep);
                const isActive = currentStep === key;
                const isCompleted = index < stepIndex;
                
                return (
                  <div key={key} className="flex items-center">
                    <div className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${
                      isActive
                        ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg shadow-blue-500/25'
                        : isCompleted
                        ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-lg shadow-green-500/25'
                        : 'bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400'
                    }`}>
                      <Icon className="h-5 w-5" />
                      <span className="text-sm font-bold">{label}</span>
                    </div>
                    {index < 4 && (
                      <div className={`w-12 h-1 mx-3 rounded-full transition-all duration-300 ${
                        index < stepIndex ? 'bg-green-500' : 'bg-gray-300 dark:bg-gray-600'
                      }`} />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Step Content */}
        {currentStep === 'customer' && renderCustomerSelection()}
        {currentStep === 'products' && renderProductSelection()}
        {currentStep === 'payment' && renderPayment()}
        {currentStep === 'pod' && renderPOD()}
        {currentStep === 'complete' && renderComplete()}
      </div>
    </div>
  );
};

export default VanSales;