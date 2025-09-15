import React, { useState, useMemo, useCallback, useRef, useEffect } from 'react';
import { FixedSizeList as List } from 'react-window';
import { 
  ChevronUp, 
  ChevronDown, 
  Search, 
  Filter, 
  Download, 
  MoreHorizontal,
  Check,
  X,
  Eye,
  EyeOff,
  ArrowUpDown,
  Trash2,
  Edit
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from './button';
import { Input } from './input';
import Select from './select';
import { Checkbox } from './checkbox';

export interface AdvancedColumn<T> {
  key: keyof T | string;
  title: string;
  sortable?: boolean;
  filterable?: boolean;
  searchable?: boolean;
  width?: number;
  minWidth?: number;
  maxWidth?: number;
  render?: (value: any, row: T, index: number) => React.ReactNode;
  filterType?: 'text' | 'select' | 'date' | 'number' | 'boolean';
  filterOptions?: { value: string; label: string }[];
  sticky?: 'left' | 'right';
  hidden?: boolean;
  resizable?: boolean;
}

export interface BulkAction<T> {
  id: string;
  label: string;
  icon?: React.ReactNode;
  action: (selectedRows: T[]) => void;
  variant?: 'default' | 'destructive';
  disabled?: (selectedRows: T[]) => boolean;
}

interface AdvancedDataTableProps<T extends Record<string, any>> {
  data: T[];
  columns: AdvancedColumn<T>[];
  loading?: boolean;
  error?: string;
  searchable?: boolean;
  searchPlaceholder?: string;
  filterable?: boolean;
  sortable?: boolean;
  selectable?: boolean;
  bulkActions?: BulkAction<T>[];
  onRowClick?: (row: T, index: number) => void;
  onRowDoubleClick?: (row: T, index: number) => void;
  pageSize?: number;
  virtualScrolling?: boolean;
  rowHeight?: number;
  stickyHeader?: boolean;
  exportable?: boolean;
  exportFormats?: ('csv' | 'json' | 'xlsx')[];
  onExport?: (format: string, data: T[]) => void;
  className?: string;
  emptyMessage?: string;
  loadingMessage?: string;
  getRowId?: (row: T) => string;
  getRowClassName?: (row: T, index: number) => string;
  density?: 'compact' | 'normal' | 'comfortable';
}

interface SortConfig {
  key: string;
  direction: 'asc' | 'desc';
}

interface FilterConfig {
  [key: string]: any;
}

export function AdvancedDataTable<T extends Record<string, any>>({
  data,
  columns,
  loading = false,
  error,
  searchable = true,
  searchPlaceholder = "Search...",
  filterable = true,
  sortable = true,
  selectable = false,
  bulkActions = [],
  onRowClick,
  onRowDoubleClick,
  pageSize = 50,
  virtualScrolling = false,
  rowHeight = 48,
  stickyHeader = true,
  exportable = false,
  exportFormats = ['csv', 'json'],
  onExport,
  className,
  emptyMessage = "No data available",
  loadingMessage = "Loading...",
  getRowId = (row) => row.id || String(Math.random()),
  getRowClassName,
  density = 'normal'
}: AdvancedDataTableProps<T>) {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortConfig, setSortConfig] = useState<SortConfig[]>([]);
  const [filters, setFilters] = useState<FilterConfig>({});
  const [selectedRows, setSelectedRows] = useState<Set<string>>(new Set());
  const [visibleColumns, setVisibleColumns] = useState<Set<string>>(
    new Set(columns.filter(col => !col.hidden).map(col => String(col.key)))
  );
  const [showFilters, setShowFilters] = useState(false);
  const [showColumnSettings, setShowColumnSettings] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  const tableRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<List>(null);

  // Debounced search
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState(searchTerm);
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearchTerm(searchTerm), 300);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  // Filter and search data
  const filteredData = useMemo(() => {
    let result = [...data];

    // Apply search
    if (debouncedSearchTerm && searchable) {
      const searchableColumns = columns.filter(col => col.searchable !== false);
      result = result.filter(row =>
        searchableColumns.some(col => {
          const value = row[col.key as keyof T];
          return String(value).toLowerCase().includes(debouncedSearchTerm.toLowerCase());
        })
      );
    }

    // Apply filters
    Object.entries(filters).forEach(([columnKey, filterValue]) => {
      if (filterValue !== undefined && filterValue !== '' && filterValue !== null) {
        const column = columns.find(col => String(col.key) === columnKey);
        if (column) {
          result = result.filter(row => {
            const value = row[column.key as keyof T];
            
            switch (column.filterType) {
              case 'select':
                return value === filterValue;
              case 'boolean':
                return Boolean(value) === Boolean(filterValue);
              case 'number':
                return Number(value) === Number(filterValue);
              case 'date':
                return new Date(value).toDateString() === new Date(filterValue).toDateString();
              default:
                return String(value).toLowerCase().includes(String(filterValue).toLowerCase());
            }
          });
        }
      }
    });

    return result;
  }, [data, debouncedSearchTerm, filters, columns, searchable]);

  // Sort data
  const sortedData = useMemo(() => {
    if (sortConfig.length === 0) return filteredData;

    return [...filteredData].sort((a, b) => {
      for (const { key, direction } of sortConfig) {
        const aValue = a[key];
        const bValue = b[key];

        if (aValue === bValue) continue;

        let comparison = 0;
        if (aValue == null) comparison = -1;
        else if (bValue == null) comparison = 1;
        else if (typeof aValue === 'number' && typeof bValue === 'number') {
          comparison = aValue - bValue;
        } else {
          comparison = String(aValue).localeCompare(String(bValue));
        }

        return direction === 'asc' ? comparison : -comparison;
      }
      return 0;
    });
  }, [filteredData, sortConfig]);

  // Paginate data
  const paginatedData = useMemo(() => {
    if (virtualScrolling) return sortedData;
    const startIndex = (currentPage - 1) * pageSize;
    return sortedData.slice(startIndex, startIndex + pageSize);
  }, [sortedData, currentPage, pageSize, virtualScrolling]);

  const totalPages = Math.ceil(sortedData.length / pageSize);

  // Visible columns
  const displayColumns = useMemo(() => 
    columns.filter(col => visibleColumns.has(String(col.key))),
    [columns, visibleColumns]
  );

  // Handle sorting
  const handleSort = useCallback((columnKey: string) => {
    if (!sortable) return;

    setSortConfig(prev => {
      const existingIndex = prev.findIndex(sort => sort.key === columnKey);
      
      if (existingIndex >= 0) {
        const existing = prev[existingIndex];
        if (existing.direction === 'asc') {
          // Change to desc
          return prev.map((sort, index) => 
            index === existingIndex ? { ...sort, direction: 'desc' as const } : sort
          );
        } else {
          // Remove sort
          return prev.filter((_, index) => index !== existingIndex);
        }
      } else {
        // Add new sort
        return [...prev, { key: columnKey, direction: 'asc' as const }];
      }
    });
  }, [sortable]);

  // Handle selection
  const handleSelectAll = useCallback((checked: boolean) => {
    if (checked) {
      setSelectedRows(new Set(paginatedData.map(row => getRowId(row))));
    } else {
      setSelectedRows(new Set());
    }
  }, [paginatedData, getRowId]);

  const handleSelectRow = useCallback((rowId: string, checked: boolean) => {
    setSelectedRows(prev => {
      const newSet = new Set(prev);
      if (checked) {
        newSet.add(rowId);
      } else {
        newSet.delete(rowId);
      }
      return newSet;
    });
  }, []);

  // Handle bulk actions
  const handleBulkAction = useCallback((action: BulkAction<T>) => {
    const selectedRowsData = paginatedData.filter(row => 
      selectedRows.has(getRowId(row))
    );
    action.action(selectedRowsData);
    setSelectedRows(new Set());
  }, [paginatedData, selectedRows, getRowId]);

  // Handle export
  const handleExport = useCallback((format: string) => {
    if (onExport) {
      onExport(format, sortedData);
    }
  }, [onExport, sortedData]);

  // Row renderer for virtual scrolling
  const Row = useCallback(({ index, style }: { index: number; style: React.CSSProperties }) => {
    const row = sortedData[index];
    const rowId = getRowId(row);
    const isSelected = selectedRows.has(rowId);

    return (
      <div
        style={style}
        className={cn(
          'flex items-center border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors',
          isSelected && 'bg-blue-50 dark:bg-blue-900/20',
          getRowClassName?.(row, index)
        )}
        onClick={() => onRowClick?.(row, index)}
        onDoubleClick={() => onRowDoubleClick?.(row, index)}
      >
        {selectable && (
          <div className="flex items-center justify-center w-12 px-2">
            <Checkbox
              checked={isSelected}
              onChange={(checked: boolean) => handleSelectRow(rowId, checked)}
              onClick={(e: React.MouseEvent) => e.stopPropagation()}
            />
          </div>
        )}
        {displayColumns.map((column, colIndex) => (
          <div
            key={String(column.key)}
            className={cn(
              'px-4 py-2 text-sm',
              column.width && `w-${column.width}`,
              column.minWidth && `min-w-${column.minWidth}`,
              column.maxWidth && `max-w-${column.maxWidth}`,
              !column.width && 'flex-1'
            )}
          >
            {column.render 
              ? column.render(row[column.key as keyof T], row, index)
              : String(row[column.key as keyof T] || '')
            }
          </div>
        ))}
      </div>
    );
  }, [sortedData, selectedRows, displayColumns, selectable, getRowId, getRowClassName, onRowClick, onRowDoubleClick, handleSelectRow]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-500 dark:text-gray-400">{loadingMessage}</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <X className="h-8 w-8 text-red-500 mx-auto mb-4" />
          <p className="text-red-600 dark:text-red-400">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className={cn('bg-white dark:bg-gray-900 shadow rounded-lg', className)}>
      {/* Toolbar */}
      <div className="p-4 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 flex-1">
            {/* Search */}
            {searchable && (
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder={searchPlaceholder}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            )}

            {/* Bulk Actions */}
            {selectable && selectedRows.size > 0 && (
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  {selectedRows.size} selected
                </span>
                {bulkActions.map((action) => (
                  <Button
                    key={action.id}
                    variant={action.variant === 'destructive' ? 'destructive' : 'outline'}
                    size="sm"
                    onClick={() => handleBulkAction(action)}
                    disabled={action.disabled?.(paginatedData.filter(row => selectedRows.has(getRowId(row))))}
                  >
                    {action.icon}
                    {action.label}
                  </Button>
                ))}
              </div>
            )}
          </div>

          <div className="flex items-center gap-2">
            {/* Filters Toggle */}
            {filterable && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowFilters(!showFilters)}
              >
                <Filter className="h-4 w-4 mr-2" />
                Filters
              </Button>
            )}

            {/* Column Settings */}
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowColumnSettings(!showColumnSettings)}
            >
              <Eye className="h-4 w-4 mr-2" />
              Columns
            </Button>

            {/* Export */}
            {exportable && (
              <div className="relative">
                <Button variant="outline" size="sm">
                  <Download className="h-4 w-4 mr-2" />
                  Export
                </Button>
                {/* Export dropdown would go here */}
              </div>
            )}
          </div>
        </div>

        {/* Filters */}
        {showFilters && filterable && (
          <div className="mt-4 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {columns.filter(col => col.filterable).map((column) => (
                <div key={String(column.key)}>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    {column.title}
                  </label>
                  {column.filterType === 'select' ? (
                    <Select
                      options={column.filterOptions || []}
                      value={filters[String(column.key)] || ''}
                      onChange={(value) => setFilters(prev => ({ ...prev, [String(column.key)]: value }))}
                      placeholder={`Filter by ${column.title}`}
                    />
                  ) : (
                    <Input
                      type={column.filterType === 'number' ? 'number' : column.filterType === 'date' ? 'date' : 'text'}
                      value={filters[String(column.key)] || ''}
                      onChange={(e) => setFilters(prev => ({ ...prev, [String(column.key)]: e.target.value }))}
                      placeholder={`Filter by ${column.title}`}
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Table */}
      <div className="overflow-hidden">
        {/* Header */}
        <div className={cn(
          'flex items-center bg-gray-50 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700',
          stickyHeader && 'sticky top-0 z-10'
        )}>
          {selectable && (
            <div className="flex items-center justify-center w-12 px-2 py-3">
              <Checkbox
                checked={selectedRows.size === paginatedData.length && paginatedData.length > 0}
                indeterminate={selectedRows.size > 0 && selectedRows.size < paginatedData.length}
                onChange={handleSelectAll}
              />
            </div>
          )}
          {displayColumns.map((column) => {
            const sortIndex = sortConfig.findIndex(sort => sort.key === String(column.key));
            const sortDirection = sortIndex >= 0 ? sortConfig[sortIndex].direction : null;

            return (
              <div
                key={String(column.key)}
                className={cn(
                  'px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider',
                  column.sortable && 'cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700',
                  column.width && `w-${column.width}`,
                  column.minWidth && `min-w-${column.minWidth}`,
                  column.maxWidth && `max-w-${column.maxWidth}`,
                  !column.width && 'flex-1'
                )}
                onClick={() => column.sortable && handleSort(String(column.key))}
              >
                <div className="flex items-center gap-1">
                  <span>{column.title}</span>
                  {column.sortable && (
                    <div className="flex flex-col">
                      {sortDirection === 'asc' ? (
                        <ChevronUp className="h-3 w-3" />
                      ) : sortDirection === 'desc' ? (
                        <ChevronDown className="h-3 w-3" />
                      ) : (
                        <ArrowUpDown className="h-3 w-3 opacity-50" />
                      )}
                      {sortIndex >= 0 && sortConfig.length > 1 && (
                        <span className="text-xs">{sortIndex + 1}</span>
                      )}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Body */}
        {sortedData.length === 0 ? (
          <div className="flex items-center justify-center h-64">
            <p className="text-gray-500 dark:text-gray-400">{emptyMessage}</p>
          </div>
        ) : virtualScrolling ? (
          <List
            ref={listRef}
            height={Math.min(sortedData.length * rowHeight, 400)}
            itemCount={sortedData.length}
            itemSize={rowHeight}
          >
            {Row}
          </List>
        ) : (
          <div>
            {paginatedData.map((row, index) => (
              <Row
                key={getRowId(row)}
                index={(currentPage - 1) * pageSize + index}
                style={{}}
              />
            ))}
          </div>
        )}
      </div>

      {/* Pagination */}
      {!virtualScrolling && totalPages > 1 && (
        <div className="px-4 py-3 border-t border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-700 dark:text-gray-300">
              Showing {((currentPage - 1) * pageSize) + 1} to {Math.min(currentPage * pageSize, sortedData.length)} of {sortedData.length} results
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                disabled={currentPage === 1}
              >
                Previous
              </Button>
              <span className="text-sm text-gray-700 dark:text-gray-300">
                Page {currentPage} of {totalPages}
              </span>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                disabled={currentPage === totalPages}
              >
                Next
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdvancedDataTable;