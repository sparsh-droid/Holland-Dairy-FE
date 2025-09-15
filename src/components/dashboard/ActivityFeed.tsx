import React from 'react';
import { 
  ShoppingCart, 
  CreditCard, 
  Package, 
  MapPin, 
  AlertTriangle, 
  CheckCircle, 
  Info, 
  Clock,
  User,
  ExternalLink
} from 'lucide-react';
import { Activity } from '@/types/dashboard';
import { cn } from '@/lib/utils';

interface ActivityFeedProps {
  activities: Array<Activity & {
    timeAgo: string;
    formattedTime: string;
  }>;
  className?: string;
  maxItems?: number;
  showViewAll?: boolean;
}

const activityIcons = {
  order: ShoppingCart,
  payment: CreditCard,
  stock: Package,
  visit: MapPin,
  system: Info,
  alert: AlertTriangle
};

const statusColors = {
  success: 'text-green-600 bg-green-100',
  warning: 'text-orange-600 bg-orange-100',
  error: 'text-red-600 bg-red-100',
  info: 'text-blue-600 bg-blue-100'
};

const statusBorderColors = {
  success: 'border-green-200',
  warning: 'border-orange-200',
  error: 'border-red-200',
  info: 'border-blue-200'
};

export const ActivityFeed: React.FC<ActivityFeedProps> = ({
  activities,
  className,
  maxItems = 10,
  showViewAll = true
}) => {
  const displayedActivities = activities.slice(0, maxItems);

  const getActivityIcon = (type: string, status: string) => {
    const IconComponent = activityIcons[type as keyof typeof activityIcons] || Info;
    return (
      <div
        className={cn(
          'flex items-center justify-center w-8 h-8 rounded-full',
          statusColors[status as keyof typeof statusColors]
        )}
      >
        <IconComponent className="w-4 h-4" />
      </div>
    );
  };

  const formatActivityMetadata = (activity: Activity) => {
    const { metadata } = activity;
    if (!metadata) return null;

    switch (activity.type) {
      case 'order':
        return (
          <div className="flex items-center gap-2 text-xs text-gray-500 mt-1">
            <span>Order ID: {metadata.orderId}</span>
            {metadata.amount && (
              <span className="font-medium text-green-600">
                ETB {metadata.amount.toLocaleString()}
              </span>
            )}
          </div>
        );
      case 'payment':
        return (
          <div className="flex items-center gap-2 text-xs text-gray-500 mt-1">
            {metadata.customer && <span>From: {metadata.customer}</span>}
            {metadata.amount && (
              <span className="font-medium text-green-600">
                ETB {metadata.amount.toLocaleString()}
              </span>
            )}
          </div>
        );
      case 'stock':
        return (
          <div className="flex items-center gap-2 text-xs text-gray-500 mt-1">
            {metadata.product && <span>Product: {metadata.product}</span>}
            {metadata.van && <span>Location: {metadata.van}</span>}
          </div>
        );
      case 'visit':
        return (
          <div className="flex items-center gap-2 text-xs text-gray-500 mt-1">
            {metadata.customer && <span>Customer: {metadata.customer}</span>}
            {metadata.outcome && (
              <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs">
                {metadata.outcome.replace('_', ' ')}
              </span>
            )}
          </div>
        );
      case 'system':
        return (
          <div className="flex items-center gap-2 text-xs text-gray-500 mt-1">
            {metadata.syncedRecords && (
              <span>{metadata.syncedRecords} records synced</span>
            )}
          </div>
        );
      default:
        return null;
    }
  };

  if (displayedActivities.length === 0) {
    return (
      <div className={cn('bg-white rounded-xl border border-gray-200 p-6', className)}>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
        <div className="text-center py-8">
          <Clock className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <p className="text-gray-500">No recent activity to display</p>
        </div>
      </div>
    );
  }

  return (
    <div className={cn('bg-white rounded-xl border border-gray-200', className)}>
      <div className="p-6 border-b border-gray-100">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-gray-900">Recent Activity</h3>
          {showViewAll && (
            <button
              className="text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1 transition-colors"
              aria-label="View all activities"
            >
              View All
              <ExternalLink className="w-3 h-3" />
            </button>
          )}
        </div>
      </div>

      <div className="divide-y divide-gray-100">
        {displayedActivities.map((activity, index) => (
          <div
            key={activity.id}
            className={cn(
              'p-4 hover:bg-gray-50 transition-colors duration-200',
              'border-l-4',
              statusBorderColors[activity.status as keyof typeof statusBorderColors]
            )}
            role="article"
            aria-labelledby={`activity-title-${activity.id}`}
          >
            <div className="flex items-start gap-3">
              {getActivityIcon(activity.type, activity.status)}
              
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1">
                    <h4
                      id={`activity-title-${activity.id}`}
                      className="text-sm font-medium text-gray-900 leading-tight"
                    >
                      {activity.title}
                    </h4>
                    <p className="text-sm text-gray-600 mt-1 leading-relaxed">
                      {activity.description}
                    </p>
                    {formatActivityMetadata(activity)}
                  </div>
                  
                  <div className="flex flex-col items-end gap-1 text-xs text-gray-500 flex-shrink-0">
                    <time
                      dateTime={activity.timestamp.toISOString()}
                      className="font-medium"
                    >
                      {activity.timeAgo}
                    </time>
                    <span className="text-gray-400">
                      {activity.formattedTime}
                    </span>
                  </div>
                </div>
                
                {activity.user && (
                  <div className="flex items-center gap-1 mt-2 text-xs text-gray-500">
                    <User className="w-3 h-3" />
                    <span>by {activity.user}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {activities.length > maxItems && (
        <div className="p-4 border-t border-gray-100 bg-gray-50">
          <button
            className="w-full text-sm text-gray-600 hover:text-gray-800 font-medium py-2 transition-colors"
            aria-label={`View ${activities.length - maxItems} more activities`}
          >
            View {activities.length - maxItems} more activities
          </button>
        </div>
      )}
    </div>
  );
};

export default ActivityFeed;