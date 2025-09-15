import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { CreditCard, DollarSign, Receipt, Smartphone, Search, Calculator, CheckCircle, ArrowLeft, User, Building2, CreditCard as CardIcon } from 'lucide-react';
import { Customer, PaymentMethod } from '@/types';
import { mockCustomers } from '@/mock/customers';
import { createPayment } from '@/mock/payments';
import { getOrders } from '@/mock/orders';

const NewPayment: React.FC = () => {
  const navigate = useNavigate();
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [customerSearch, setCustomerSearch] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('cash');
  const [amount, setAmount] = useState<string>('');
  const [reference, setReference] = useState('');
  const [notes, setNotes] = useState('');
  const [selectedOrder, setSelectedOrder] = useState<string>('');
  const [customerOrders, setCustomerOrders] = useState<any[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [createdPayment, setCreatedPayment] = useState<any>(null);

  const filteredCustomers = mockCustomers.filter(customer =>
    customer.name.toLowerCase().includes(customerSearch.toLowerCase()) ||
    customer.code.toLowerCase().includes(customerSearch.toLowerCase())
  );

  useEffect(() => {
    if (selectedCustomer) {
      // Load customer orders
      getOrders().then(orders => {
        const customerOrderList = orders.filter(order => order.customerId === selectedCustomer.id);
        setCustomerOrders(customerOrderList);
      });
    }
  }, [selectedCustomer]);

  const paymentMethods = [
    { value: 'cash', label: 'Cash', icon: DollarSign, description: 'Cash payment', color: 'from-yellow-500 to-amber-600' },
    { value: 'cheque', label: 'Cheque', icon: Receipt, description: 'Bank cheque', color: 'from-blue-500 to-blue-600' },
    { value: 'bank_transfer', label: 'Bank Transfer', icon: CreditCard, description: 'Direct bank transfer', color: 'from-purple-500 to-purple-600' },
    { value: 'mobile_money', label: 'Mobile Money', icon: Smartphone, description: 'Mobile payment', color: 'from-green-500 to-emerald-600' },
    { value: 'card', label: 'Card', icon: CardIcon, description: 'Credit/Debit card', color: 'from-indigo-500 to-indigo-600' },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCustomer || !amount || parseFloat(amount) <= 0) return;

    setIsSubmitting(true);
    try {
      const paymentData = {
        customerId: selectedCustomer.id,
        orderId: selectedOrder || undefined,
        amount: parseFloat(amount),
        paymentMethod,
        reference: reference || generateReference(),
        notes,
      };

      const payment = await createPayment(paymentData);
      setCreatedPayment(payment);
      setShowSuccess(true);
    } catch (error) {
      console.error('Failed to create payment:', error);
      alert('Failed to create payment. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const generateReference = () => {
    const prefix = paymentMethod.toUpperCase().substring(0, 3);
    const timestamp = Date.now().toString().slice(-6);
    return `${prefix}${timestamp}`;
  };

  const resetForm = () => {
    setSelectedCustomer(null);
    setCustomerSearch('');
    setAmount('');
    setReference('');
    setNotes('');
    setSelectedOrder('');
    setCustomerOrders([]);
    setShowSuccess(false);
    setCreatedPayment(null);
  };

  if (showSuccess) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <div className="w-24 h-24 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-8 shadow-2xl">
              <CheckCircle className="h-12 w-12 text-white" />
            </div>
            
            <h1 className="text-4xl font-bold bg-gradient-to-r from-green-600 via-emerald-600 to-green-700 bg-clip-text text-transparent mb-4">
              Payment Recorded Successfully!
            </h1>
            
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
              Your payment has been recorded and will be synced when online. All details have been saved securely.
            </p>
            
            <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl border border-white/20 dark:border-gray-700/50 rounded-2xl shadow-2xl p-8 mb-8 max-w-2xl mx-auto">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Payment Details</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex justify-between items-center py-3 border-b border-gray-200/50 dark:border-gray-700/50">
                    <span className="text-gray-600 dark:text-gray-400 font-medium">Reference:</span>
                    <span className="font-bold text-gray-900 dark:text-white">{createdPayment?.reference}</span>
                  </div>
                  <div className="flex justify-between items-center py-3 border-b border-gray-200/50 dark:border-gray-700/50">
                    <span className="text-gray-600 dark:text-gray-400 font-medium">Customer:</span>
                    <span className="font-bold text-gray-900 dark:text-white">{selectedCustomer?.name}</span>
                  </div>
                  <div className="flex justify-between items-center py-3 border-b border-gray-200/50 dark:border-gray-700/50">
                    <span className="text-gray-600 dark:text-gray-400 font-medium">Amount:</span>
                    <span className="font-bold text-green-600 dark:text-green-400 text-xl">ETB {parseFloat(amount).toLocaleString()}</span>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex justify-between items-center py-3 border-b border-gray-200/50 dark:border-gray-700/50">
                    <span className="text-gray-600 dark:text-gray-400 font-medium">Method:</span>
                    <span className="font-bold text-gray-900 dark:text-white capitalize">{paymentMethod.replace('_', ' ')}</span>
                  </div>
                  <div className="flex justify-between items-center py-3 border-b border-gray-200/50 dark:border-gray-700/50">
                    <span className="text-gray-600 dark:text-gray-400 font-medium">Date:</span>
                    <span className="font-bold text-gray-900 dark:text-white">{new Date().toLocaleDateString()}</span>
                  </div>
                  <div className="flex justify-between items-center py-3 border-b border-gray-200/50 dark:border-gray-700/50">
                    <span className="text-gray-600 dark:text-gray-400 font-medium">Status:</span>
                    <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-bold bg-gradient-to-r from-green-500 to-emerald-500 text-white">
                      <CheckCircle className="h-4 w-4" />
                      COMPLETED
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={resetForm}
                className="group relative overflow-hidden bg-gradient-to-r from-blue-600 via-blue-700 to-purple-700 text-white px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-blue-700 via-purple-700 to-blue-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative flex items-center justify-center">
                  <span className="font-semibold text-lg">Record Another Payment</span>
                </div>
              </button>
              <button
                onClick={() => navigate('/payments')}
                className="group relative overflow-hidden bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 px-8 py-4 rounded-xl border border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600 transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-700 dark:to-gray-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative flex items-center justify-center">
                  <span className="font-semibold text-lg">View All Payments</span>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Enhanced Header */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 via-purple-600/5 to-blue-600/10"></div>
        <div className="relative px-4 sm:px-6 lg:px-8 py-8">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => navigate('/payments')}
                  className="group p-3 bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl border border-white/20 dark:border-gray-700/50 rounded-xl hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5"
                >
                  <ArrowLeft className="h-5 w-5 text-gray-600 dark:text-gray-300 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-200" />
                </button>
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 via-blue-600 to-purple-600 rounded-2xl flex items-center justify-center shadow-xl">
                    <CreditCard className="h-8 w-8 text-white" />
                  </div>
                  <div>
                    <h1 className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-gray-900 via-blue-800 to-purple-800 dark:from-white dark:via-blue-200 dark:to-purple-200 bg-clip-text text-transparent">
                      Record New Payment
                    </h1>
                    <p className="text-lg text-gray-600 dark:text-gray-300 mt-1">
                      Create a new payment transaction record
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Customer Selection */}
          <div className="lg:col-span-2 space-y-8">
            {/* Customer Selection Card */}
            <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl border border-white/20 dark:border-gray-700/50 rounded-2xl shadow-xl p-6">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-green-600 rounded-xl flex items-center justify-center">
                  <User className="h-5 w-5 text-white" />
                </div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">Select Customer</h2>
              </div>
              
              <div className="relative group mb-6">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Search className="h-5 w-5 text-gray-400 group-focus-within:text-blue-500 transition-colors duration-200" />
                </div>
                <input
                  type="text"
                  placeholder="Search customers by name or code..."
                  value={customerSearch}
                  onChange={(e) => setCustomerSearch(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-gray-50/50 dark:bg-gray-700/50 border border-gray-200/50 dark:border-gray-600/50 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-200 placeholder-gray-500 dark:placeholder-gray-400"
                />
              </div>
              
              {selectedCustomer ? (
                <div className="group relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-blue-50/50 dark:from-blue-900/20 dark:via-gray-800 dark:to-blue-900/10 rounded-2xl border border-blue-100 dark:border-blue-800/30 shadow-lg p-6">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="relative flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg">
                        <Building2 className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-blue-900 dark:text-blue-100">{selectedCustomer.name}</h3>
                        <p className="text-blue-700 dark:text-blue-300 font-medium">{selectedCustomer.code} • {selectedCustomer.type}</p>
                        <p className="text-blue-600 dark:text-blue-400">{selectedCustomer.contact.contactPerson}</p>
                        <div className="mt-2">
                          <span className="text-blue-700 dark:text-blue-300 font-medium">
                            Outstanding Balance: <span className="font-bold text-xl">ETB {selectedCustomer.creditProfile.currentBalance.toLocaleString()}</span>
                          </span>
                        </div>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedCustomer(null)}
                      className="px-4 py-2 text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 hover:bg-blue-100 dark:hover:bg-blue-900/30 rounded-lg transition-all duration-200 font-semibold"
                    >
                      Change
                    </button>
                  </div>
                </div>
              ) : (
                <div className="max-h-64 overflow-y-auto space-y-3">
                  {filteredCustomers.map((customer) => (
                    <div
                      key={customer.id}
                      onClick={() => setSelectedCustomer(customer)}
                      className="group relative overflow-hidden bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-4 hover:border-blue-300 dark:hover:border-blue-600 hover:shadow-lg cursor-pointer transition-all duration-300 hover:-translate-y-0.5"
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-blue-50/50 to-purple-50/50 dark:from-blue-900/10 dark:to-purple-900/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      <div className="relative flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-600 rounded-lg flex items-center justify-center">
                            <Building2 className="h-5 w-5 text-gray-600 dark:text-gray-400" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-200">{customer.name}</h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400">{customer.code} • {customer.type}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-gray-900 dark:text-white">
                            ETB {customer.creditProfile.currentBalance.toLocaleString()}
                          </p>
                          <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                            customer.creditProfile.creditStatus === 'good' 
                              ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
                              : customer.creditProfile.creditStatus === 'warning'
                              ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400'
                              : 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
                          }`}>
                            {customer.creditProfile.creditStatus}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Payment Method Selection */}
            {selectedCustomer && (
              <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl border border-white/20 dark:border-gray-700/50 rounded-2xl shadow-xl p-6">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center">
                    <CreditCard className="h-5 w-5 text-white" />
                  </div>
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white">Payment Method</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {paymentMethods.map(({ value, label, icon: Icon, description, color }) => (
                    <button
                      key={value}
                      type="button"
                      onClick={() => setPaymentMethod(value as PaymentMethod)}
                      className={`group relative overflow-hidden p-6 border rounded-2xl text-left transition-all duration-300 hover:shadow-lg hover:-translate-y-1 ${
                        paymentMethod === value
                          ? 'border-blue-300 dark:border-blue-600 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/30 dark:to-blue-800/30 shadow-lg'
                          : 'border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 hover:border-gray-300 dark:hover:border-gray-600'
                      }`}
                    >
                      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      <div className="relative">
                        <div className="flex items-center gap-3 mb-3">
                          <div className={`w-10 h-10 bg-gradient-to-br ${color} rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                            <Icon className="h-5 w-5 text-white" />
                          </div>
                          <span className={`font-bold text-lg ${
                            paymentMethod === value 
                              ? 'text-blue-700 dark:text-blue-300' 
                              : 'text-gray-900 dark:text-white'
                          }`}>{label}</span>
                        </div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{description}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Order Selection (Optional) */}
            {selectedCustomer && customerOrders.length > 0 && (
              <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl border border-white/20 dark:border-gray-700/50 rounded-2xl shadow-xl p-6">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-orange-600 rounded-xl flex items-center justify-center">
                    <Receipt className="h-5 w-5 text-white" />
                  </div>
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white">Link to Order (Optional)</h2>
                </div>
                <select
                  value={selectedOrder}
                  onChange={(e) => setSelectedOrder(e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50/50 dark:bg-gray-700/50 border border-gray-200/50 dark:border-gray-600/50 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-200"
                >
                  <option value="">Select an order (optional)</option>
                  {customerOrders.map((order) => (
                    <option key={order.id} value={order.id}>
                      {order.orderNumber} - ETB {order.total.toLocaleString()} ({order.status})
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>

          {/* Payment Details Sidebar */}
          <div className="space-y-6">
            <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl border border-white/20 dark:border-gray-700/50 rounded-2xl shadow-xl p-6 sticky top-6">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-xl flex items-center justify-center">
                  <Calculator className="h-5 w-5 text-white" />
                </div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">Payment Details</h2>
              </div>
              
              {!selectedCustomer ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <CreditCard className="h-8 w-8 text-gray-400 dark:text-gray-500" />
                  </div>
                  <p className="text-gray-500 dark:text-gray-400 font-medium">Select a customer to continue</p>
                </div>
              ) : (
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-3">
                      Payment Amount *
                    </label>
                    <div className="relative">
                      <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500 dark:text-gray-400 font-semibold">ETB</span>
                      <input
                        type="number"
                        step="0.01"
                        min="0"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        placeholder="0.00"
                        required
                        className="w-full pl-16 pr-4 py-4 bg-gray-50/50 dark:bg-gray-700/50 border border-gray-200/50 dark:border-gray-600/50 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-200 text-lg font-semibold"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-3">
                      Reference Number
                    </label>
                    <input
                      type="text"
                      value={reference}
                      onChange={(e) => setReference(e.target.value)}
                      placeholder={`Auto-generated: ${generateReference()}`}
                      className="w-full px-4 py-3 bg-gray-50/50 dark:bg-gray-700/50 border border-gray-200/50 dark:border-gray-600/50 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-200"
                    />
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                      Leave empty for auto-generation
                    </p>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-3">
                      Notes
                    </label>
                    <textarea
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Add payment notes..."
                      rows={4}
                      className="w-full px-4 py-3 bg-gray-50/50 dark:bg-gray-700/50 border border-gray-200/50 dark:border-gray-600/50 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-200 resize-none"
                    />
                  </div>

                  {/* Summary */}
                  <div className="pt-6 border-t border-gray-200/50 dark:border-gray-700/50">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Summary</h3>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600 dark:text-gray-400">Customer:</span>
                        <span className="font-semibold text-gray-900 dark:text-white">{selectedCustomer.name}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600 dark:text-gray-400">Method:</span>
                        <span className="font-semibold text-gray-900 dark:text-white capitalize">{paymentMethod.replace('_', ' ')}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600 dark:text-gray-400">Current Balance:</span>
                        <span className="font-semibold text-gray-900 dark:text-white">ETB {selectedCustomer.creditProfile.currentBalance.toLocaleString()}</span>
                      </div>
                      {amount && (
                        <div className="flex justify-between items-center pt-3 border-t border-gray-200/50 dark:border-gray-700/50">
                          <span className="text-green-600 dark:text-green-400 font-semibold">New Balance:</span>
                          <span className="font-bold text-green-600 dark:text-green-400 text-xl">
                            ETB {(selectedCustomer.creditProfile.currentBalance - parseFloat(amount)).toLocaleString()}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={!selectedCustomer || !amount || parseFloat(amount) <= 0 || isSubmitting}
                    className="w-full group relative overflow-hidden bg-gradient-to-r from-blue-600 via-blue-700 to-purple-700 text-white py-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:transform-none"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-700 via-purple-700 to-blue-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <div className="relative flex items-center justify-center">
                      <span className="font-bold text-lg">
                        {isSubmitting ? 'Recording Payment...' : 'Record Payment'}
                      </span>
                    </div>
                  </button>
                </div>
              )}
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default NewPayment;