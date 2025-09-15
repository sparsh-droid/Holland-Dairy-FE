import React from 'react';
import { useParams } from 'react-router-dom';

const CustomerDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Customer Detail</h1>
      <p className="text-gray-600">Customer ID: {id}</p>
      <div className="bg-white p-6 rounded-lg shadow">
        <p className="text-gray-500">Customer detail page - Coming soon</p>
      </div>
    </div>
  );
};

export default CustomerDetail;