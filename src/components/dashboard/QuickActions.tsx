import React from 'react';
import { 
  ShoppingCart, 
  CreditCard, 
  Package, 
  MapPin, 
  BarChart3, 
  Route,
  ArrowRight,
  Plus
} from 'lucide-react';
import { QuickAction } from '@/types/dashboard';
import { cn } from '@/lib/utils';

interface QuickActionsProps {
  actions: QuickAction[];
  className?: string;
  onActionClick?: (action: QuickAction) => void;
  layout?: 'grid' | 'list';
  showBadges?: boolean;
}

const actionIcons = {
  ShoppingCart,
  CreditCard,
  Package,
  MapPin,
  BarChart3,
  Route,
  Plus
};

const colorClasses = {
  blue: {
    bg: 'bg-blue-50 hover:bg-blue-100',
    border: 'border-blue-200 hover:border-blue-300',
    icon: 'text-blue-600',
    text: 'text-blue-900',
    badge: 'bg-blue-500 text-white'
  },
  green: {
    bg: 'bg-green-50 hover:bg-green-100',
    border: 'border-green-200 hover:border-green-300',
    icon: 'text-green-600',
    text: 'text-green-900',
    badge: 'bg-green-500 text-white'
  },
  orange: {
    bg: 'bg-orange-50 hover:bg-orange-100',
    border: 'border-orange-200 hover:border-orange-300',
    icon: 'text-orange-600',
    text: 'text-orange-900',
    badge: 'bg-orange-500 text-white'
  },
  purple: {
    bg: 'bg-purple-50 hover:bg-purple-100',
    border: 'border-purple-200 hover:border-purple-300',
    icon: 'text-purple-600',
    text: 'text-purple-900',
    badge: 'bg-purple-500 text-white'
  },
  indigo: {
    bg: 'bg-indigo-50 hover:bg-indigo-100',
    border: 'border-indigo-200 hover:border-indigo-300',
    icon: 'text-indigo-600',
    text: 'text-indigo-900',
    badge: 'bg-indigo-500 text-white'
  },
  red: {
    bg: 'bg-red-50 hover:bg-red-100',
    border: 'border-red-200 hover:border-red-300',
    icon: 'text-red-600',
    text: 'text-red-900',
    badge: 'bg-red-500 text-white'
  }
};

export const QuickActions: React.FC<QuickActionsProps> = ({
  actions,
  className,
  onActionClick,
  layout = 'grid',
  showBadges = true
}) => {
  const handleActionClick = (action: QuickAction) => {
    if (onActionClick) {
      onActionClick(action);
    } else if (action.href) {
      // In a real app, you'd use React Router's navigate
      console.log(`Navigate to: ${action.href}`);
    }
  };

  const renderAction = (action: QuickAction) => {
    const IconComponent = actionIcons[action.icon as keyof typeof actionIcons] || Plus;
    const colors = colorClasses[action.color as keyof typeof colorClasses];

    return (
      <button
        key={action.id}
        onClick={() => handleActionClick(action)}
        className={cn(
          'relative group p-4 rounded-xl border-2 transition-all duration-300',
          'hover:shadow-lg hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2',
          colors.bg,
          colors.border,
          layout === 'list' ? 'flex items-center gap-4 text-left' : 'text-center'
        )}
        aria-label={`${action.title}: ${action.description}`}
      >
        {/* Badge */}
        {showBadges && action.badge && (
          <div
            className={cn(
              'absolute top-2 right-2 px-2 py-1 rounded-full text-xs font-semibold z-10',
              colors.badge
            )}
          >
            {action.badge}
          </div>
        )}

        {/* Icon */}
        <div
          className={cn(
            'flex items-center justify-center rounded-lg transition-transform duration-300 group-hover:scale-110',
            layout === 'grid' 
              ? 'w-12 h-12 mx-auto mb-3' 
              : 'w-10 h-10 flex-shrink-0'
          )}
        >
          <IconComponent className={cn('w-6 h-6', colors.icon)} />
        </div>

        {/* Content */}
        <div className={cn(layout === 'list' ? 'flex-1' : '')}>
          <h3
            className={cn(
              'font-semibold mb-1',
              colors.text,
              layout === 'grid' ? 'text-sm' : 'text-base'
            )}
          >
            {action.title}
          </h3>
          <p
            className={cn(
              'text-gray-600 leading-relaxed',
              layout === 'grid' ? 'text-xs' : 'text-sm'
            )}
          >
            {action.description}
          </p>
        </div>

        {/* Arrow for list layout */}
        {layout === 'list' && (
          <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-gray-600 transition-colors" />
        )}

        {/* Hover effect */}
        <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-transparent to-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </button>
    );
  };

  return (
    <div className={cn('bg-white rounded-xl border border-gray-200', className)}>
      <div className="p-6 border-b border-gray-100">
        <h3 className="text-lg font-semibold text-gray-900">Quick Actions</h3>
        <p className="text-sm text-gray-600 mt-1">
          Common tasks and shortcuts for your workflow
        </p>
      </div>

      <div className="p-6">
        {layout === 'grid' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {actions.map(renderAction)}
          </div>
        ) : (
          <div className="space-y-3">
            {actions.map(renderAction)}
          </div>
        )}
      </div>

      {/* Footer with additional actions */}
      <div className="px-6 py-4 border-t border-gray-100 bg-gray-50 rounded-b-xl">
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600">
            Need help? Check our{' '}
            <button className="text-blue-600 hover:text-blue-700 font-medium">
              user guide
            </button>
          </span>
          <button
            className="text-sm text-gray-600 hover:text-gray-800 font-medium flex items-center gap-1 transition-colors"
            aria-label="Customize quick actions"
          >
            Customize
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default QuickActions;