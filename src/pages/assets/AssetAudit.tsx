import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Camera, CheckCircle, AlertTriangle, X, Upload, MapPin } from 'lucide-react';
import { Asset, AssetCondition, AssetStatus } from '@/types';
import { getAssetById, createAssetAudit } from '@/mock/assets';

interface AuditPhoto {
  id: string;
  file: File | null;
  preview: string;
  timestamp: string;
}

const AssetAudit: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [asset, setAsset] = useState<Asset | null>(null);
  const [condition, setCondition] = useState<AssetCondition>('good');
  const [status, setStatus] = useState<AssetStatus>('active');
  const [photos, setPhotos] = useState<AuditPhoto[]>([]);
  const [notes, setNotes] = useState('');
  const [issues, setIssues] = useState<string[]>([]);
  const [newIssue, setNewIssue] = useState('');
  const [actionRequired, setActionRequired] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const conditionOptions = [
    { value: 'excellent', label: 'Excellent', color: 'bg-green-100 text-green-800', description: 'Perfect condition, no issues' },
    { value: 'good', label: 'Good', color: 'bg-blue-100 text-blue-800', description: 'Minor wear, fully functional' },
    { value: 'fair', label: 'Fair', color: 'bg-yellow-100 text-yellow-800', description: 'Some wear, needs attention' },
    { value: 'poor', label: 'Poor', color: 'bg-orange-100 text-orange-800', description: 'Significant issues, needs repair' },
    { value: 'damaged', label: 'Damaged', color: 'bg-red-100 text-red-800', description: 'Severely damaged, may need replacement' },
  ];

  const statusOptions = [
    { value: 'active', label: 'Active', color: 'bg-green-100 text-green-800', description: 'Asset is in use' },
    { value: 'inactive', label: 'Inactive', color: 'bg-gray-100 text-gray-800', description: 'Asset is not in use' },
    { value: 'maintenance', label: 'Maintenance', color: 'bg-yellow-100 text-yellow-800', description: 'Asset needs maintenance' },
    { value: 'removed', label: 'Removed', color: 'bg-red-100 text-red-800', description: 'Asset has been removed' },
  ];

  useEffect(() => {
    if (id) {
      loadAsset();
    }
  }, [id]);

  const loadAsset = async () => {
    try {
      const assetData = await getAssetById(id!);
      if (assetData) {
        setAsset(assetData);
        setCondition(assetData.condition);
        setStatus(assetData.status);
      } else {
        navigate('/assets');
      }
    } catch (error) {
      console.error('Failed to load asset:', error);
      navigate('/assets');
    }
  };

  const handlePhotoCapture = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    
    files.forEach(file => {
      const preview = URL.createObjectURL(file);
      const newPhoto: AuditPhoto = {
        id: Date.now().toString() + Math.random(),
        file,
        preview,
        timestamp: new Date().toISOString(),
      };
      setPhotos(prev => [...prev, newPhoto]);
    });
  };

  const removePhoto = (photoId: string) => {
    setPhotos(photos.filter(p => p.id !== photoId));
  };

  const addIssue = () => {
    if (newIssue.trim()) {
      setIssues([...issues, newIssue.trim()]);
      setNewIssue('');
    }
  };

  const removeIssue = (index: number) => {
    setIssues(issues.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!asset) return;

    setIsSubmitting(true);
    try {
      const auditData = {
        assetId: asset.id,
        condition,
        status,
        photos: photos.map(p => p.preview), // In real app, upload photos first
        notes,
        issues,
        actionRequired: actionRequired || undefined,
      };

      await createAssetAudit(auditData);
      setShowSuccess(true);
    } catch (error) {
      console.error('Failed to create audit:', error);
      alert('Failed to create audit. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (showSuccess) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-900">Audit Complete</h1>
          <button
            onClick={() => navigate('/assets')}
            className="px-4 py-2 text-gray-600 hover:text-gray-800"
          >
            Back to Assets
          </button>
        </div>

        <div className="bg-white p-8 rounded-lg shadow text-center">
          <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
          <h2 className="text-2xl font-semibold text-green-700 mb-2">Asset Audit Completed!</h2>
          <p className="text-gray-600 mb-6">
            Audit has been recorded and will be synced when online.
          </p>
          
          <div className="bg-gray-50 p-6 rounded-lg mb-6 text-left max-w-md mx-auto">
            <h3 className="font-semibold mb-4">Audit Summary</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Asset:</span>
                <span className="font-medium">{asset?.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Condition:</span>
                <span className="font-medium capitalize">{condition}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Status:</span>
                <span className="font-medium capitalize">{status}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Photos:</span>
                <span className="font-medium">{photos.length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Issues:</span>
                <span className="font-medium">{issues.length}</span>
              </div>
            </div>
          </div>

          <div className="flex gap-4 justify-center">
            <button
              onClick={() => navigate('/assets')}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
            >
              Back to Assets
            </button>
            <button
              onClick={() => window.location.reload()}
              className="bg-gray-200 text-gray-800 px-6 py-3 rounded-lg hover:bg-gray-300"
            >
              Audit Another Asset
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!asset) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-500">Loading asset...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Asset Audit</h1>
        <button
          onClick={() => navigate('/assets')}
          className="px-4 py-2 text-gray-600 hover:text-gray-800"
        >
          Cancel
        </button>
      </div>

      {/* Asset Information */}
      <div className="bg-white p-6 rounded-lg shadow">
        <h2 className="text-lg font-semibold mb-4">Asset Information</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Asset Name</label>
            <p className="mt-1 text-sm text-gray-900 font-medium">{asset.name}</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Asset Code</label>
            <p className="mt-1 text-sm text-gray-900">{asset.code}</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Type</label>
            <p className="mt-1 text-sm text-gray-900 capitalize">{asset.type.replace('_', ' ')}</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Customer</label>
            <p className="mt-1 text-sm text-gray-900">{asset.customer.name}</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Location</label>
            <p className="mt-1 text-sm text-gray-900 flex items-center gap-1">
              <MapPin className="h-3 w-3" />
              {asset.location}
            </p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Last Audit</label>
            <p className="mt-1 text-sm text-gray-900">
              {asset.lastAuditDate ? new Date(asset.lastAuditDate).toLocaleDateString() : 'Never'}
            </p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Audit Form */}
        <div className="space-y-6">
          {/* Condition Assessment */}
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-lg font-semibold mb-4">Condition Assessment</h2>
            <div className="space-y-3">
              {conditionOptions.map(({ value, label, color, description }) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setCondition(value as AssetCondition)}
                  className={`w-full p-4 border rounded-lg text-left transition-colors ${
                    condition === value
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="flex items-center gap-3">
                        <span className={`px-2 py-1 text-xs font-semibold rounded-full ${color}`}>
                          {label}
                        </span>
                        {condition === value && <CheckCircle className="h-4 w-4 text-blue-600" />}
                      </div>
                      <p className="text-sm text-gray-600 mt-1">{description}</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Status Update */}
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-lg font-semibold mb-4">Status Update</h2>
            <div className="space-y-3">
              {statusOptions.map(({ value, label, color, description }) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setStatus(value as AssetStatus)}
                  className={`w-full p-4 border rounded-lg text-left transition-colors ${
                    status === value
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="flex items-center gap-3">
                        <span className={`px-2 py-1 text-xs font-semibold rounded-full ${color}`}>
                          {label}
                        </span>
                        {status === value && <CheckCircle className="h-4 w-4 text-blue-600" />}
                      </div>
                      <p className="text-sm text-gray-600 mt-1">{description}</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Issues */}
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-lg font-semibold mb-4">Issues Identified</h2>
            <div className="space-y-3">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newIssue}
                  onChange={(e) => setNewIssue(e.target.value)}
                  placeholder="Describe any issues found..."
                  className="flex-1 p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addIssue())}
                />
                <button
                  type="button"
                  onClick={addIssue}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  Add
                </button>
              </div>
              
              {issues.length > 0 && (
                <div className="space-y-2">
                  {issues.map((issue, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-red-50 border border-red-200 rounded-lg">
                      <div className="flex items-center gap-2">
                        <AlertTriangle className="h-4 w-4 text-red-600" />
                        <span className="text-sm text-red-800">{issue}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeIssue(index)}
                        className="text-red-600 hover:text-red-800"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Photos and Notes */}
        <div className="space-y-6">
          {/* Photo Capture */}
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Camera className="h-5 w-5" />
              Audit Photos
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
                  Capture photos of the asset condition
                </p>
              </div>

              {photos.length > 0 && (
                <div>
                  <h3 className="text-sm font-medium mb-2">Captured Photos ({photos.length})</h3>
                  <div className="grid grid-cols-2 gap-4">
                    {photos.map((photo) => (
                      <div key={photo.id} className="relative">
                        <img
                          src={photo.preview}
                          alt="Audit"
                          className="w-full h-32 object-cover rounded-lg border"
                        />
                        <button
                          type="button"
                          onClick={() => removePhoto(photo.id)}
                          className="absolute top-2 right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs hover:bg-red-600"
                        >
                          ×
                        </button>
                        <div className="text-xs text-gray-500 mt-1">
                          {new Date(photo.timestamp).toLocaleTimeString()}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Notes */}
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-lg font-semibold mb-4">Audit Notes</h2>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Add detailed notes about the asset condition, any observations, or recommendations..."
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              rows={6}
            />
          </div>

          {/* Action Required */}
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-lg font-semibold mb-4">Action Required</h2>
            <textarea
              value={actionRequired}
              onChange={(e) => setActionRequired(e.target.value)}
              placeholder="Describe any actions that need to be taken (repairs, replacement, maintenance, etc.)"
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              rows={3}
            />
          </div>

          {/* Submit Button */}
          <div className="bg-white p-6 rounded-lg shadow">
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed font-medium"
            >
              {isSubmitting ? 'Saving Audit...' : 'Complete Audit'}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default AssetAudit;