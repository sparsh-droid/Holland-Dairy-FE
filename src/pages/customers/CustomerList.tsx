import React, { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, Phone, Mail, MapPin, Building, Users, TrendingUp, CreditCard, AlertCircle, User, FileText, Search, Filter, Download } from 'lucide-react';
import { Customer } from '@/types';
import { getCustomers, createCustomer, updateCustomer, deleteCustomer } from '@/mock/customers';
import DataTable, { Column } from '@/components/ui/data-table';
import Modal from '@/components/ui/modal';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import Select from '@/components/ui/select';
import Textarea from '@/components/ui/textarea';

const CustomerList: React.FC = () => {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState<Customer | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    contactPerson: '',
    street: '',
    city: '',
    region: '',
    country: 'Ethiopia',
    customerType: 'retail' as 'retail' | 'wholesale' | 'distributor',
    status: 'active' as 'active' | 'inactive' | 'suspended',
    creditLimit: 0,
    paymentTerms: 30,
    notes: ''
  });

  useEffect(() => {
    loadCustomers();
  }, []);

  const loadCustomers = async () => {
    setLoading(true);
    try {
      const data = await getCustomers();
      setCustomers(data);
    } catch (error) {
      console.error('Failed to load customers:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredCustomers = customers.filter(customer => {
    const matchesSearch = customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         customer.contact.email?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         customer.address.city.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || customer.status === statusFilter;
    const matchesType = typeFilter === 'all' || customer.type === typeFilter;
    
    return matchesSearch && matchesStatus && matchesType;
  });

  const handleAddCustomer = () => {
    setEditingCustomer(null);
    setFormData({
      name: '',
      email: '',
      phone: '',
      contactPerson: '',
      street: '',
      city: '',
      region: '',
      country: 'Ethiopia',
      customerType: 'retail',
      status: 'active',
      creditLimit: 0,
      paymentTerms: 30,
      notes: ''
    });
    setIsModalOpen(true);
  };

  const handleEditCustomer = (customer: Customer) => {
    setEditingCustomer(customer);
    setFormData({
      name: customer.name,
      email: customer.contact.email || '',
      phone: customer.contact.phone,
      contactPerson: customer.contact.contactPerson,
      street: customer.address.street,
      city: customer.address.city,
      region: customer.address.region,
      country: customer.address.country,
      customerType: customer.type,
      status: customer.status,
      creditLimit: customer.creditProfile.creditLimit,
      paymentTerms: customer.creditProfile.paymentTerms,
      notes: ''
    });
    setIsModalOpen(true);
  };

  const handleDeleteCustomer = async (customer: Customer) => {
    if (window.confirm(`Are you sure you want to delete ${customer.name}?`)) {
      try {
        await deleteCustomer(customer.id);
        await loadCustomers();
      } catch (error) {
        console.error('Failed to delete customer:', error);
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const customerData = {
        name: formData.name,
        type: formData.customerType,
        address: {
          street: formData.street,
          city: formData.city,
          region: formData.region,
          country: formData.country,
        },
        contact: {
          phone: formData.phone,
          email: formData.email || undefined,
          contactPerson: formData.contactPerson,
        },
        creditProfile: {
          creditLimit: formData.creditLimit,
          currentBalance: 0,
          paymentTerms: formData.paymentTerms,
          creditStatus: 'good' as const,
        },
        status: formData.status,
      };

      if (editingCustomer) {
        await updateCustomer(editingCustomer.id, customerData);
      } else {
        await createCustomer(customerData);
      }
      setIsModalOpen(false);
      await loadCustomers();
    } catch (error) {
      console.error('Failed to save customer:', error);
    }
  };

  // Calculate stats for the header cards
  const stats = {
    total: customers.length,
    active: customers.filter(c => c.status === 'active').length,
    totalCredit: customers.reduce((sum, c) => sum + c.creditProfile.creditLimit, 0),
    avgCredit: customers.length > 0 ? customers.reduce((sum, c) => sum + c.creditProfile.creditLimit, 0) / customers.length : 0
  };

  if (loading) {
    return (
      <div className="hd-page-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="animate-pulse space-y-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-gray-200 dark:bg-gray-700 rounded-2xl"></div>
                <div>
                  <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-64 mb-2"></div>
                  <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-48"></div>
                </div>
              </div>
              <div className="h-12 bg-gray-200 dark:bg-gray-700 rounded-xl w-32"></div>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="h-32 bg-gray-200 dark:bg-gray-700 rounded-2xl"></div>
              ))}
            </div>
            
            <div className="hd-unified-card">
              <div className="space-y-4">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="h-16 bg-gray-200 dark:bg-gray-700 rounded"></div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="hd-page-bg">
      {/* Clean Header Section */}
      <div className="mb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 md:p-8 shadow-lg border border-gray-200 dark:border-gray-700">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 md:gap-6">
              <div className="flex items-center space-x-4">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center shadow-lg">
                    <Users className="h-8 w-8 text-white" />
                  </div>
                </div>
                <div className="min-w-0 flex-1">
                  <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
                    Customer Management
                  </h1>
                  <p className="text-sm md:text-base text-gray-600 dark:text-gray-300 mt-1">
                    Manage your customer database and relationships
                  </p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3 flex-shrink-0">
                <button className="px-4 py-2.5 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-xl text-gray-900 dark:text-white text-sm font-medium hover:bg-gray-100 dark:hover:bg-gray-600 transition-all duration-200 flex items-center space-x-2">
                  <Download className="h-4 w-4" />
                  <span className="hidden sm:inline">Export</span>
                </button>
                
                <button
                  onClick={handleAddCustomer}
                  className="px-4 md:px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-xl shadow-md hover:shadow-lg transition-all duration-200 flex items-center space-x-2"
                >
                  <Plus className="h-4 w-4" />
                  <span className="hidden sm:inline">Add Customer</span>
                  <span className="sm:hidden">Add</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="hd-container">
        {/* Unified Filters */}
        <div className="hd-unified-filters">
          <div className="hd-unified-filters-grid">
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400 group-focus-within:text-blue-500 transition-colors duration-200" />
              </div>
              <input
                type="text"
                placeholder="Search customers..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="hd-unified-form-input pl-12"
              />
            </div>
            
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="hd-unified-form-input"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
              <option value="suspended">Suspended</option>
            </select>
            
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="hd-unified-form-input"
            >
              <option value="all">All Types</option>
              <option value="retail">Retail</option>
              <option value="wholesale">Wholesale</option>
              <option value="distributor">Distributor</option>
            </select>
            
            <button className="hd-unified-btn hd-unified-btn-secondary">
              <Filter className="h-5 w-5 mr-2" />
              More Filters
            </button>
          </div>
        </div>

        {/* Unified Stats Cards */}
        <div className="hd-unified-kpi-grid">
          <div className="hd-unified-kpi-card customers">
            <div className="hd-unified-kpi-content">
              <div className="hd-unified-kpi-icon">
                <Users className="h-7 w-7" />
              </div>
              <div className="hd-unified-kpi-info">
                <h3 className="hd-unified-kpi-label">Total Customers</h3>
                <p className="hd-unified-kpi-value">
                  {stats.total.toLocaleString()}
                </p>
              </div>
            </div>
          </div>

          <div className="hd-unified-kpi-card completed">
            <div className="hd-unified-kpi-content">
              <div className="hd-unified-kpi-icon">
                <TrendingUp className="h-7 w-7" />
              </div>
              <div className="hd-unified-kpi-info">
                <h3 className="hd-unified-kpi-label">Active Customers</h3>
                <p className="hd-unified-kpi-value">
                  {stats.active.toLocaleString()}
                </p>
              </div>
            </div>
          </div>

          <div className="hd-unified-kpi-card revenue">
            <div className="hd-unified-kpi-content">
              <div className="hd-unified-kpi-icon">
                <CreditCard className="h-7 w-7" />
              </div>
              <div className="hd-unified-kpi-info">
                <h3 className="hd-unified-kpi-label">Total Credit Limit</h3>
                <p className="hd-unified-kpi-value">
                  ETB {stats.totalCredit.toLocaleString()}
                </p>
              </div>
            </div>
          </div>

          <div className="hd-unified-kpi-card pending">
            <div className="hd-unified-kpi-content">
              <div className="hd-unified-kpi-icon">
                <AlertCircle className="h-7 w-7" />
              </div>
              <div className="hd-unified-kpi-info">
                <h3 className="hd-unified-kpi-label">Avg Credit Limit</h3>
                <p className="hd-unified-kpi-value">
                  ETB {Math.round(stats.avgCredit).toLocaleString()}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Enhanced Customer Table */}
        <div className="hd-unified-card">
          <div className="hd-unified-card-header">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="hd-unified-kpi-icon w-8 h-8">
                  <Users className="h-4 w-4" />
                </div>
                <h2 className="hd-unified-card-title">
                  Customers ({filteredCustomers.length})
                </h2>
              </div>
              <div className="flex items-center space-x-2">
                <button className="p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-all duration-200">
                  <FileText className="h-4 w-4" />
                </button>
                <button className="p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-all duration-200">
                  <Download className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
          
          {filteredCustomers && filteredCustomers.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-200 dark:border-gray-700">
                    <th className="text-left py-3 px-3 sm:px-4 md:px-6 font-semibold text-gray-900 dark:text-white">Customer</th>
                    <th className="hidden md:table-cell text-left py-3 px-3 sm:px-4 md:px-6 font-semibold text-gray-900 dark:text-white">Contact</th>
                    <th className="hidden lg:table-cell text-left py-3 px-3 sm:px-4 md:px-6 font-semibold text-gray-900 dark:text-white">Location</th>
                    <th className="text-left py-3 px-3 sm:px-4 md:px-6 font-semibold text-gray-900 dark:text-white">Status</th>
                    <th className="hidden xl:table-cell text-left py-3 px-3 sm:px-4 md:px-6 font-semibold text-gray-900 dark:text-white">Credit Limit</th>
                    <th className="text-left py-3 px-3 sm:px-4 md:px-6 font-semibold text-gray-900 dark:text-white">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredCustomers.map((customer, index) => (
                    <tr
                      key={customer.id}
                      className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"
                    >
                      <td className="py-3 px-3 sm:px-4 md:px-6">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-semibold">
                            {customer.name.charAt(0).toUpperCase()}
                          </div>
                          <div>
                            <div className="font-semibold text-gray-900 dark:text-white">
                              {customer.name}
                            </div>
                            <div className="text-sm text-gray-500 dark:text-gray-400 capitalize">
                              {customer.type}
                            </div>
                          </div>
                        </div>
                      </td>
                      
                      <td className="hidden md:table-cell py-3 px-3 sm:px-4 md:px-6">
                        <div className="space-y-1">
                          <div className="text-sm text-gray-900 dark:text-white">
                            {customer.contact.email || 'No email'}
                          </div>
                          <div className="text-sm text-gray-500 dark:text-gray-400">
                            {customer.contact.phone}
                          </div>
                        </div>
                      </td>
                      
                      <td className="hidden lg:table-cell py-3 px-3 sm:px-4 md:px-6">
                        <div>
                          <div className="text-sm font-medium text-gray-900 dark:text-white">{customer.address.city}</div>
                          <div className="text-sm text-gray-500 dark:text-gray-400">{customer.address.region}</div>
                        </div>
                      </td>
                      
                      <td className="py-3 px-3 sm:px-4 md:px-6">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          customer.status === 'active'
                            ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' :
                          customer.status === 'inactive'
                            ? 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400' :
                            'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
                        }`}>
                          {customer.status.toUpperCase()}
                        </span>
                      </td>
                      
                      <td className="hidden xl:table-cell py-3 px-3 sm:px-4 md:px-6">
                        <div>
                          <div className="text-sm font-semibold text-gray-900 dark:text-white">
                            ETB {customer.creditProfile.creditLimit.toLocaleString()}
                          </div>
                          <div className="text-sm text-gray-500 dark:text-gray-400">
                            {customer.creditProfile.paymentTerms} days
                          </div>
                        </div>
                      </td>
                      
                      <td className="py-3 px-3 sm:px-4 md:px-6">
                        <div className="flex items-center space-x-2 flex-wrap sm:flex-nowrap">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleEditCustomer(customer);
                            }}
                            className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors"
                            title="Edit customer"
                          >
                            <Edit className="h-4 w-4" />
                          </button>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDeleteCustomer(customer);
                            }}
                            className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                            title="Delete customer"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="hd-p-12 hd-text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 hd-bg-secondary hd-rounded-full hd-m-4">
                <Users className="h-8 w-8 hd-text-secondary" />
              </div>
              <h3 className="hd-heading-5 hd-m-2">No customers found</h3>
              <p className="hd-body-small hd-m-6">
                {searchQuery || statusFilter !== 'all' || typeFilter !== 'all'
                  ? 'Try adjusting your filters to see more customers.'
                  : 'Get started by adding your first customer.'}
              </p>
              <button
                onClick={handleAddCustomer}
                className="hd-unified-btn hd-unified-btn-primary"
              >
                <Plus className="h-5 w-5 mr-2" />
                Add Customer
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Enhanced Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingCustomer ? 'Edit Customer' : 'Add New Customer'}
        size="2xl"
      >
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic Information Section */}
          <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                <User className="h-5 w-5 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Basic Information</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="name" className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 block">
                  Customer Name <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                  placeholder="Enter customer name"
                />
              </div>
              <div>
                <Label htmlFor="customerType" className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 block">Customer Type</Label>
                <Select
                  options={[
                    { value: 'retail', label: 'Retail' },
                    { value: 'wholesale', label: 'Wholesale' },
                    { value: 'distributor', label: 'Distributor' }
                  ]}
                  value={formData.customerType}
                  onChange={(value) => setFormData({ ...formData, customerType: value as 'retail' | 'wholesale' | 'distributor' })}
                />
              </div>
            </div>
          </div>

          {/* Contact Information Section */}
          <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-green-600 rounded-lg flex items-center justify-center">
                <Phone className="h-5 w-5 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Contact Information</h3>
            </div>
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="contactPerson" className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 block">
                    Contact Person <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="contactPerson"
                    value={formData.contactPerson}
                    onChange={(e) => setFormData({ ...formData, contactPerson: e.target.value })}
                    required
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                    placeholder="Enter contact person name"
                  />
                </div>
                <div>
                  <Label htmlFor="phone" className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 block">
                    Phone <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="phone"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    required
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                    placeholder="Enter phone number"
                  />
                </div>
              </div>
              <div>
                <Label htmlFor="email" className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 block">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                  placeholder="Enter email address"
                />
              </div>
            </div>
          </div>

          {/* Address Information Section */}
          <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-purple-600 rounded-lg flex items-center justify-center">
                <MapPin className="h-5 w-5 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Address Information</h3>
            </div>
            <div className="space-y-4">
              <div>
                <Label htmlFor="street" className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 block">Street Address</Label>
                <Input
                  id="street"
                  value={formData.street}
                  onChange={(e) => setFormData({ ...formData, street: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                  placeholder="Enter street address"
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="city" className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 block">City</Label>
                  <Input
                    id="city"
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                    placeholder="Enter city"
                  />
                </div>
                <div>
                  <Label htmlFor="region" className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 block">Region</Label>
                  <Input
                    id="region"
                    value={formData.region}
                    onChange={(e) => setFormData({ ...formData, region: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                    placeholder="Enter region"
                  />
                </div>
                <div>
                  <Label htmlFor="country" className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 block">Country</Label>
                  <Input
                    id="country"
                    value={formData.country}
                    onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                    placeholder="Enter country"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Business Information Section */}
          <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-orange-600 rounded-lg flex items-center justify-center">
                <Building className="h-5 w-5 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Business Information</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <Label htmlFor="status" className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 block">Status</Label>
                <Select
                  options={[
                    { value: 'active', label: 'Active' },
                    { value: 'inactive', label: 'Inactive' },
                    { value: 'suspended', label: 'Suspended' }
                  ]}
                  value={formData.status}
                  onChange={(value) => setFormData({ ...formData, status: value as 'active' | 'inactive' | 'suspended' })}
                />
              </div>
              <div>
                <Label htmlFor="creditLimit" className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 block">Credit Limit (ETB)</Label>
                <Input
                  id="creditLimit"
                  type="number"
                  value={formData.creditLimit}
                  onChange={(e) => setFormData({ ...formData, creditLimit: Number(e.target.value) })}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                  placeholder="0"
                />
              </div>
              <div>
                <Label htmlFor="paymentTerms" className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 block">Payment Terms (Days)</Label>
                <Input
                  id="paymentTerms"
                  type="number"
                  value={formData.paymentTerms}
                  onChange={(e) => setFormData({ ...formData, paymentTerms: Number(e.target.value) })}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                  placeholder="30"
                />
              </div>
            </div>
          </div>

          {/* Additional Notes Section */}
          <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-gray-600 rounded-lg flex items-center justify-center">
                <FileText className="h-5 w-5 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Additional Notes</h3>
            </div>
            <div>
              <Textarea
                label="Notes"
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                placeholder="Additional notes about the customer..."
                rows={4}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white resize-none"
              />
            </div>
          </div>

          {/* Form Actions */}
          <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200 dark:border-gray-700">
            <Button
              type="button"
              variant="outline"
              onClick={() => setIsModalOpen(false)}
              className="px-6 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg font-medium transition-colors"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
            >
              {editingCustomer ? 'Update Customer' : 'Add Customer'}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default CustomerList;
