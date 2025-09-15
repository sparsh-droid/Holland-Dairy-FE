import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { TrendingUp, Camera, Plus, Minus, X, Search, DollarSign } from 'lucide-react';
import { Customer, CompetitorProduct, CompetitorPricing } from '@/types';
import { mockCustomers } from '@/mock/customers';
import { mockProducts } from '@/mock/products';
import { createCompetitorEntry } from '@/mock/competitor';

interface CompetitorPhoto {
  id: string;
  file: File | null;
  preview: string;
  timestamp: string;
  description: string;
}

const NewCompetitorEntry: React.FC = () => {
  const navigate = useNavigate();
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [customerSearch, setCustomerSearch] = useState('');
  const [competitorName, setCompetitorName] = useState('');
  const [competitorProducts, setCompetitorProducts] = useState<CompetitorProduct[]>([]);
  const [promotions, setPromotions] = useState<string[]>([]);
  const [newPromotion, setNewPromotion] = useState('');
  const [pricing, setPricing] = useState<CompetitorPricing[]>([]);
  const [photos, setPhotos] = useState<CompetitorPhoto[]>([]);
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const filteredCustomers = mockCustomers.filter(customer =>
    customer.name.toLowerCase().includes(customerSearch.toLowerCase()) ||
    customer.code.toLowerCase().includes(customerSearch.toLowerCase())
  );

  const availabilityOptions = [
    { value: 'in_stock', label: 'In Stock', color: 'bg-green-100 text-green-800' },
    { value: 'out_of_stock', label: 'Out of Stock', color: 'bg-red-100 text-red-800' },
    { value: 'limited', label: 'Limited', color: 'bg-yellow-100 text-yellow-800' },
  ];

  const addCompetitorProduct = () => {
    const newProduct: CompetitorProduct = {
      name: '',
      brand: competitorName,
      price: 0,
      availability: 'in_stock',
    };
    setCompetitorProducts([...competitorProducts, newProduct]);
  };

  const updateCompetitorProduct = (index: number, field: keyof CompetitorProduct, value: any) => {
    const updated = [...competitorProducts];
    updated[index] = { ...updated[index], [field]: value };
    setCompetitorProducts(updated);

    // Auto-create pricing comparison if product name matches our products
    if (field === 'name' && value) {
      const ourProduct = mockProducts.find(p => 
        p.name.toLowerCase().includes(value.toLowerCase()) ||
        value.toLowerCase().includes(p.name.toLowerCase())
      );
      
      if (ourProduct && updated[index].price > 0) {
        const existingPricing = pricing.find(p => p.productName === value);
        if (!existingPricing) {
          const newPricing: CompetitorPricing = {
            productName: value,
            competitorPrice: updated[index].price,
            ourPrice: ourProduct.basePrice,
            priceDifference: ourProduct.basePrice - updated[index].price,
          };
          setPricing([...pricing, newPricing]);
        }
      }
    }

    if (field === 'price' && updated[index].name) {
      const existingPricingIndex = pricing.findIndex(p => p.productName === updated[index].name);
      if (existingPricingIndex >= 0) {
        const updatedPricing = [...pricing];
        updatedPricing[existingPricingIndex] = {
          ...updatedPricing[existingPricingIndex],
          competitorPrice: value,
          priceDifference: updatedPricing[existingPricingIndex].ourPrice - value,
        };
        setPricing(updatedPricing);
      }
    }
  };

  const removeCompetitorProduct = (index: number) => {
    const productName = competitorProducts[index].name;
    setCompetitorProducts(competitorProducts.filter((_, i) => i !== index));
    setPricing(pricing.filter(p => p.productName !== productName));
  };

  const addPromotion = () => {
    if (newPromotion.trim()) {
      setPromotions([...promotions, newPromotion.trim()]);
      setNewPromotion('');
    }
  };

  const removePromotion = (index: number) => {
    setPromotions(promotions.filter((_, i) => i !== index));
  };

  const handlePhotoCapture = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    
    files.forEach(file => {
      const preview = URL.createObjectURL(file);
      const newPhoto: CompetitorPhoto = {
        id: Date.now().toString() + Math.random(),
        file,
        preview,
        timestamp: new Date().toISOString(),
        description: '',
      };
      setPhotos(prev => [...prev, newPhoto]);
    });
  };

  const updatePhotoDescription = (photoId: string, description: string) => {
    setPhotos(photos.map(photo => 
      photo.id === photoId ? { ...photo, description } : photo
    ));
  };

  const removePhoto = (photoId: string) => {
    setPhotos(photos.filter(p => p.id !== photoId));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCustomer || !competitorName || competitorProducts.length === 0) return;

    setIsSubmitting(true);
    try {
      const entryData = {
        customerId: selectedCustomer.id,
        competitorName,
        products: competitorProducts,
        promotions,
        pricing,
        photos: photos.map(p => p.preview), // In real app, upload photos first
        notes,
      };

      await createCompetitorEntry(entryData);
      navigate('/competitors');
    } catch (error) {
      console.error('Failed to create competitor entry:', error);
      alert('Failed to create competitor entry. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
          <TrendingUp className="h-6 w-6" />
          New Competitor Entry
        </h1>
        <button
          onClick={() => navigate('/competitors')}
          className="px-4 py-2 text-gray-600 hover:text-gray-800"
        >
          Cancel
        </button>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Form */}
        <div className="lg:col-span-2 space-y-6">
          {/* Customer Selection */}
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-lg font-semibold mb-4">Select Customer Location</h2>
            <div className="relative mb-4">
              <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search customers..."
                value={customerSearch}
                onChange={(e) => setCustomerSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            
            {selectedCustomer ? (
              <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold text-blue-900">{selectedCustomer.name}</h3>
                    <p className="text-sm text-blue-700">{selectedCustomer.code}</p>
                    <p className="text-sm text-blue-600">{selectedCustomer.address.city}, {selectedCustomer.address.region}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedCustomer(null)}
                    className="text-blue-600 hover:text-blue-800"
                  >
                    Change
                  </button>
                </div>
              </div>
            ) : (
              <div className="max-h-48 overflow-y-auto space-y-2">
                {filteredCustomers.map((customer) => (
                  <div
                    key={customer.id}
                    onClick={() => setSelectedCustomer(customer)}
                    className="p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer"
                  >
                    <h3 className="font-medium">{customer.name}</h3>
                    <p className="text-sm text-gray-600">{customer.code}</p>
                    <p className="text-sm text-gray-500">{customer.address.city}, {customer.address.region}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Competitor Information */}
          {selectedCustomer && (
            <div className="bg-white p-6 rounded-lg shadow">
              <h2 className="text-lg font-semibold mb-4">Competitor Information</h2>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Competitor Name *
                </label>
                <input
                  type="text"
                  value={competitorName}
                  onChange={(e) => setCompetitorName(e.target.value)}
                  placeholder="Enter competitor name or brand"
                  required
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
          )}

          {/* Competitor Products */}
          {competitorName && (
            <div className="bg-white p-6 rounded-lg shadow">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold">Competitor Products</h2>
                <button
                  type="button"
                  onClick={addCompetitorProduct}
                  className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  <Plus className="h-4 w-4" />
                  Add Product
                </button>
              </div>

              <div className="space-y-4">
                {competitorProducts.map((product, index) => (
                  <div key={index} className="p-4 border border-gray-200 rounded-lg">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Product Name
                        </label>
                        <input
                          type="text"
                          value={product.name}
                          onChange={(e) => updateCompetitorProduct(index, 'name', e.target.value)}
                          placeholder="Product name"
                          className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Brand
                        </label>
                        <input
                          type="text"
                          value={product.brand}
                          onChange={(e) => updateCompetitorProduct(index, 'brand', e.target.value)}
                          placeholder="Brand name"
                          className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Price (ETB)
                        </label>
                        <div className="relative">
                          <DollarSign className="absolute left-2 top-2 h-4 w-4 text-gray-400" />
                          <input
                            type="number"
                            step="0.01"
                            min="0"
                            value={product.price}
                            onChange={(e) => updateCompetitorProduct(index, 'price', parseFloat(e.target.value) || 0)}
                            placeholder="0.00"
                            className="w-full pl-8 pr-2 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          />
                        </div>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Availability
                        </label>
                        <div className="flex items-center gap-2">
                          <select
                            value={product.availability}
                            onChange={(e) => updateCompetitorProduct(index, 'availability', e.target.value)}
                            className="flex-1 p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          >
                            {availabilityOptions.map(({ value, label }) => (
                              <option key={value} value={value}>{label}</option>
                            ))}
                          </select>
                          <button
                            type="button"
                            onClick={() => removeCompetitorProduct(index)}
                            className="p-2 text-red-600 hover:text-red-800"
                          >
                            <X className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Promotions */}
          {competitorName && (
            <div className="bg-white p-6 rounded-lg shadow">
              <h2 className="text-lg font-semibold mb-4">Promotions & Offers</h2>
              <div className="space-y-3">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newPromotion}
                    onChange={(e) => setNewPromotion(e.target.value)}
                    placeholder="Describe promotion or offer..."
                    className="flex-1 p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addPromotion())}
                  />
                  <button
                    type="button"
                    onClick={addPromotion}
                    className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                  >
                    Add
                  </button>
                </div>
                
                {promotions.length > 0 && (
                  <div className="space-y-2">
                    {promotions.map((promotion, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-green-50 border border-green-200 rounded-lg">
                        <span className="text-sm text-green-800">{promotion}</span>
                        <button
                          type="button"
                          onClick={() => removePromotion(index)}
                          className="text-green-600 hover:text-green-800"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Photos */}
          {competitorName && (
            <div className="bg-white p-6 rounded-lg shadow">
              <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <Camera className="h-5 w-5" />
                Photos
              </h2>
              
              <div className="space-y-4">
                <div>
                  <input
                    type="file"
                    accept="image/*"
                    capture="environment"
                    multiple
                    onChange={handlePhotoCapture}
                    className="w-full p-3 border border-gray-300 rounded-lg"
                  />
                  <p className="text-sm text-gray-500 mt-1">
                    Capture photos of competitor products, displays, pricing, etc.
                  </p>
                </div>

                {photos.length > 0 && (
                  <div>
                    <h3 className="text-sm font-medium mb-2">Captured Photos ({photos.length})</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {photos.map((photo) => (
                        <div key={photo.id} className="relative">
                          <img
                            src={photo.preview}
                            alt="Competitor"
                            className="w-full h-32 object-cover rounded-lg border"
                          />
                          <button
                            type="button"
                            onClick={() => removePhoto(photo.id)}
                            className="absolute top-2 right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs hover:bg-red-600"
                          >
                            ×
                          </button>
                          <div className="mt-2">
                            <input
                              type="text"
                              value={photo.description}
                              onChange={(e) => updatePhotoDescription(photo.id, e.target.value)}
                              placeholder="Photo description..."
                              className="w-full p-2 text-xs border border-gray-300 rounded focus:ring-1 focus:ring-blue-500"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Notes */}
          {competitorName && (
            <div className="bg-white p-6 rounded-lg shadow">
              <h2 className="text-lg font-semibold mb-4">Additional Notes</h2>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Add any additional observations, customer feedback, market insights, etc."
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                rows={4}
              />
            </div>
          )}
        </div>

        {/* Summary Sidebar */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-lg shadow sticky top-6">
            <h2 className="text-lg font-semibold mb-4">Entry Summary</h2>
            
            {!selectedCustomer || !competitorName ? (
              <div className="text-center py-8 text-gray-500">
                <TrendingUp className="h-12 w-12 mx-auto mb-3 text-gray-300" />
                <p>Complete the form to see summary</p>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Location:</span>
                    <span className="font-medium">{selectedCustomer.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Competitor:</span>
                    <span className="font-medium">{competitorName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Products:</span>
                    <span className="font-medium">{competitorProducts.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Promotions:</span>
                    <span className="font-medium">{promotions.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Photos:</span>
                    <span className="font-medium">{photos.length}</span>
                  </div>
                </div>

                {/* Price Comparison */}
                {pricing.length > 0 && (
                  <div className="pt-4 border-t">
                    <h3 className="text-sm font-medium text-gray-700 mb-2">Price Comparison</h3>
                    <div className="space-y-2">
                      {pricing.map((price, index) => (
                        <div key={index} className="text-xs">
                          <div className="font-medium">{price.productName}</div>
                          <div className="flex justify-between">
                            <span>Competitor: ETB {price.competitorPrice}</span>
                            <span>Us: ETB {price.ourPrice}</span>
                          </div>
                          <div className={`text-right ${
                            price.priceDifference > 0 ? 'text-green-600' : 'text-red-600'
                          }`}>
                            {price.priceDifference > 0 ? '+' : ''}ETB {price.priceDifference.toFixed(2)}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={!selectedCustomer || !competitorName || competitorProducts.length === 0 || isSubmitting}
                  className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed font-medium"
                >
                  {isSubmitting ? 'Saving Entry...' : 'Save Competitor Entry'}
                </button>
              </div>
            )}
          </div>
        </div>
      </form>
    </div>
  );
};

export default NewCompetitorEntry;