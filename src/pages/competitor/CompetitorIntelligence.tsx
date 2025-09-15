import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Eye,
  Camera,
  TrendingUp,
  PieChart,
  FileText,
  Search,
  Filter,
  Plus,
  Download,
  RefreshCw
} from 'lucide-react';
import MarketResearch from './MarketResearch';
import PhotoEvidence from './PhotoEvidence';
import PricingAnalysis from './PricingAnalysis';
import MarketShareTracking from './MarketShareTracking';
import FieldReports from './FieldReports';

type TabType = 'market-research' | 'photo-evidence' | 'pricing-analysis' | 'market-share' | 'field-reports';

const CompetitorIntelligence: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<TabType>('market-research');

  const tabs = [
    {
      id: 'market-research' as TabType,
      label: 'Market Research',
      icon: Eye,
      description: 'Competitor products and pricing data',
    },
    {
      id: 'photo-evidence' as TabType,
      label: 'Photo Evidence',
      icon: Camera,
      description: 'Visual proof of competitor activities',
    },
    {
      id: 'pricing-analysis' as TabType,
      label: 'Pricing Analysis',
      icon: TrendingUp,
      description: 'Price comparison and analysis',
    },
    {
      id: 'market-share' as TabType,
      label: 'Market Share',
      icon: PieChart,
      description: 'Market share tracking and trends',
    },
    {
      id: 'field-reports' as TabType,
      label: 'Field Reports',
      icon: FileText,
      description: 'On-ground observations and reports',
    },
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'market-research':
        return <MarketResearch />;
      case 'photo-evidence':
        return <PhotoEvidence />;
      case 'pricing-analysis':
        return <PricingAnalysis />;
      case 'market-share':
        return <MarketShareTracking />;
      case 'field-reports':
        return <FieldReports />;
      default:
        return <MarketResearch />;
    }
  };

  return (
    <div className="hd-page-bg">
      {/* Unified Header */}
      <div className="hd-page-header">
        <div className="hd-container">
          <div className="hd-page-header-content">
            <div className="hd-page-header-info">
              <div className="hd-page-header-icon">
                <Eye className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className="hd-page-title">Competitor Intelligence</h1>
                <p className="hd-page-subtitle">
                  Monitor competitor activities, analyze market trends, and track competitive positioning
                </p>
              </div>
            </div>
            <div className="hd-flex hd-items-center hd-gap-3">
              <button
                onClick={() => navigate('/competitors/new')}
                className="hd-unified-btn hd-unified-btn-primary"
              >
                <Plus className="h-4 w-4 mr-2" />
                Add Data
              </button>
              <button className="hd-unified-btn hd-unified-btn-secondary">
                <Download className="h-4 w-4 mr-2" />
                Export
              </button>
              <button className="hd-unified-btn hd-unified-btn-secondary">
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="hd-container">
        {/* Unified Navigation Tabs */}
        <div className="hd-m-8">
          <div className="hd-border-b hd-border-primary">
            <nav className="-mb-px hd-flex hd-gap-8 hd-overflow-x-auto">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`group hd-inline-flex hd-items-center hd-p-4 hd-border-b-2 hd-font-medium hd-body hd-whitespace-nowrap hd-transition-all ${
                      isActive
                        ? 'hd-border-primary-500 hd-text-primary'
                        : 'hd-border-transparent hd-text-secondary hover:hd-text-primary hover:hd-border-gray-300'
                    }`}
                  >
                    <Icon className={`mr-2 h-5 w-5 ${
                      isActive
                        ? 'hd-text-primary'
                        : 'hd-text-secondary group-hover:hd-text-primary'
                    }`} />
                    <div className="hd-text-left">
                      <div className="hd-font-medium">{tab.label}</div>
                      <div className="hd-caption hd-hidden sm:hd-block">
                        {tab.description}
                      </div>
                    </div>
                  </button>
                );
              })}
            </nav>
          </div>
        </div>

        {/* Unified Tab Content */}
        <div className="hd-unified-card">
          {renderTabContent()}
        </div>
      </div>
    </div>
  );
};

export default CompetitorIntelligence;