import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  ShoppingCart, 
  Package, 
  Truck, 
  RotateCcw, 
  CreditCard, 
  Tag, 
  Route, 
  Monitor, 
  TrendingUp, 
  FileText,
  ChevronLeft,
  ChevronRight,
  Settings,
  LogOut,
  Moon,
  Sun,
  Palette
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useThemeStore } from '@/store';
import { useAuthStore } from '@/store/authStore';
import { useTheme } from '@/components/providers/ThemeProvider';
import { Button } from '@/components/ui/button';

interface SidebarItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  path: string;
  badge?: number;
  permission?: string;
}

const sidebarItems: SidebarItem[] = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    icon: <LayoutDashboard className="h-5 w-5" />,
    path: '/',
  },
  {
    id: 'customers',
    label: 'Customers',
    icon: <Users className="h-5 w-5" />,
    path: '/customers',
    permission: 'customers:read',
  },
  {
    id: 'orders',
    label: 'Orders',
    icon: <ShoppingCart className="h-5 w-5" />,
    path: '/orders',
    permission: 'orders:read',
    badge: 5,
  },
  {
    id: 'inventory',
    label: 'Inventory',
    icon: <Package className="h-5 w-5" />,
    path: '/inventory',
    permission: 'products:read',
  },
  {
    id: 'van-sales',
    label: 'Van Sales',
    icon: <Truck className="h-5 w-5" />,
    path: '/van-sales',
    permission: 'orders:write',
  },
  {
    id: 'returns',
    label: 'Returns',
    icon: <RotateCcw className="h-5 w-5" />,
    path: '/returns',
    permission: 'returns:read',
  },
  {
    id: 'payments',
    label: 'Payments',
    icon: <CreditCard className="h-5 w-5" />,
    path: '/payments',
    permission: 'payments:read',
  },
  {
    id: 'promotions',
    label: 'Promotions',
    icon: <Tag className="h-5 w-5" />,
    path: '/promotions',
    permission: 'promotions:read',
  },
  {
    id: 'routes',
    label: 'Route Planning',
    icon: <Route className="h-5 w-5" />,
    path: '/routes',
    permission: 'routes:read',
  },
  {
    id: 'assets',
    label: 'Assets',
    icon: <Monitor className="h-5 w-5" />,
    path: '/assets',
    permission: 'assets:read',
  },
  {
    id: 'competitors',
    label: 'Competitors',
    icon: <TrendingUp className="h-5 w-5" />,
    path: '/competitors',
    permission: 'competitors:read',
  },
  {
    id: 'reports',
    label: 'Reports',
    icon: <FileText className="h-5 w-5" />,
    path: '/reports',
    permission: 'reports:read',
  },
];

