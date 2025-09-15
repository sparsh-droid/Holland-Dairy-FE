import React, { useRef, useEffect, useState } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler,
  ArcElement
} from 'chart.js';
import { Line, Bar, Doughnut } from 'react-chartjs-2';
import { ChartData } from '@/types/dashboard';
import { cn } from '@/lib/utils';
import { TrendingUp, BarChart3, PieChart, Download, Maximize2 } from 'lucide-react';

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler,
  ArcElement
);

interface ChartProps {
  data: ChartData;
  type?: 'line' | 'bar' | 'doughnut';
  title?: string;
  subtitle?: string;
  className?: string;
  height?: number;
  showControls?: boolean;
  responsive?: boolean;
}

const chartTypeIcons = {
  line: TrendingUp,
  bar: BarChart3,
  doughnut: PieChart
};

export const Chart: React.FC<ChartProps> = ({
  data,
  type = 'line',
  title,
  subtitle,
  className,
  height = 300,
  showControls = true,
  responsive = true
}) => {
  const [currentType, setCurrentType] = useState(type);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const chartRef = useRef<any>(null);

  const chartOptions = {
    responsive,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top' as const,
        labels: {
          usePointStyle: true,
          padding: 20,
          font: {
            size: 12,
            family: 'Inter, system-ui, sans-serif'
          }
        }
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        titleColor: 'white',
        bodyColor: 'white',
        borderColor: 'rgba(255, 255, 255, 0.1)',
        borderWidth: 1,
        cornerRadius: 8,
        displayColors: true,
        callbacks: {
          label: function(context: any) {
            const label = context.dataset.label || '';
            const value = context.parsed.y;
            return `${label}: ${typeof value === 'number' ? value.toLocaleString() : value}`;
          }
        }
      }
    },
    scales: currentType !== 'doughnut' ? {
      x: {
        grid: {
          display: false
        },
        ticks: {
          font: {
            size: 11,
            family: 'Inter, system-ui, sans-serif'
          },
          color: '#6B7280'
        }
      },
      y: {
        beginAtZero: true,
        grid: {
          color: 'rgba(0, 0, 0, 0.05)'
        },
        ticks: {
          font: {
            size: 11,
            family: 'Inter, system-ui, sans-serif'
          },
          color: '#6B7280',
          callback: function(value: any) {
            return typeof value === 'number' ? value.toLocaleString() : value;
          }
        }
      }
    } : {},
    elements: {
      line: {
        tension: 0.4
      },
      point: {
        radius: 4,
        hoverRadius: 6
      }
    },
    interaction: {
      intersect: false,
      mode: 'index' as const
    },
    animation: {
      duration: 1000,
      easing: 'easeInOutQuart' as const
    }
  };

  const handleExport = () => {
    if (chartRef.current) {
      const canvas = chartRef.current.canvas;
      const url = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.download = `chart-${Date.now()}.png`;
      link.href = url;
      link.click();
    }
  };

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
  };

  const renderChart = () => {
    const commonProps = {
      ref: chartRef,
      data,
      options: chartOptions
    };

    switch (currentType) {
      case 'bar':
        return <Bar {...commonProps} />;
      case 'doughnut':
        return <Doughnut {...commonProps} />;
      default:
        return <Line {...commonProps} />;
    }
  };

  const CurrentIcon = chartTypeIcons[currentType];

  return (
    <div
      className={cn(
        'bg-white rounded-xl border border-gray-200 transition-all duration-300',
        isFullscreen && 'fixed inset-4 z-50 shadow-2xl',
        className
      )}
    >
      {/* Header */}
      <div className="p-6 border-b border-gray-100">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-50 rounded-lg">
              <CurrentIcon className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              {title && (
                <h3 className="text-lg font-semibold text-gray-900">
                  {title}
                </h3>
              )}
              {subtitle && (
                <p className="text-sm text-gray-600 mt-1">
                  {subtitle}
                </p>
              )}
            </div>
          </div>

          {showControls && (
            <div className="flex items-center gap-2">
              {/* Chart Type Selector */}
              <div className="flex items-center bg-gray-100 rounded-lg p-1">
                {(['line', 'bar', 'doughnut'] as const).map((chartType) => {
                  const Icon = chartTypeIcons[chartType];
                  return (
                    <button
                      key={chartType}
                      onClick={() => setCurrentType(chartType)}
                      className={cn(
                        'p-2 rounded-md transition-all duration-200',
                        currentType === chartType
                          ? 'bg-white text-blue-600 shadow-sm'
                          : 'text-gray-500 hover:text-gray-700'
                      )}
                      aria-label={`Switch to ${chartType} chart`}
                    >
                      <Icon className="w-4 h-4" />
                    </button>
                  );
                })}
              </div>

              {/* Action Buttons */}
              <button
                onClick={handleExport}
                className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                aria-label="Export chart"
              >
                <Download className="w-4 h-4" />
              </button>
              
              <button
                onClick={toggleFullscreen}
                className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
              >
                <Maximize2 className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Chart Container */}
      <div className="p-6">
        <div
          style={{ height: isFullscreen ? 'calc(100vh - 200px)' : height }}
          className="relative"
        >
          {data.datasets.length > 0 ? (
            renderChart()
          ) : (
            <div className="flex items-center justify-center h-full text-gray-500">
              <div className="text-center">
                <CurrentIcon className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                <p>No data available</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Footer with Chart Info */}
      <div className="px-6 py-4 border-t border-gray-100 bg-gray-50 rounded-b-xl">
        <div className="flex items-center justify-between text-sm text-gray-600">
          <span>
            {data.datasets.length} dataset{data.datasets.length !== 1 ? 's' : ''} • {data.labels?.length || 0} data points
          </span>
          <span>
            Last updated: {new Date().toLocaleTimeString()}
          </span>
        </div>
      </div>

      {/* Fullscreen Overlay */}
      {isFullscreen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={toggleFullscreen}
        />
      )}
    </div>
  );
};

export default Chart;