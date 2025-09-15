import React, { useState } from 'react';
import {
  FileText,
  Download,
  Calendar,
  Filter,
  TrendingUp,
  Users,
  Package,
  DollarSign,
  MapPin,
  BarChart3,
  PieChart as PieChartIcon,
  FileSpreadsheet,
  Eye,
  ArrowUpRight,
  Zap,
  Target,
  Award,
  Activity,
  Globe,
  Layers,
  RefreshCw,
  Star,
  AlertCircle,
  CheckCircle
} from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import Select from '@/components/ui/select';
import DataTable, { Column } from '@/components/ui/data-table';
import { BarChart, PieChart } from '@/components/ui/chart';

interface ReportCard {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  category: 'sales' | 'inventory' | 'customer' | 'financial' | 'operational';
  color: string;
  gradient: string;
}

const Reports: React.FC = () => {
  const [selectedReport, setSelectedReport] = useState<string | null>(null);
  const [dateRange, setDateRange] = useState({ from: '', to: '' });
  const [filters, setFilters] = useState({
    region: '',
    customer: '',
    product: '',
    salesRep: ''
  });

  const reportCards: ReportCard[] = [
    {
      id: 'sales-summary',
      title: 'Sales Performance',
      description: 'Comprehensive sales analytics and performance metrics',
      icon: <TrendingUp className="h-6 w-6" />,
      category: 'sales',
      color: 'from-blue-500 to-blue-600',
      gradient: 'from-blue-500/25 to-blue-600/25'
    },
    {
      id: 'customer-analysis',
      title: 'Customer Intelligence',
      description: 'Customer behavior insights and segmentation analytics',
      icon: <Users className="h-6 w-6" />,
      category: 'customer',
      color: 'from-green-500 to-emerald-600',
      gradient: 'from-green-500/25 to-emerald-600/25'
    },
    {
      id: 'inventory-report',
      title: 'Inventory Analytics',
      description: 'Stock optimization and inventory movement analysis',
      icon: <Package className="h-6 w-6" />,
      category: 'inventory',
      color: 'from-orange-500 to-orange-600',
      gradient: 'from-orange-500/25 to-orange-600/25'
    },
    {
      id: 'financial-report',
      title: 'Financial Dashboard',
      description: 'Revenue analysis and financial performance metrics',
      icon: <DollarSign className="h-6 w-6" />,
      category: 'financial',
      color: 'from-purple-500 to-purple-600',
      gradient: 'from-purple-500/25 to-purple-600/25'
    },
    {
      id: 'regional-performance',
      title: 'Regional Analytics',
      description: 'Geographic performance and market penetration',
      icon: <MapPin className="h-6 w-6" />,
      category: 'sales',
      color: 'from-red-500 to-rose-600',
      gradient: 'from-red-500/25 to-rose-600/25'
    },
    {
      id: 'product-performance',
      title: 'Product Intelligence',
      description: 'Product performance and category analysis',
      icon: <BarChart3 className="h-6 w-6" />,
      category: 'sales',
      color: 'from-indigo-500 to-indigo-600',
      gradient: 'from-indigo-500/25 to-indigo-600/25'
    },
    {
      id: 'operational-metrics',
      title: 'Operations Dashboard',
      description: 'Operational efficiency and process analytics',
      icon: <Activity className="h-6 w-6" />,
      category: 'operational',
      color: 'from-teal-500 to-teal-600',
      gradient: 'from-teal-500/25 to-teal-600/25'
    },
    {
      id: 'market-analysis',
      title: 'Market Intelligence',
      description: 'Market trends and competitive analysis',
      icon: <Globe className="h-6 w-6" />,
      category: 'sales',
      color: 'from-pink-500 to-pink-600',
      gradient: 'from-pink-500/25 to-pink-600/25'
    }
  ];

  // Mock data for reports
  const salesSummaryData = [
    { period: 'January 2024', revenue: 2450000, orders: 1250, customers: 450, growth: 12.5 },
    { period: 'February 2024', revenue: 2890000, orders: 1380, customers: 520, growth: 18.0 },
    { period: 'March 2024', revenue: 3240000, orders: 1520, customers: 580, growth: 12.1 },
    { period: 'April 2024', revenue: 2980000, orders: 1420, customers: 540, growth: -8.0 },
    { period: 'May 2024', revenue: 3560000, orders: 1680, customers: 620, growth: 19.5 },
    { period: 'June 2024', revenue: 3870000, orders: 1820, customers: 680, growth: 8.7 }
  ];

  const customerAnalysisData = [
    { segment: 'High Value', count: 125, revenue: 1250000, avgOrder: 10000, retention: 95 },
    { segment: 'Medium Value', count: 340, revenue: 850000, avgOrder: 2500, retention: 78 },
    { segment: 'Low Value', count: 680, revenue: 340000, avgOrder: 500, retention: 45 },
    { segment: 'New Customers', count: 95, revenue: 190000, avgOrder: 2000, retention: 65 }
  ];

  const inventoryData = [
    { product: 'Fresh Milk 1L', stock: 2500, reserved: 450, available: 2050, status: 'Good', turnover: 8.5 },
    { product: 'Greek Yogurt 500g', stock: 1200, reserved: 200, available: 1000, status: 'Good', turnover: 6.2 },
    { product: 'Cheddar Cheese 200g', stock: 150, reserved: 120, available: 30, status: 'Low', turnover: 12.1 },
    { product: 'Butter 250g', stock: 80, reserved: 75, available: 5, status: 'Critical', turnover: 15.3 },
    { product: 'Ice Cream 1L', stock: 300, reserved: 50, available: 250, status: 'Good', turnover: 4.8 }
  ];

  const regionalData = [
    { name: 'Addis Ababa', value: 850000, growth: 15.2, customers: 245 },
    { name: 'Oromia', value: 650000, growth: 8.7, customers: 189 },
    { name: 'Amhara', value: 480000, growth: 12.1, customers: 156 },
    { name: 'SNNPR', value: 320000, growth: 6.5, customers: 98 },
    { name: 'Tigray', value: 280000, growth: 4.2, customers: 87 }
  ];

  const productCategoryData = [
    { name: 'Milk Products', value: 45, color: '#3B82F6', revenue: 1850000 },
    { name: 'Yogurt', value: 25, color: '#10B981', revenue: 1025000 },
    { name: 'Cheese', value: 15, color: '#F59E0B', revenue: 615000 },
    { name: 'Butter', value: 10, color: '#EF4444', revenue: 410000 },
    { name: 'Others', value: 5, color: '#8B5CF6', revenue: 205000 }
  ];

  const handleExportReport = (format: 'pdf' | 'excel' | 'csv') => {
    // Mock export functionality
    console.log(`Exporting ${selectedReport} as ${format}`);
    alert(`Report exported as ${format.toUpperCase()}`);
  };

  const renderReportContent = () => {
    if (!selectedReport) {
      return (
        <div className="flex flex-col items-center justify-center py-16 px-6">
          <div className="flex items-center justify-center w-20 h-20 bg-gradient-to-br from-blue-100 to-blue-200 dark:from-blue-900/30 dark:to-blue-800/30 rounded-2xl mb-6">
            <FileText className="h-10 w-10 text-blue-600 dark:text-blue-400" />
          </div>
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Select a Report</h3>
          <p className="text-gray-600 dark:text-gray-400 text-center max-w-md">
            Choose a report from the cards above to view detailed analytics and insights
          </p>
        </div>
      );
    }

    switch (selectedReport) {
      case 'sales-summary':
        return (
          <div className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-xl rounded-2xl border border-gray-200/50 dark:border-gray-700/50 shadow-xl shadow-gray-900/5 dark:shadow-black/20 p-6">
                <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-6 flex items-center">
                  <TrendingUp className="h-5 w-5 mr-2 text-blue-600 dark:text-blue-400" />
                  Monthly Revenue Trend
                </h4>
                <BarChart 
                  data={salesSummaryData.map(d => ({ name: d.period.split(' ')[0], value: d.revenue }))} 
                  height={300} 
                />
              </div>
              <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-xl rounded-2xl border border-gray-200/50 dark:border-gray-700/50 shadow-xl shadow-gray-900/5 dark:shadow-black/20 p-6">
                <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-6 flex items-center">
                  <BarChart3 className="h-5 w-5 mr-2 text-green-600 dark:text-green-400" />
                  Growth Analysis
                </h4>
                <div className="space-y-4">
                  {salesSummaryData.slice(-3).map((item, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-gradient-to-r from-gray-50/80 to-blue-50/80 dark:from-gray-800/80 dark:to-gray-700/80 rounded-xl">
                      <div>
                        <div className="text-sm font-semibold text-gray-900 dark:text-white">{item.period}</div>
                        <div className="text-xs text-gray-600 dark:text-gray-400">ETB {item.revenue.toLocaleString()}</div>
                      </div>
                      <div className={`flex items-center px-3 py-1.5 rounded-full text-xs font-bold ${
                        item.growth > 0 
                          ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white' 
                          : 'bg-gradient-to-r from-red-500 to-rose-500 text-white'
                      }`}>
                        <ArrowUpRight className={`h-3 w-3 mr-1 ${item.growth < 0 ? 'rotate-90' : ''}`} />
                        {Math.abs(item.growth)}%
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-xl rounded-2xl border border-gray-200/50 dark:border-gray-700/50 shadow-xl shadow-gray-900/5 dark:shadow-black/20 p-6">
              <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-6">Sales Summary Table</h4>
              <DataTable
                data={salesSummaryData}
                columns={[
                  { key: 'period', title: 'Period', sortable: true },
                  { key: 'revenue', title: 'Revenue (ETB)', sortable: true, render: (value) => value.toLocaleString() },
                  { key: 'orders', title: 'Orders', sortable: true },
                  { key: 'customers', title: 'Customers', sortable: true },
                  { 
                    key: 'growth', 
                    title: 'Growth %', 
                    sortable: true, 
                    render: (value) => (
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-bold ${
                        value > 0 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                      }`}>
                        {value > 0 ? '+' : ''}{value}%
                      </span>
                    )
                  }
                ]}
                pageSize={6}
                searchable={false}
              />
            </div>
          </div>
        );

      case 'customer-analysis':
        return (
          <div className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-xl rounded-2xl border border-gray-200/50 dark:border-gray-700/50 shadow-xl shadow-gray-900/5 dark:shadow-black/20 p-6">
                <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-6 flex items-center">
                  <Users className="h-5 w-5 mr-2 text-green-600 dark:text-green-400" />
                  Customer Distribution
                </h4>
                <PieChart data={customerAnalysisData.map((d, i) => ({ 
                  name: d.segment, 
                  value: d.count, 
                  color: ['#3B82F6', '#10B981', '#F59E0B', '#EF4444'][i] 
                }))} />
              </div>
              <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-xl rounded-2xl border border-gray-200/50 dark:border-gray-700/50 shadow-xl shadow-gray-900/5 dark:shadow-black/20 p-6">
                <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-6 flex items-center">
                  <Target className="h-5 w-5 mr-2 text-purple-600 dark:text-purple-400" />
                  Retention Rates
                </h4>
                <div className="space-y-4">
                  {customerAnalysisData.map((segment, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-semibold text-gray-900 dark:text-white">{segment.segment}</span>
                        <span className="text-sm font-bold text-gray-600 dark:text-gray-400">{segment.retention}%</span>
                      </div>
                      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full ${
                            segment.retention >= 80 ? 'bg-gradient-to-r from-green-500 to-emerald-500' :
                            segment.retention >= 60 ? 'bg-gradient-to-r from-yellow-500 to-orange-500' :
                            'bg-gradient-to-r from-red-500 to-rose-500'
                          }`}
                          style={{ width: `${segment.retention}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-xl rounded-2xl border border-gray-200/50 dark:border-gray-700/50 shadow-xl shadow-gray-900/5 dark:shadow-black/20 p-6">
              <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-6">Customer Segmentation Analysis</h4>
              <DataTable
                data={customerAnalysisData}
                columns={[
                  { key: 'segment', title: 'Customer Segment', sortable: true },
                  { key: 'count', title: 'Count', sortable: true },
                  { key: 'revenue', title: 'Revenue (ETB)', sortable: true, render: (value) => value.toLocaleString() },
                  { key: 'avgOrder', title: 'Avg Order Value', sortable: true, render: (value) => `ETB ${value.toLocaleString()}` },
                  { 
                    key: 'retention', 
                    title: 'Retention Rate', 
                    sortable: true, 
                    render: (value) => (
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-bold ${
                        value >= 80 ? 'bg-green-100 text-green-800' :
                        value >= 60 ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {value}%
                      </span>
                    )
                  }
                ]}
                searchable={false}
              />
            </div>
          </div>
        );

      case 'inventory-report':
        return (
          <div className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
              <div className="bg-gradient-to-br from-blue-500 via-blue-600 to-blue-700 rounded-2xl p-6 text-white shadow-xl shadow-blue-500/25">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-blue-100 text-sm font-semibold mb-1">Total Stock Value</p>
                    <p className="text-white text-2xl font-bold">ETB 2.4M</p>
                  </div>
                  <Package className="h-8 w-8 text-blue-200" />
                </div>
              </div>
              <div className="bg-gradient-to-br from-green-500 via-green-600 to-emerald-700 rounded-2xl p-6 text-white shadow-xl shadow-green-500/25">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-green-100 text-sm font-semibold mb-1">Avg Turnover</p>
                    <p className="text-white text-2xl font-bold">9.4x</p>
                  </div>
                  <RefreshCw className="h-8 w-8 text-green-200" />
                </div>
              </div>
              <div className="bg-gradient-to-br from-orange-500 via-orange-600 to-amber-700 rounded-2xl p-6 text-white shadow-xl shadow-orange-500/25">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-orange-100 text-sm font-semibold mb-1">Low Stock Items</p>
                    <p className="text-white text-2xl font-bold">2</p>
                  </div>
                  <AlertCircle className="h-8 w-8 text-orange-200" />
                </div>
              </div>
            </div>
            <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-xl rounded-2xl border border-gray-200/50 dark:border-gray-700/50 shadow-xl shadow-gray-900/5 dark:shadow-black/20 p-6">
              <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-6">Current Inventory Status</h4>
              <DataTable
                data={inventoryData}
                columns={[
                  { key: 'product', title: 'Product', sortable: true },
                  { key: 'stock', title: 'Total Stock', sortable: true },
                  { key: 'reserved', title: 'Reserved', sortable: true },
                  { key: 'available', title: 'Available', sortable: true },
                  { key: 'turnover', title: 'Turnover Rate', sortable: true, render: (value) => `${value}x` },
                  { 
                    key: 'status', 
                    title: 'Status', 
                    render: (value) => (
                      <span className={`inline-flex items-center px-3 py-1.5 text-xs font-bold rounded-full shadow-sm ${
                        value === 'Good' ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-green-200 dark:shadow-green-900/30' :
                        value === 'Low' ? 'bg-gradient-to-r from-yellow-500 to-orange-500 text-white shadow-yellow-200 dark:shadow-yellow-900/30' :
                        'bg-gradient-to-r from-red-500 to-rose-500 text-white shadow-red-200 dark:shadow-red-900/30'
                      }`}>
                        <div className="w-1.5 h-1.5 rounded-full bg-white mr-2" />
                        {value.toUpperCase()}
                      </span>
                    )
                  }
                ]}
                searchable={false}
              />
            </div>
          </div>
        );

      case 'regional-performance':
        return (
          <div className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-xl rounded-2xl border border-gray-200/50 dark:border-gray-700/50 shadow-xl shadow-gray-900/5 dark:shadow-black/20 p-6">
                <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-6 flex items-center">
                  <MapPin className="h-5 w-5 mr-2 text-red-600 dark:text-red-400" />
                  Regional Sales Distribution
                </h4>
                <BarChart data={regionalData.map(d => ({ name: d.name, value: d.value }))} height={300} />
              </div>
              <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-xl rounded-2xl border border-gray-200/50 dark:border-gray-700/50 shadow-xl shadow-gray-900/5 dark:shadow-black/20 p-6">
                <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-6 flex items-center">
                  <Globe className="h-5 w-5 mr-2 text-indigo-600 dark:text-indigo-400" />
                  Market Share by Region
                </h4>
                <PieChart data={regionalData.map((d, i) => ({ 
                  name: d.name, 
                  value: d.value, 
                  color: ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6'][i] 
                }))} />
              </div>
            </div>
            <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-xl rounded-2xl border border-gray-200/50 dark:border-gray-700/50 shadow-xl shadow-gray-900/5 dark:shadow-black/20 p-6">
              <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-6">Regional Performance Details</h4>
              <DataTable
                data={regionalData}
                columns={[
                  { key: 'name', title: 'Region', sortable: true },
                  { key: 'value', title: 'Revenue (ETB)', sortable: true, render: (value) => value.toLocaleString() },
                  { key: 'customers', title: 'Customers', sortable: true },
                  { 
                    key: 'growth', 
                    title: 'Growth %', 
                    sortable: true, 
                    render: (value) => (
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-bold ${
                        value > 10 ? 'bg-green-100 text-green-800' :
                        value > 5 ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        +{value}%
                      </span>
                    )
                  }
                ]}
                searchable={false}
              />
            </div>
          </div>
        );

      case 'product-performance':
        return (
          <div className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-xl rounded-2xl border border-gray-200/50 dark:border-gray-700/50 shadow-xl shadow-gray-900/5 dark:shadow-black/20 p-6">
                <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-6 flex items-center">
                  <Layers className="h-5 w-5 mr-2 text-indigo-600 dark:text-indigo-400" />
                  Product Category Performance
                </h4>
                <PieChart data={productCategoryData} size={300} />
              </div>
              <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-xl rounded-2xl border border-gray-200/50 dark:border-gray-700/50 shadow-xl shadow-gray-900/5 dark:shadow-black/20 p-6">
                <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-6 flex items-center">
                  <Award className="h-5 w-5 mr-2 text-yellow-600 dark:text-yellow-400" />
                  Top Performers
                </h4>
                <div className="space-y-4">
                  {productCategoryData.map((category, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-gradient-to-r from-gray-50/80 to-indigo-50/80 dark:from-gray-800/80 dark:to-gray-700/80 rounded-xl">
                      <div className="flex items-center">
                        <div 
                          className="w-4 h-4 rounded-full mr-3" 
                          style={{ backgroundColor: category.color }}
                        ></div>
                        <div>
                          <div className="text-sm font-semibold text-gray-900 dark:text-white">{category.name}</div>
                          <div className="text-xs text-gray-600 dark:text-gray-400">{category.value}% market share</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-bold text-gray-900 dark:text-white">ETB {category.revenue.toLocaleString()}</div>
                        <div className="flex items-center text-xs text-green-600 dark:text-green-400">
                          <Star className="h-3 w-3 mr-1" />
                          Top seller
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return (
          <div className="flex flex-col items-center justify-center py-16 px-6">
            <div className="flex items-center justify-center w-20 h-20 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-700 rounded-2xl mb-6">
              <FileText className="h-10 w-10 text-gray-400 dark:text-gray-500" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Report Not Available</h3>
            <p className="text-gray-600 dark:text-gray-400 text-center max-w-md">
              This report is currently under development. Please check back later.
            </p>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50/30 to-purple-50/20 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800">
      {/* Modern Header with Glass Effect */}
      <div className="sticky top-0 z-40 backdrop-blur-xl bg-white/80 dark:bg-gray-900/80 border-b border-gray-200/50 dark:border-gray-700/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center space-x-4">
              <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500 via-indigo-600 to-purple-600 shadow-lg shadow-indigo-500/25">
                <BarChart3 className="h-7 w-7 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-gray-900 via-indigo-800 to-purple-800 dark:from-white dark:via-indigo-200 dark:to-purple-200 bg-clip-text text-transparent">
                  Reports & Analytics
                </h1>
                <p className="text-sm text-gray-600 dark:text-gray-400 font-medium">
                  Generate comprehensive business reports and insights
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <button className="inline-flex items-center px-4 py-2.5 text-sm font-semibold text-gray-700 dark:text-gray-200 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-300/50 dark:border-gray-600/50 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700/80 hover:border-gray-400/50 dark:hover:border-gray-500/50 transition-all duration-200 shadow-sm hover:shadow-md group">
                <RefreshCw className="h-4 w-4 mr-2 group-hover:scale-110 transition-transform duration-200" />
                Refresh
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Advanced Filters */}
        <div className="mb-8">
          <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-xl rounded-2xl border border-gray-200/50 dark:border-gray-700/50 shadow-xl shadow-gray-900/5 dark:shadow-black/20 p-6">
            <div className="flex items-center space-x-4 mb-6">
              <Filter className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
              <h3 className="text-lg font-bold text-gray-900 dark:text-white">Report Filters</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
              <div>
                <Label htmlFor="dateFrom" className="text-sm font-semibold text-gray-900 dark:text-white mb-2">From Date</Label>
                <Input
                  id="dateFrom"
                  type="date"
                  value={dateRange.from}
                  onChange={(e) => setDateRange({ ...dateRange, from: e.target.value })}
                  className="w-full p-3 text-sm font-medium bg-white/80 dark:bg-gray-900/80 border border-gray-300/50 dark:border-gray-600/50 rounded-xl focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 dark:focus:border-indigo-400 transition-all duration-200"
                />
              </div>
              <div>
                <Label htmlFor="dateTo" className="text-sm font-semibold text-gray-900 dark:text-white mb-2">To Date</Label>
                <Input
                  id="dateTo"
                  type="date"
                  value={dateRange.to}
                  onChange={(e) => setDateRange({ ...dateRange, to: e.target.value })}
                  className="w-full p-3 text-sm font-medium bg-white/80 dark:bg-gray-900/80 border border-gray-300/50 dark:border-gray-600/50 rounded-xl focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 dark:focus:border-indigo-400 transition-all duration-200"
                />
              </div>
              <div>
                <Label className="text-sm font-semibold text-gray-900 dark:text-white mb-2">Region</Label>
                <Select
                  options={[
                    { value: '', label: 'All Regions' },
                    { value: 'addis-ababa', label: 'Addis Ababa' },
                    { value: 'oromia', label: 'Oromia' },
                    { value: 'amhara', label: 'Amhara' },
                    { value: 'snnpr', label: 'SNNPR' }
                  ]}
                  value={filters.region}
                  onChange={(value) => setFilters({ ...filters, region: value })}
                />
              </div>
              <div>
                <Label className="text-sm font-semibold text-gray-900 dark:text-white mb-2">Customer Type</Label>
                <Select
                  options={[
                    { value: '', label: 'All Customers' },
                    { value: 'retail', label: 'Retail' },
                    { value: 'wholesale', label: 'Wholesale' },
                    { value: 'distributor', label: 'Distributor' }
                  ]}
                  value={filters.customer}
                  onChange={(value) => setFilters({ ...filters, customer: value })}
                />
              </div>
              <div>
                <Label className="text-sm font-semibold text-gray-900 dark:text-white mb-2">Product Category</Label>
                <Select
                  options={[
                    { value: '', label: 'All Products' },
                    { value: 'milk', label: 'Milk Products' },
                    { value: 'yogurt', label: 'Yogurt' },
                    { value: 'cheese', label: 'Cheese' },
                    { value: 'butter', label: 'Butter' }
                  ]}
                  value={filters.product}
                  onChange={(value) => setFilters({ ...filters, product: value })}
                />
              </div>
              <div>
                <Label className="text-sm font-semibold text-gray-900 dark:text-white mb-2">Sales Rep</Label>
                <Select
                  options={[
                    { value: '', label: 'All Sales Reps' },
                    { value: 'rep1', label: 'John Doe' },
                    { value: 'rep2', label: 'Jane Smith' },
                    { value: 'rep3', label: 'Mike Johnson' }
                  ]}
                  value={filters.salesRep}
                  onChange={(value) => setFilters({ ...filters, salesRep: value })}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Report Cards */}
        <div className="mb-8">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Available Reports</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {reportCards.map((report) => (
              <div
                key={report.id}
                className={`group relative overflow-hidden bg-white/70 dark:bg-gray-800/70 backdrop-blur-xl border border-gray-200/50 dark:border-gray-700/50 rounded-2xl p-6 cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-xl shadow-xl shadow-gray-900/5 dark:shadow-black/20 ${
                  selectedReport === report.id ? `ring-2 ring-offset-2 ring-offset-transparent bg-gradient-to-br ${report.color} text-white shadow-2xl` : `hover:shadow-${report.gradient}`
                }`}
                onClick={() => setSelectedReport(report.id)}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative flex items-center space-x-4">
                  <div className={`p-3 rounded-2xl ${selectedReport === report.id ? 'bg-white/20 backdrop-blur-sm' : `bg-gradient-to-br ${report.color} text-white shadow-lg`}`}>
                    {report.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className={`text-lg font-bold mb-2 ${selectedReport === report.id ? 'text-white' : 'text-gray-900 dark:text-white'}`}>
                      {report.title}
                    </h3>
                    <p className={`text-sm font-medium ${selectedReport === report.id ? 'text-white/80' : 'text-gray-600 dark:text-gray-400'}`}>
                      {report.description}
                    </p>
                    <span className={`inline-block mt-3 px-3 py-1.5 text-xs font-bold rounded-full ${
                      selectedReport === report.id ? 'bg-white/20 text-white' :
                      report.category === 'sales' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300' :
                      report.category === 'customer' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300' :
                      report.category === 'inventory' ? 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300' :
                      report.category === 'financial' ? 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300' :
                      'bg-teal-100 text-teal-800 dark:bg-teal-900/30 dark:text-teal-300'
                    }`}>
                      {report.category.toUpperCase()}
                    </span>
                  </div>
                </div>
                {selectedReport === report.id && (
                  <div className="absolute top-4 right-4">
                    <CheckCircle className="h-6 w-6 text-white" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Report Content */}
        <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-xl rounded-2xl border border-gray-200/50 dark:border-gray-700/50 shadow-xl shadow-gray-900/5 dark:shadow-black/20 overflow-hidden">
          <div className="px-6 py-5 border-b border-gray-200/50 dark:border-gray-700/50 bg-gradient-to-r from-gray-50/50 to-indigo-50/30 dark:from-gray-800/50 dark:to-gray-700/30">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                  {selectedReport ? reportCards.find(r => r.id === selectedReport)?.title : 'Report Preview'}
                </h2>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  {selectedReport ? 'Detailed analytics and insights' : 'Select a report to view detailed analytics'}
                </p>
              </div>
              {selectedReport && (
                <div className="flex space-x-2">
                  <Button
                    variant="outline"
                    onClick={() => handleExportReport('pdf')}
                    className="inline-flex items-center px-4 py-2 text-sm font-semibold text-gray-700 dark:text-gray-200 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-300/50 dark:border-gray-600/50 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700/80 transition-all duration-200 shadow-sm hover:shadow-md group"
                  >
                    <FileText className="h-4 w-4 mr-2 group-hover:scale-110 transition-transform duration-200" />
                    PDF
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => handleExportReport('excel')}
                    className="inline-flex items-center px-4 py-2 text-sm font-semibold text-gray-700 dark:text-gray-200 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-300/50 dark:border-gray-600/50 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700/80 transition-all duration-200 shadow-sm hover:shadow-md group"
                  >
                    <FileSpreadsheet className="h-4 w-4 mr-2 group-hover:scale-110 transition-transform duration-200" />
                    Excel
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => handleExportReport('csv')}
                    className="inline-flex items-center px-4 py-2 text-sm font-semibold text-gray-700 dark:text-gray-200 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-300/50 dark:border-gray-600/50 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700/80 transition-all duration-200 shadow-sm hover:shadow-md group"
                  >
                    <Download className="h-4 w-4 mr-2 group-hover:scale-110 transition-transform duration-200" />
                    CSV
                  </Button>
                </div>
              )}
            </div>
          </div>
          <div className="p-6">
            {renderReportContent()}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;