const Sidebar: React.FC = () => {
  const location = useLocation();
  const { sidebarCollapsed, toggleSidebar, colorScheme, setColorScheme } = useThemeStore();
  const { theme, resolvedTheme, setTheme } = useTheme();
  const { user, hasPermission, logout } = useAuthStore();

  const filteredItems = sidebarItems.filter(item => 
    !item.permission || hasPermission(item.permission)
  );

  const isActive = (path: string) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(path);
  };

  const handleThemeToggle = () => {
    if (theme === 'light') {
      setTheme('dark');
    } else if (theme === 'dark') {
      setTheme('system');
    } else {
      setTheme('light');
    }
  };

  const getThemeIcon = () => {
    if (theme === 'light') return <Sun className="h-4 w-4" />;
    if (theme === 'dark') return <Moon className="h-4 w-4" />;
    return <Settings className="h-4 w-4" />;
  };

  const colorSchemes = [
    { name: 'blue', color: 'bg-blue-500' },
    { name: 'green', color: 'bg-green-500' },
    { name: 'purple', color: 'bg-purple-500' },
    { name: 'orange', color: 'bg-orange-500' },
  ];

  return (
    <div className="h-full flex flex-col bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-700">
      {/* Enhanced Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
        {!sidebarCollapsed && (
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg">
              <span className="text-white font-bold text-sm">HD</span>
            </div>
            <div>
              <h1 className="text-lg font-bold text-gray-900 dark:text-white">Holland Dairy</h1>
              <p className="text-xs text-gray-500 dark:text-gray-400 font-medium tracking-wide">ERP SYSTEM</p>
            </div>
          </div>
        )}
        {sidebarCollapsed && (
          <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center shadow-md mx-auto">
            <span className="text-white font-bold text-xs">HD</span>
          </div>
        )}
        <Button
          variant="ghost"
          size="sm"
          onClick={toggleSidebar}
          className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-xl transition-all duration-200"
        >
          {sidebarCollapsed ? (
            <ChevronRight className="h-4 w-4" />
          ) : (
            <ChevronLeft className="h-4 w-4" />
          )}
        </Button>
      </div>

      {/* Enhanced Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {filteredItems.map((item, index) => (
          <NavLink
            key={item.id}
            to={item.path}
            className={({ isActive: navIsActive }) =>
              cn(
                'group flex items-center px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200',
                navIsActive || isActive(item.path)
                  ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 border-l-4 border-blue-600'
                  : 'text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white',
                sidebarCollapsed ? 'justify-center' : 'justify-start'
              )
            }
          >
            <div className="flex items-center w-full">
              <span className={cn(
                'transition-all duration-200 flex-shrink-0',
                isActive(item.path)
                  ? 'text-blue-600 dark:text-blue-400'
                  : 'text-gray-500 dark:text-gray-400 group-hover:text-blue-500 dark:group-hover:text-blue-400'
              )}>
                {item.icon}
              </span>
              {!sidebarCollapsed && (
                <>
                  <span className="ml-4 truncate">{item.label}</span>
                  {item.badge && (
                    <span className="ml-auto inline-flex items-center justify-center px-2.5 py-1 text-xs font-bold leading-none text-white bg-red-500 rounded-full">
                      {item.badge}
                    </span>
                  )}
                </>
              )}
            </div>
          </NavLink>
        ))}
      </nav>

      {/* Enhanced Footer */}
      <div className="border-t border-gray-200 dark:border-gray-700 p-4 mt-auto space-y-4">
        {/* Enhanced Theme and Color Controls */}
        <div className={cn(
          'flex items-center p-3 rounded-xl bg-gray-50 dark:bg-gray-800/50 transition-all duration-200',
          sidebarCollapsed ? 'justify-center' : 'justify-between space-x-3'
        )}>
          {!sidebarCollapsed && (
            <div className="flex space-x-2">
              {colorSchemes.map((scheme) => (
                <button
                  key={scheme.name}
                  onClick={() => setColorScheme(scheme.name as any)}
                  className={cn(
                    'w-5 h-5 rounded-full border-2 transition-all duration-200 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2',
                    scheme.color,
                    colorScheme === scheme.name
                      ? 'border-white dark:border-gray-200 scale-110 shadow-lg'
                      : 'border-gray-300 dark:border-gray-600 hover:border-white dark:hover:border-gray-400'
                  )}
                />
              ))}
            </div>
          )}
          <Button
            variant="ghost"
            size="sm"
            onClick={handleThemeToggle}
            className="p-2.5 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            title={`Current theme: ${theme}`}
          >
            {getThemeIcon()}
          </Button>
        </div>

        {/* Enhanced User Profile */}
        {user && (
          <div className={cn(
            'flex items-center p-3 rounded-xl bg-gray-50 dark:bg-gray-800/50 transition-all duration-200 hover:bg-gray-100 dark:hover:bg-gray-800 cursor-pointer',
            sidebarCollapsed ? 'justify-center' : 'justify-start'
          )}>
            {!sidebarCollapsed && (
              <div className="flex items-center space-x-3 flex-1 min-w-0">
                <div className="relative flex-shrink-0">
                  <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                    <span className="text-white font-bold text-sm">
                      {user.name?.charAt(0)?.toUpperCase() || 'S'}
                    </span>
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white dark:border-gray-800"></div>
                </div>
                <div className="flex-1 min-w-0 overflow-hidden">
                  <p className="text-sm font-bold text-gray-900 dark:text-white truncate leading-tight">
                    {user.name || 'System Administrator'}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 truncate capitalize leading-tight mt-0.5">
                    {user.role?.replace('_', ' ') || 'Admin'}
                  </p>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={logout}
                  className="p-2 hover:bg-red-50 dark:hover:bg-red-900/20 hover:text-red-600 dark:hover:text-red-400 rounded-lg transition-all duration-200 flex-shrink-0"
                  title="Logout"
                >
                  <LogOut className="h-4 w-4" />
                </Button>
              </div>
            )}
            {sidebarCollapsed && (
              <div className="relative">
                <div className="w-9 h-9 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                  <span className="text-white font-bold text-sm">
                    {user.name?.charAt(0)?.toUpperCase() || 'S'}
                  </span>
                </div>
                <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white dark:border-gray-800"></div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Sidebar;
