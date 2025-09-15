import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { 
  ArrowLeft,
  RotateCcw,
  User,
  Package,
  Calendar,
  DollarSign,
  FileText,
  CheckCircle,
  XCircle,
  Clock,
  AlertTriangle,
  Download,
  Edit,
  MessageSquare,
  MapPin,
  Phone,
  Mail,
  Building,
  CreditCard,
  Truck,
  Eye
} from 'lucide-react';
import { getReturnById, updateReturnStatus } from '@/mock/returns';
import { Return } from '@/types';
import { cn } from '@/lib/utils';
import { useNotificationStore } from '@/store';

const ReturnDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { addNotification } = useNotificationStore();
  const [showApprovalModal, setShowApprovalModal] = useState(false);
  const [approvalAction, setApprovalAction] = useState<'approve' | 'reject'>('approve');
  const [approvalNotes, setApprovalNotes] = useState('');

  const { data: returnItem, isLoading } = useQuery({
    queryKey: ['return', id],
    queryFn: () => getReturnById(id!),
    enabled: !!id,
  });

  const updateStatusMutation = useMutation({
    mutationFn: ({ status, creditNoteNumber }: { status: string; creditNoteNumber?: string }) =>
      updateReturnStatus(id!, status, creditNoteNumber),
    onSuccess: (updatedReturn) => {
      queryClient.invalidateQueries({ queryKey: ['return', id] });
      queryClient.invalidateQueries({ queryKey: ['returns'] });
      queryClient.invalidateQueries({ queryKey: ['return-summary'] });
      
      addNotification({
        title: 'Return Updated',
        message: `Return ${updatedReturn.returnNumber} has been ${updatedReturn.status}`,
        type: 'success',
      });
      
      setShowApprovalModal(false);
      setApprovalNotes('');
    },
    onError: () => {
      addNotification({
        title: 'Update Failed',
        message: 'Failed to update return status. Please try again.',
        type: 'error',
      });
    },
  });

  const handleApproval = () => {
    const creditNoteNumber = approvalAction === 'approve' ? `CN${Date.now().toString().slice(-6)}` : undefined;
    updateStatusMutation.mutate({
      status: approvalAction === 'approve' ? 'approved' : 'rejected',
      creditNoteNumber,
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved': return 'bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-300 border-green-200 dark:border-green-800';
      case 'pending': return 'bg-yellow-100 dark:bg-yellow-900/20 text-yellow-800 dark:text-yellow-300 border-yellow-200 dark:border-yellow-800';
      case 'rejected': return 'bg-red-100 dark:bg-red-900/20 text-red-800 dark:text-red-300 border-red-200 dark:border-red-800';
      case 'processed': return 'bg-blue-100 dark:bg-blue-900/20 text-blue-800 dark:text-blue-300 border-blue-200 dark:border-blue-800';
      default: return 'bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-300 border-gray-200 dark:border-gray-700';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved': return <CheckCircle className="h-5 w-5" />;
      case 'pending': return <Clock className="h-5 w-5" />;
      case 'rejected': return <XCircle className="h-5 w-5" />;
      case 'processed': return <Package className="h-5 w-5" />;
      default: return <AlertTriangle className="h-5 w-5" />;
    }
  };

  const getReasonColor = (reason: string) => {
    switch (reason) {
      case 'damaged': return 'bg-red-100 dark:bg-red-900/20 text-red-800 dark:text-red-300';
      case 'expired': return 'bg-orange-100 dark:bg-orange-900/20 text-orange-800 dark:text-orange-300';
      case 'wrong_product': return 'bg-purple-100 dark:bg-purple-900/20 text-purple-800 dark:text-purple-300';
      case 'quality_issue': return 'bg-pink-100 dark:bg-pink-900/20 text-pink-800 dark:text-pink-300';
      case 'excess_stock': return 'bg-blue-100 dark:bg-blue-900/20 text-blue-800 dark:text-blue-300';
      default: return 'bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-300';
    }
  };

  const formatReason = (reason: string) => {
    return reason.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase());
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <div className="h-8 w-8 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
          <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-48 animate-pulse"></div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-64 bg-gray-200 dark:bg-gray-700 rounded-lg animate-pulse"></div>
            ))}
          </div>
          <div className="h-96 bg-gray-200 dark:bg-gray-700 rounded-lg animate-pulse"></div>
        </div>
      </div>
    );
  }

  if (!returnItem) {
    return (
      <div className="text-center py-12">
        <RotateCcw className="h-12 w-12 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">Return not found</h3>
        <p className="text-gray-500 dark:text-gray-400 mb-6">
          The return you're looking for doesn't exist or has been removed.
        </p>
        <Link
          to="/returns"
          className="inline-flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Returns
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link
            to="/returns"
            className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
              <RotateCcw className="h-6 w-6 text-red-600" />
              Return {returnItem.returnNumber}
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-1">
              Created on {new Date(returnItem.returnDate).toLocaleDateString()}
            </p>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          {returnItem.status === 'pending' && (
            <>
              <button
                onClick={() => {
                  setApprovalAction('reject');
                  setShowApprovalModal(true);
                }}
                className="inline-flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
              >
                <XCircle className="h-4 w-4" />
                Reject
              </button>
              <button
                onClick={() => {
                  setApprovalAction('approve');
                  setShowApprovalModal(true);
                }}
                className="inline-flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
              >
                <CheckCircle className="h-4 w-4" />
                Approve
              </button>
            </>
          )}
          {returnItem.creditNoteNumber && (
            <button className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              <FileText className="h-4 w-4" />
              View Credit Note
            </button>
          )}
          <button className="inline-flex items-center gap-2 px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
            <Download className="h-4 w-4" />
            Export
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Return Status */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow border border-gray-200 dark:border-gray-700">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Return Status</h2>
                <span className={cn(
                  'inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium border',
                  getStatusColor(returnItem.status)
                )}>
                  {getStatusIcon(returnItem.status)}
                  {returnItem.status.charAt(0).toUpperCase() + returnItem.status.slice(1)}
                </span>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <Calendar className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-600 dark:text-gray-400">Return Date</p>
                  <p className="font-semibold text-gray-900 dark:text-white">
                    {new Date(returnItem.returnDate).toLocaleDateString()}
                  </p>
                </div>
                
                <div className="text-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <DollarSign className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-600 dark:text-gray-400">Return Value</p>
                  <p className="font-semibold text-gray-900 dark:text-white">
                    ETB {returnItem.totalAmount.toLocaleString()}
                  </p>
                </div>
                
                <div className="text-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <Package className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-600 dark:text-gray-400">Items Count</p>
                  <p className="font-semibold text-gray-900 dark:text-white">
                    {returnItem.items.length} item{returnItem.items.length !== 1 ? 's' : ''}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Customer Information */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow border border-gray-200 dark:border-gray-700">
            <div className="p-6">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Customer Information</h2>
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/20 rounded-full flex items-center justify-center">
                  <User className="h-6 w-6 text-blue-600" />
                </div>
                
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    {returnItem.customer.name}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                    {returnItem.customer.code} • {returnItem.customer.type.charAt(0).toUpperCase() + returnItem.customer.type.slice(1)}
                  </p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm">
                        <User className="h-4 w-4 text-gray-400" />
                        <span className="text-gray-600 dark:text-gray-400">Contact:</span>
                        <span className="text-gray-900 dark:text-white">{returnItem.customer.contact.contactPerson}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Phone className="h-4 w-4 text-gray-400" />
                        <span className="text-gray-600 dark:text-gray-400">Phone:</span>
                        <span className="text-gray-900 dark:text-white">{returnItem.customer.contact.phone}</span>
                      </div>
                      {returnItem.customer.contact.email && (
                        <div className="flex items-center gap-2 text-sm">
                          <Mail className="h-4 w-4 text-gray-400" />
                          <span className="text-gray-600 dark:text-gray-400">Email:</span>
                          <span className="text-gray-900 dark:text-white">{returnItem.customer.contact.email}</span>
                        </div>
                      )}
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex items-start gap-2 text-sm">
                        <MapPin className="h-4 w-4 text-gray-400 mt-0.5" />
                        <div>
                          <span className="text-gray-600 dark:text-gray-400">Address:</span>
                          <div className="text-gray-900 dark:text-white">
                            {returnItem.customer.address.street}<br />
                            {returnItem.customer.address.city}, {returnItem.customer.address.region}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Return Items */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow border border-gray-200 dark:border-gray-700">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Return Items</h2>
                <span className={cn(
                  'inline-flex items-center px-2 py-1 rounded-full text-xs font-medium',
                  getReasonColor(returnItem.reason)
                )}>
                  {formatReason(returnItem.reason)}
                </span>
              </div>
              
              <div className="space-y-4">
                {returnItem.items.map((item) => (
                  <div key={item.id} className="p-4 border border-gray-200 dark:border-gray-600 rounded-lg">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 dark:text-white">{item.product.name}</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{item.product.code}</p>
                        
                        <div className="mt-2 grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                          <div>
                            <span className="text-gray-600 dark:text-gray-400">Quantity:</span>
                            <span className="ml-1 font-medium text-gray-900 dark:text-white">{item.quantity}</span>
                          </div>
                          <div>
                            <span className="text-gray-600 dark:text-gray-400">Unit Price:</span>
                            <span className="ml-1 font-medium text-gray-900 dark:text-white">ETB {item.unitPrice.toFixed(2)}</span>
                          </div>
                          <div>
                            <span className="text-gray-600 dark:text-gray-400">Condition:</span>
                            <span className={cn(
                              'ml-1 px-2 py-0.5 rounded text-xs font-medium',
                              item.condition === 'sellable' 
                                ? 'bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-300'
                                : item.condition === 'expired'
                                ? 'bg-orange-100 dark:bg-orange-900/20 text-orange-800 dark:text-orange-300'
                                : 'bg-red-100 dark:bg-red-900/20 text-red-800 dark:text-red-300'
                            )}>
                              {item.condition}
                            </span>
                          </div>
                          {item.batchNumber && (
                            <div>
                              <span className="text-gray-600 dark:text-gray-400">Batch:</span>
                              <span className="ml-1 font-medium text-gray-900 dark:text-white">{item.batchNumber}</span>
                            </div>
                          )}
                        </div>
                      </div>
                      
                      <div className="text-right">
                        <p className="text-lg font-semibold text-gray-900 dark:text-white">
                          ETB {(item.quantity * item.unitPrice).toFixed(2)}
                        </p>
                        <span className={cn(
                          'inline-flex items-center px-2 py-1 rounded-full text-xs font-medium',
                          getReasonColor(item.reason)
                        )}>
                          {formatReason(item.reason)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Notes */}
          {returnItem.notes && (
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow border border-gray-200 dark:border-gray-700">
              <div className="p-6">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                  <MessageSquare className="h-5 w-5" />
                  Notes
                </h2>
                <p className="text-gray-700 dark:text-gray-300 whitespace-pre-wrap">{returnItem.notes}</p>
              </div>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Quick Actions */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow border border-gray-200 dark:border-gray-700">
            <div className="p-6">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Quick Actions</h2>
              
              <div className="space-y-3">
                {returnItem.orderId && (
                  <Link
                    to={`/orders/${returnItem.orderId}`}
                    className="flex items-center gap-3 p-3 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg transition-colors"
                  >
                    <Eye className="h-4 w-4" />
                    View Original Order
                  </Link>
                )}
                
                <Link
                  to={`/customers/${returnItem.customerId}`}
                  className="flex items-center gap-3 p-3 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg transition-colors"
                >
                  <User className="h-4 w-4" />
                  View Customer Profile
                </Link>
                
                {returnItem.creditNoteNumber && (
                  <button className="flex items-center gap-3 p-3 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg transition-colors w-full text-left">
                    <FileText className="h-4 w-4" />
                    Download Credit Note
                  </button>
                )}
                
                <button className="flex items-center gap-3 p-3 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg transition-colors w-full text-left">
                  <Download className="h-4 w-4" />
                  Export Return Details
                </button>
              </div>
            </div>
          </div>

          {/* Return Summary */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow border border-gray-200 dark:border-gray-700">
            <div className="p-6">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Return Summary</h2>
              
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Return Number:</span>
                  <span className="font-medium text-gray-900 dark:text-white">{returnItem.returnNumber}</span>
                </div>
                
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Items Count:</span>
                  <span className="font-medium text-gray-900 dark:text-white">{returnItem.items.length}</span>
                </div>
                
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Total Quantity:</span>
                  <span className="font-medium text-gray-900 dark:text-white">
                    {returnItem.items.reduce((sum, item) => sum + item.quantity, 0)}
                  </span>
                </div>
                
                <div className="border-t border-gray-200 dark:border-gray-600 pt-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Total Value:</span>
                    <span className="text-lg font-semibold text-red-600">
                      ETB {returnItem.totalAmount.toLocaleString()}
                    </span>
                  </div>
                </div>
                
                {returnItem.creditNoteNumber && (
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Credit Note:</span>
                    <span className="font-medium text-green-600">{returnItem.creditNoteNumber}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Approval Modal */}
      {showApprovalModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-md w-full mx-4">
            <div className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                {approvalAction === 'approve' ? 'Approve Return' : 'Reject Return'}
              </h3>
              
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Are you sure you want to {approvalAction} return {returnItem.returnNumber}?
                {approvalAction === 'approve' && ' A credit note will be automatically generated.'}
              </p>
              
              <textarea
                value={approvalNotes}
                onChange={(e) => setApprovalNotes(e.target.value)}
                placeholder="Add notes (optional)..."
                className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white mb-4"
                rows={3}
              />
              
              <div className="flex gap-3">
                <button
                  onClick={() => setShowApprovalModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleApproval}
                  disabled={updateStatusMutation.isPending}
                  className={cn(
                    'flex-1 px-4 py-2 text-white rounded-lg transition-colors',
                    approvalAction === 'approve'
                      ? 'bg-green-600 hover:bg-green-700'
                      : 'bg-red-600 hover:bg-red-700',
                    updateStatusMutation.isPending && 'opacity-50 cursor-not-allowed'
                  )}
                >
                  {updateStatusMutation.isPending ? 'Processing...' : 
                   approvalAction === 'approve' ? 'Approve' : 'Reject'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ReturnDetail;