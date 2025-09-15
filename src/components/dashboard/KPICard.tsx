import React from 'react';
import { TrendingUp, TrendingDown, Target, Info } from 'lucide-react';
import { KPIMetric } from '@/types/dashboard';
import { cn } from '@/lib/utils';

interface KPICardProps {
  metric: KPIMetric & {
    formattedValue: string;
    changeFormatted: string;
    isPositiveChange: boolean;
    progressPercentage?: number;
  };
  className?: string;
  showTrend?: boolean;
  showProgress?: boolean;
}

export const KPICard: React.FC<KPICardProps> = ({
  metric,
  className,
  showTrend = true,
  showProgress = true
}) => {
  const {
    title,
    formattedValue,
    changeFormatted,
    isPositiveChange,
    changeType,
    color,
    trend,
    progressPercentage,
    target,
    unit
  } = metric;

  const colorClasses = {
    green: 'border-green-200 bg-green-50 text-green-900',
    blue: 'border-blue-200 bg-blue-50 text-blue-900',
    purple: 'border-purple-200 bg-purple-50 text-purple-900',
    orange: 'border-orange-200 bg-orange-50 text-orange-900',
    indigo: 'border-indigo-200 bg-indigo-50 text-indigo-900',
    red: 'border-red-200 bg-red-50 text-red-900'
  };

  const iconColorClasses = {
    green: 'text-green-600',
    blue: 'text-blue-600',
    purple: 'text-purple-600',
    orange: 'text-orange-600',
    indigo: 'text-indigo-600',
    red: 'text-red-600'
  };

  const progressColorClasses = {
    green: 'bg-green-500',
    blue: 'bg-blue-500',
    purple: 'bg-purple-500',
    orange: 'bg-orange-500',
    indigo: 'bg-indigo-500',
    red: 'bg-red-500'
  };

  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-xl border-2 p-4 transition-all duration-300 hover:shadow-lg hover:scale-[1.02]',
        colorClasses[color],
        className
      )}
      role="article"
      aria-labelledby={`kpi-title-${metric.id}`}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <h3
            id={`kpi-title-${metric.id}`}
            className="text-xs font-medium text-gray-600 mb-1"
          >
            {title}
          </h3>
          <div className="flex items-baseline gap-1">
            <span className="text-2xl font-bold tracking-tight">
              {formattedValue}
            </span>
            {unit && (
              <span className="text-xs text-gray-500 font-medium">
                {unit}
              </span>
            )}
          </div>
        </div>
        
        {/* Change Indicator */}
        <div
          className={cn(
            'flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold',
            isPositiveChange
              ? 'bg-green-100 text-green-800'
              : 'bg-red-100 text-red-800'
          )}
          aria-label={`${changeType === 'increase' ? 'Increased' : 'Decreased'} by ${changeFormatted}`}
        >
          {isPositiveChange ? (
            <TrendingUp className="w-3 h-3" />
          ) : (
            <TrendingDown className="w-3 h-3" />
          )}
          <span>{changeFormatted}</span>
        </div>
      </div>

      {/* Progress Bar */}
      {showProgress && progressPercentage !== undefined && (
        <div className="mb-3">
          <div className="flex items-center justify-between text-xs text-gray-600 mb-1">
            <span>Progress</span>
            <span>{Math.round(progressPercentage)}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-1.5">
            <div
              className={cn(
                'h-1.5 rounded-full transition-all duration-500',
                progressColorClasses[color]
              )}
              style={{ width: `${Math.min(progressPercentage, 100)}%` }}
              role="progressbar"
              aria-valuenow={progressPercentage}
              aria-valuemin={0}
              aria-valuemax={100}
            />
          </div>
        </div>
      )}

      {/* Mini Trend Chart */}
      {showTrend && trend && trend.length > 0 && (
        <div className="mt-3">
          <div className="flex items-center gap-1 mb-1">
            <Info className="w-2 h-2 text-gray-400" />
            <span className="text-xs text-gray-500">7-day trend</span>
          </div>
          <div className="flex items-end gap-1 h-6">
            {trend.map((value, index) => {
              const maxValue = Math.max(...trend);
              const height = (value / maxValue) * 100;
              return (
                <div
                  key={index}
                  className={cn(
                    'flex-1 rounded-sm transition-all duration-300 hover:opacity-80',
                    progressColorClasses[color]
                  )}
                  style={{ height: `${height}%` }}
                  title={`Day ${index + 1}: ${value}`}
                />
              );
            })}
          </div>
        </div>
      )}

      {/* Decorative Element */}
      <div
        className={cn(
          'absolute -top-2 -right-2 w-16 h-16 rounded-full opacity-10',
          progressColorClasses[color]
        )}
      />
    </div>
  );
};

export default KPICard;