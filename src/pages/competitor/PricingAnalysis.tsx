import React, { useState, useEffect } from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  BarChart3, 
  Search,
  Filter,
  Download,
  AlertTriangle,
  Target,
  Percent
} from 'lucide-react';
import { CompetitorProduct, PriceComparison } from '@/types/competitor';
import { getCompetitorProducts } from '@/mock/competitor';
import { mockProducts } from '@/mock/products';

const PricingAnalysis: React.FC = () => {
  const [competitorProducts, setCompetitorProducts] = useState<CompetitorProduct[]>([]);
  const [selectedOwnProduct, setSelectedOwnProduct] = useState<string>('');
  const [priceComparisons, setPriceComparisons] = useState<PriceComparison[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    if (selectedOwnProduct && competitorProducts.length > 0) {
      generatePriceComparisons();
    }
  }, [selectedOwnProduct, competitorProducts]);

  const loadData = async () => {
    setIsLoading(true);
    try {
      const products = await getCompetitorProducts();
      setCompetitorProducts(products);
      if (mockProducts.length > 0) {
        setSelectedOwnProduct(mockProducts[0].id);
      }
    } catch (error) {
      console.error('Failed to load data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const generatePriceComparisons = () => {
    const ownProduct = mockProducts.find(p => p.id === selectedOwnProduct);
    if (!ownProduct) return;

    // Find competitor products in the same category
    const relevantCompetitorProducts = competitorProducts.filter(cp =>
      cp.category.toLowerCase() === ownProduct.category.name.toLowerCase()
    );

    const comparison: PriceComparison = {
      ownProductId: ownProduct.id,
      ownProductName: ownProduct.name,
      ownPrice: ownProduct.basePrice,
      competitorProducts: relevantCompetitorProducts.map(cp => {
        const priceDifference = cp.price - ownProduct.basePrice;
        const percentageDifference = ((cp.price - ownProduct.basePrice) / ownProduct.basePrice) * 100;
        
        return {
          competitorId: cp.competitorId,
          competitorName: cp.competitor.name,
          productName: cp.productName,
          price: cp.price,
          priceDifference,
          percentageDifference
        };
      }).sort((a, b) => a.price - b.price)
    };

    setPriceComparisons([comparison]);
  };

  const getPriceTrendIcon = (percentage: number) => {
    if (percentage > 0) {
      return <TrendingUp className="h-4 w-4 text-red-500" />;
    } else if (percentage < 0) {
      return <TrendingDown className="h-4 w-4 text-green-500" />;
    }
    return <Target className="h-4 w-4 text-gray-500" />;
  };

  const getPriceDifferenceColor = (percentage: number) => {
    if (percentage > 10) return 'text-red-600 dark:text-red-400';
    if (percentage > 0) return 'text-orange-600 dark:text-orange-400';
    if (percentage < -10) return 'text-green-600 dark:text-green-400';
    if (percentage < 0) return 'text-blue-600 dark:text-blue-400';
    return 'text-gray-600 dark:text-gray-400';
  };

  const categories = [...new Set(mockProducts.map(p => p.category))];
  const currentComparison = priceComparisons[0];

  return (
    <div className="hd-page-bg">
      <div className="hd-container">
        {/* Unified Header */}
        <div className="hd-page-header">
          <div>
            <h2 className="hd-heading-4">Pricing Analysis</h2>
            <p className="hd-body-small hd-mt-1">
              Compare your product prices with competitor offerings
            </p>
          </div>
          <button className="hd-unified-btn hd-unified-btn-primary">
            <Download className="h-4 w-4 mr-2" />
            Export Analysis
          </button>
        </div>

        {/* Unified Product Selection */}
        <div className="hd-unified-filters">
          <div className="hd-unified-filters-grid">
            <div>
              <label className="hd-unified-form-label">
                Select Your Product
              </label>
              <select
                value={selectedOwnProduct}
                onChange={(e) => setSelectedOwnProduct(e.target.value)}
                className="hd-unified-form-input"
              >
                <option value="">Select a product...</option>
                {mockProducts.map(product => (
                  <option key={product.id} value={product.id}>
                    {product.name} - ETB {product.basePrice}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="hd-unified-form-label">
                Category Filter
              </label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="hd-unified-form-input"
              >
                <option value="all">All Categories</option>
                {categories.map(category => (
                  <option key={category.name} value={category.name}>{category.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="hd-unified-form-label">
                Search Competitors
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Search className="h-5 w-5 text-gray-400 group-focus-within:text-blue-500 transition-colors duration-200" />
                </div>
                <input
                  type="text"
                  placeholder="Search competitors..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="hd-unified-form-input pl-12"
                />
              </div>
            </div>
          </div>
        </div>

        {isLoading ? (
          <div className="hd-unified-empty-state">
            <div className="hd-unified-empty-state-icon">
              <BarChart3 className="h-8 w-8 text-gray-400 animate-pulse" />
            </div>
            <h3 className="hd-heading-6 hd-mb-2">Loading analysis...</h3>
            <p className="hd-body-small">Please wait while we analyze pricing data.</p>
          </div>
        ) : !currentComparison ? (
          <div className="hd-unified-empty-state">
            <div className="hd-unified-empty-state-icon">
              <Target className="h-8 w-8 text-gray-400" />
            </div>
            <h3 className="hd-heading-6 hd-mb-2">Select a product to analyze</h3>
            <p className="hd-body-small">Choose one of your products to compare with competitor pricing.</p>
          </div>
        ) : (
          <div className="hd-space-y-6">
            {/* Unified Price Overview */}
            <div className="hd-unified-card">
              <h3 className="hd-heading-5 hd-mb-4">
                Price Comparison: {currentComparison.ownProductName}
              </h3>
              
              <div className="hd-unified-kpi-grid hd-mb-6">
                <div className="hd-unified-kpi-card hd-unified-kpi-card-info">
                  <div className="hd-unified-kpi-card-icon">
                    <DollarSign className="h-4 w-4" />
                  </div>
                  <div className="hd-unified-kpi-card-content">
                    <p className="hd-unified-kpi-card-label">Your Price</p>
                    <p className="hd-unified-kpi-card-value">
                      ETB {currentComparison.ownPrice.toFixed(2)}
                    </p>
                  </div>
                </div>

                <div className="hd-unified-kpi-card hd-unified-kpi-card-success">
                  <div className="hd-unified-kpi-card-icon">
                    <TrendingDown className="h-4 w-4" />
                  </div>
                  <div className="hd-unified-kpi-card-content">
                    <p className="hd-unified-kpi-card-label">Lowest Competitor</p>
                    <p className="hd-unified-kpi-card-value">
                      ETB {Math.min(...currentComparison.competitorProducts.map(cp => cp.price)).toFixed(2)}
                    </p>
                  </div>
                </div>

                <div className="hd-unified-kpi-card hd-unified-kpi-card-error">
                  <div className="hd-unified-kpi-card-icon">
                    <TrendingUp className="h-4 w-4" />
                  </div>
                  <div className="hd-unified-kpi-card-content">
                    <p className="hd-unified-kpi-card-label">Highest Competitor</p>
                    <p className="hd-unified-kpi-card-value">
                      ETB {Math.max(...currentComparison.competitorProducts.map(cp => cp.price)).toFixed(2)}
                    </p>
                  </div>
                </div>

                <div className="hd-unified-kpi-card hd-unified-kpi-card-neutral">
                  <div className="hd-unified-kpi-card-icon">
                    <BarChart3 className="h-4 w-4" />
                  </div>
                  <div className="hd-unified-kpi-card-content">
                    <p className="hd-unified-kpi-card-label">Average Market</p>
                    <p className="hd-unified-kpi-card-value">
                      ETB {(currentComparison.competitorProducts.reduce((sum, cp) => sum + cp.price, 0) / currentComparison.competitorProducts.length).toFixed(2)}
                    </p>
                  </div>
                </div>
              </div>

            {/* Price Chart Visualization */}
            <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4">
              <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">Price Comparison Chart</h4>
              <div className="space-y-3">
                {/* Your Product */}
                <div className="flex items-center">
                  <div className="w-32 text-sm font-medium text-gray-900 dark:text-white truncate">
                    Your Product
                  </div>
                  <div className="flex-1 mx-4">
                    <div className="relative">
                      <div className="h-6 bg-gray-200 dark:bg-gray-600 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-blue-500 rounded-full flex items-center justify-end pr-2"
                          style={{ 
                            width: `${(currentComparison.ownPrice / Math.max(...currentComparison.competitorProducts.map(cp => cp.price), currentComparison.ownPrice)) * 100}%` 
                          }}
                        >
                          <span className="text-xs font-medium text-white">
                            ETB {currentComparison.ownPrice.toFixed(2)}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Competitor Products */}
                {currentComparison.competitorProducts.map((cp, index) => (
                  <div key={index} className="flex items-center">
                    <div className="w-32 text-sm text-gray-700 dark:text-gray-300 truncate">
                      {cp.competitorName}
                    </div>
                    <div className="flex-1 mx-4">
                      <div className="relative">
                        <div className="h-6 bg-gray-200 dark:bg-gray-600 rounded-full overflow-hidden">
                          <div 
                            className={`h-full rounded-full flex items-center justify-end pr-2 ${
                              cp.price > currentComparison.ownPrice 
                                ? 'bg-red-500' 
                                : cp.price < currentComparison.ownPrice 
                                ? 'bg-green-500' 
                                : 'bg-gray-500'
                            }`}
                            style={{ 
                              width: `${(cp.price / Math.max(...currentComparison.competitorProducts.map(cp => cp.price), currentComparison.ownPrice)) * 100}%` 
                            }}
                          >
                            <span className="text-xs font-medium text-white">
                              ETB {cp.price.toFixed(2)}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

            {/* Unified Detailed Comparison Table */}
            <div className="hd-unified-table-container">
              <div className="hd-unified-table-header">
                <h3 className="hd-heading-5">Detailed Price Analysis</h3>
              </div>
              <table className="hd-unified-table">
                <thead>
                  <tr>
                    <th>Competitor</th>
                    <th>Product</th>
                    <th>Price</th>
                    <th>Difference</th>
                    <th>Percentage</th>
                    <th>Position</th>
                  </tr>
                </thead>
                <tbody>
                  {currentComparison.competitorProducts.map((cp, index) => (
                    <tr key={index}>
                      <td>
                        <div className="hd-body-medium hd-font-medium">
                          {cp.competitorName}
                        </div>
                      </td>
                      <td>
                        <div className="hd-body-small">
                          {cp.productName}
                        </div>
                      </td>
                      <td>
                        <div className="hd-body-small hd-font-semibold">
                          ETB {cp.price.toFixed(2)}
                        </div>
                      </td>
                      <td>
                        <div className={`hd-body-small hd-font-medium ${getPriceDifferenceColor(cp.percentageDifference)}`}>
                          {cp.priceDifference > 0 ? '+' : ''}ETB {cp.priceDifference.toFixed(2)}
                        </div>
                      </td>
                      <td>
                        <div className={`hd-flex hd-items-center hd-body-small hd-font-medium ${getPriceDifferenceColor(cp.percentageDifference)}`}>
                          {getPriceTrendIcon(cp.percentageDifference)}
                          <span className="hd-ml-1">
                            {cp.percentageDifference > 0 ? '+' : ''}{cp.percentageDifference.toFixed(1)}%
                          </span>
                        </div>
                      </td>
                      <td>
                        <span className={`hd-unified-badge ${
                          cp.price < currentComparison.ownPrice
                            ? 'hd-unified-badge-success'
                            : cp.price > currentComparison.ownPrice
                            ? 'hd-unified-badge-error'
                            : 'hd-unified-badge-neutral'
                        }`}>
                          {cp.price < currentComparison.ownPrice ? 'Lower' : cp.price > currentComparison.ownPrice ? 'Higher' : 'Same'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Unified Pricing Insights */}
            <div className="hd-unified-card">
              <h3 className="hd-heading-5 hd-mb-4">Pricing Insights</h3>
              <div className="hd-grid hd-grid-cols-1 md:hd-grid-cols-2 hd-gap-6">
                <div>
                  <h4 className="hd-body-medium hd-font-medium hd-mb-3">Market Position</h4>
                  <div className="hd-space-y-2">
                    {currentComparison.competitorProducts.filter(cp => cp.price < currentComparison.ownPrice).length > 0 && (
                      <div className="hd-flex hd-items-center hd-body-small text-orange-600 dark:text-orange-400">
                        <AlertTriangle className="h-4 w-4 mr-2" />
                        {currentComparison.competitorProducts.filter(cp => cp.price < currentComparison.ownPrice).length} competitors offer lower prices
                      </div>
                    )}
                    {currentComparison.competitorProducts.filter(cp => cp.price > currentComparison.ownPrice).length > 0 && (
                      <div className="hd-flex hd-items-center hd-body-small text-green-600 dark:text-green-400">
                        <Target className="h-4 w-4 mr-2" />
                        You're priced below {currentComparison.competitorProducts.filter(cp => cp.price > currentComparison.ownPrice).length} competitors
                      </div>
                    )}
                  </div>
                </div>
                <div>
                  <h4 className="hd-body-medium hd-font-medium hd-mb-3">Recommendations</h4>
                  <div className="hd-space-y-2 hd-body-small">
                    {currentComparison.competitorProducts.some(cp => cp.percentageDifference < -10) && (
                      <p>• Consider price optimization - some competitors are significantly cheaper</p>
                    )}
                    {currentComparison.competitorProducts.every(cp => cp.price > currentComparison.ownPrice) && (
                      <p>• You have competitive pricing advantage in this category</p>
                    )}
                    <p>• Monitor price changes regularly for market positioning</p>
                  </div>
                </div>
              </div>
            </div>
        </div>
      )}
      </div>
    </div>
  );
};

export default PricingAnalysis;