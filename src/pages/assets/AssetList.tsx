import React from 'react';

const AssetList: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Asset Management (POSM)</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Manage point-of-sale materials and track asset conditions across customer locations
          </p>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow">
        <div className="text-center">
          <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/20 rounded-lg flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl">📦</span>
          </div>
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-2">
            Asset Management System
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Welcome to the comprehensive POSM (Point of Sale Materials) management system.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Asset Types</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">Manage fridges, coolers, signage, and displays</p>
            </div>
            <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Location Tracking</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">Track asset placement at customer sites</p>
            </div>
            <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Condition Monitoring</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">Schedule audits and monitor conditions</p>
            </div>
            <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Photo Documentation</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">Visual records of asset conditions</p>
            </div>
            <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Maintenance Scheduling</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">Preventive maintenance calendar</p>
            </div>
            <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Reporting</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">Export and analyze asset data</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AssetList;