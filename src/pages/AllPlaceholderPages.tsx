import React from 'react';

// Promotions
export const PromotionList: React.FC = () => (<div className="space-y-6"><h1 className="text-2xl font-bold text-gray-900">Promotions</h1><div className="bg-white p-6 rounded-lg shadow"><p className="text-gray-500">Promotion list page - Coming soon</p></div></div>);

// Routes
export const RouteList: React.FC = () => (<div className="space-y-6"><h1 className="text-2xl font-bold text-gray-900">Routes</h1><div className="bg-white p-6 rounded-lg shadow"><p className="text-gray-500">Route list page - Coming soon</p></div></div>);

export const JourneyDetail: React.FC = () => {
  const { id } = require('react-router-dom').useParams<{ id: string }>();
  return (<div className="space-y-6"><h1 className="text-2xl font-bold text-gray-900">Journey Detail</h1><p className="text-gray-600">Route ID: {id}</p><div className="bg-white p-6 rounded-lg shadow"><p className="text-gray-500">Journey detail page - Coming soon</p></div></div>);
};

// Assets
export const AssetList: React.FC = () => (<div className="space-y-6"><h1 className="text-2xl font-bold text-gray-900">Assets</h1><div className="bg-white p-6 rounded-lg shadow"><p className="text-gray-500">Asset list page - Coming soon</p></div></div>);

export const AssetAudit: React.FC = () => {
  const { id } = require('react-router-dom').useParams<{ id: string }>();
  return (<div className="space-y-6"><h1 className="text-2xl font-bold text-gray-900">Asset Audit</h1><p className="text-gray-600">Asset ID: {id}</p><div className="bg-white p-6 rounded-lg shadow"><p className="text-gray-500">Asset audit page - Coming soon</p></div></div>);
};

// Competitor
export const CompetitorList: React.FC = () => (<div className="space-y-6"><h1 className="text-2xl font-bold text-gray-900">Competitor Intelligence</h1><div className="bg-white p-6 rounded-lg shadow"><p className="text-gray-500">Competitor list page - Coming soon</p></div></div>);

export const NewCompetitorEntry: React.FC = () => (<div className="space-y-6"><h1 className="text-2xl font-bold text-gray-900">New Competitor Entry</h1><div className="bg-white p-6 rounded-lg shadow"><p className="text-gray-500">New competitor entry page - Coming soon</p></div></div>);

// Reports
export const Reports: React.FC = () => (<div className="space-y-6"><h1 className="text-2xl font-bold text-gray-900">Reports</h1><div className="bg-white p-6 rounded-lg shadow"><p className="text-gray-500">Reports page - Coming soon</p></div></div>);