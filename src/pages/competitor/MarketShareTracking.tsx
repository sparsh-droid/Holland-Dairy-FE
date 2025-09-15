import React, { useState, useEffect } from 'react';
import { 
  PieChart, 
  BarChart3, 
  TrendingUp, 
  TrendingDown, 
  Target,
  Filter,
  Download,
  Calendar,
  MapPin,
  Award,
  AlertTriangle
} from 'lucide-react';
import { MarketShareData, CompetitorAnalytics } from '@/types/competitor';
import { getMarketShareData, getCompetitorAnalytics } from '@/mock/competitor';

const MarketShareTracking: React.FC = () => {
  const [marketShareData, setMarketShareData] = useState<MarketShareData[]>([]);
  const [analytics, setAnalytics] = useState<CompetitorAnalytics | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedPeriod, setSelectedPeriod] = useState('2024-Q1');
  const [selectedRegion, setSelectedRegion] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('all');

  useEffect(() => {
    loadData();
  }, [selectedPeriod, selectedRegion, selectedCategory]);

  const loadData = async () => {
    setIsLoading(true);
    try {
      const [shareData, analyticsData] = await Promise.all([
        getMarketShareData({ period: selectedPeriod, region: selectedRegion, category: selectedCategory }),
        getCompetitorAnalytics()
      ]);
      setMarketShareData(shareData);
      setAnalytics(analyticsData);
    } catch (error) {
      console.error('Failed to load market share data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const getShareChangeIcon = (change?: number) => {
    if (!change) return null;
    if (change > 0) {
      return <TrendingUp className="h-4 w-4 text-green-500" />;
    } else if (change < 0) {
      return <TrendingDown className="h-4 w-4 text-red-500" />;
    }
    return <Target className="h-4 w-4 text-gray-500" />;
  };

  const getShareChangeColor = (change?: number) => {
    if (!change) return 'text-gray-600 dark:text-gray-400';
    if (change > 0) return 'text-green-600 dark:text-green-400';
    if (change < 0) return 'text-red-600 dark:text-red-400';
    return 'text-gray-600 dark:text-gray-400';
  };

  const periods = ['2024-Q1', '2023-Q4', '2023-Q3', '2023-Q2'];
  const regions = ['all', 'Addis Ababa', 'Oromia', 'Amhara', 'SNNP'];
  const categories = ['all', 'Milk', 'Yogurt', 'Cheese', 'Butter'];

  // Calculate pie chart data
  const pieChartData = marketShareData.map(item => ({
    name: item.competitorName,
    value: item.marketShare,
    color: item.competitorId === 'HOLLAND' ? '#3B82F6' : 
           item.competitorId === 'COMP001' ? '#10B981' :
           item.competitorId === 'COMP002' ? '#F59E0B' :
           item.competitorId === 'COMP003' ? '#EF4444' :
           '#8B5CF6'
  }));

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Market Share Tracking</h2>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Monitor competitive positioning and market dynamics
          </p>
        </div>
        <button className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
          <Download className="h-4 w-4 mr-2" />
          Export Report
        </button>
      </div>

      {/* Filters */}
      <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Time Period
            </label>
            <select
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {periods.map(period => (
                <option key={period} value={period}>{period}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Region
            </label>
            <select
              value={selectedRegion}
              onChange={(e) => setSelectedRegion(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {regions.map(region => (
                <option key={region} value={region}>
                  {region === 'all' ? 'All Regions' : region}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Category
            </label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {categories.map(category => (
                <option key={category} value={category}>
                  {category === 'all' ? 'All Categories' : category}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-end">
            <button
              onClick={loadData}
              className="w-full px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
            >
              Apply Filters
            </button>
          </div>
        </div>
      </div>

      {isLoading ? (
        <div className="p-12 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-100 dark:bg-gray-700 rounded-full mb-4">
            <PieChart className="h-8 w-8 text-gray-400 animate-pulse" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Loading market data...</h3>
          <p className="text-gray-600 dark:text-gray-400">Please wait while we analyze market share trends.</p>
        </div>
      ) : (
        <div className="space-y-6">
          {/* KPI Cards */}
          {analytics && (
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-sm">
                <div className="flex items-center">
                  <div className="flex-shrink-0 w-8 h-8 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center">
                    <TrendingUp className="h-4 w-4 text-green-600 dark:text-green-400" />
                  </div>
                  <div className="ml-3">
                    <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Market Growth</p>
                    <p className="text-lg font-semibold text-gray-900 dark:text-white">
                      {analytics.marketGrowthRate.toFixed(1)}%
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-sm">
                <div className="flex items-center">
                  <div className="flex-shrink-0 w-8 h-8 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
                    <Target className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div className="ml-3">
                    <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Gained Share</p>
                    <p className="text-lg font-semibold text-green-600 dark:text-green-400">
                      +{analytics.gainedShare.toFixed(1)}%
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-sm">
                <div className="flex items-center">
                  <div className="flex-shrink-0 w-8 h-8 bg-red-100 dark:bg-red-900/30 rounded-lg flex items-center justify-center">
                    <AlertTriangle className="h-4 w-4 text-red-600 dark:text-red-400" />
                  </div>
                  <div className="ml-3">
                    <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Lost Share</p>
                    <p className="text-lg font-semibold text-red-600 dark:text-red-400">
                      -{analytics.lostShare.toFixed(1)}%
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-sm">
                <div className="flex items-center">
                  <div className="flex-shrink-0 w-8 h-8 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center">
                    <BarChart3 className="h-4 w-4 text-purple-600 dark:text-purple-400" />
                  </div>
                  <div className="ml-3">
                    <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Market Size</p>
                    <p className="text-lg font-semibold text-gray-900 dark:text-white">
                      ETB {(analytics.totalMarketSize / 1000000).toFixed(1)}M
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Market Share Visualization */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Pie Chart */}
            <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Market Share Distribution</h3>
              <div className="relative">
                {/* Simple pie chart representation */}
                <div className="w-64 h-64 mx-auto relative">
                  <svg viewBox="0 0 200 200" className="w-full h-full">
                    {pieChartData.map((item, index) => {
                      const startAngle = pieChartData.slice(0, index).reduce((sum, d) => sum + (d.value / 100) * 360, 0);
                      const endAngle = startAngle + (item.value / 100) * 360;
                      const largeArcFlag = item.value > 50 ? 1 : 0;
                      
                      const x1 = 100 + 80 * Math.cos((startAngle - 90) * Math.PI / 180);
                      const y1 = 100 + 80 * Math.sin((startAngle - 90) * Math.PI / 180);
                      const x2 = 100 + 80 * Math.cos((endAngle - 90) * Math.PI / 180);
                      const y2 = 100 + 80 * Math.sin((endAngle - 90) * Math.PI / 180);
                      
                      return (
                        <path
                          key={index}
                          d={`M 100 100 L ${x1} ${y1} A 80 80 0 ${largeArcFlag} 1 ${x2} ${y2} Z`}
                          fill={item.color}
                          className="hover:opacity-80 transition-opacity"
                        />
                      );
                    })}
                  </svg>
                </div>
                
                {/* Legend */}
                <div className="mt-4 space-y-2">
                  {pieChartData.map((item, index) => (
                    <div key={index} className="flex items-center">
                      <div 
                        className="w-3 h-3 rounded-full mr-2"
                        style={{ backgroundColor: item.color }}
                      ></div>
                      <span className="text-sm text-gray-700 dark:text-gray-300">
                        {item.name}: {item.value.toFixed(1)}%
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Top Competitors */}
            <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Top Competitors</h3>
              {analytics && (
                <div className="space-y-4">
                  {analytics.topCompetitors.map((competitor, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                      <div className="flex items-center">
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center mr-3 ${
                          index === 0 ? 'bg-yellow-100 dark:bg-yellow-900/30' :
                          index === 1 ? 'bg-gray-100 dark:bg-gray-700' :
                          'bg-orange-100 dark:bg-orange-900/30'
                        }`}>
                          <Award className={`h-4 w-4 ${
                            index === 0 ? 'text-yellow-600 dark:text-yellow-400' :
                            index === 1 ? 'text-gray-600 dark:text-gray-400' :
                            'text-orange-600 dark:text-orange-400'
                          }`} />
                        </div>
                        <div>
                          <div className="font-medium text-gray-900 dark:text-white">
                            {competitor.competitorName}
                          </div>
                          <div className="text-sm text-gray-500 dark:text-gray-400">
                            Rank #{index + 1}
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-semibold text-gray-900 dark:text-white">
                          {competitor.marketShare.toFixed(1)}%
                        </div>
                        <div className={`flex items-center text-sm ${
                          competitor.trend === 'up' ? 'text-green-600 dark:text-green-400' :
                          competitor.trend === 'down' ? 'text-red-600 dark:text-red-400' :
                          'text-gray-500 dark:text-gray-400'
                        }`}>
                          {competitor.trend === 'up' ? <TrendingUp className="h-3 w-3 mr-1" /> :
                           competitor.trend === 'down' ? <TrendingDown className="h-3 w-3 mr-1" /> :
                           <Target className="h-3 w-3 mr-1" />}
                          {competitor.trend}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Detailed Market Share Table */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Market Share Details</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                <thead className="bg-gray-50 dark:bg-gray-700">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Competitor
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Current Share
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Previous Share
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Change
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Trend
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Region
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                  {marketShareData.map((item, index) => (
                    <tr key={index} className="hover:bg-gray-50 dark:hover:bg-gray-700/50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className={`w-10 h-10 rounded-lg flex items-center justify-center mr-3 ${
                            item.competitorId === 'HOLLAND' ? 'bg-blue-100 dark:bg-blue-900/30' : 'bg-gray-100 dark:bg-gray-700'
                          }`}>
                            <Target className={`h-5 w-5 ${
                              item.competitorId === 'HOLLAND' ? 'text-blue-600 dark:text-blue-400' : 'text-gray-600 dark:text-gray-400'
                            }`} />
                          </div>
                          <div className="text-sm font-medium text-gray-900 dark:text-white">
                            {item.competitorName}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-semibold text-gray-900 dark:text-white">
                          {item.marketShare.toFixed(1)}%
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-500 dark:text-gray-400">
                          {item.previousShare?.toFixed(1) || 'N/A'}%
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className={`text-sm font-medium ${getShareChangeColor(item.shareChange)}`}>
                          {item.shareChange ? (
                            <>
                              {item.shareChange > 0 ? '+' : ''}{item.shareChange.toFixed(1)}%
                            </>
                          ) : 'N/A'}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          {getShareChangeIcon(item.shareChange)}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-500 dark:text-gray-400">
                          {item.region || 'All Regions'}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MarketShareTracking;