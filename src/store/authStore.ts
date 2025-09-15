import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { User, AuthState, UserRole } from '@/types';

interface AuthStore extends AuthState {
  login: (username: string, password: string) => Promise<boolean>;
  logout: () => void;
  switchRole: (role: UserRole) => void;
  updateUser: (user: Partial<User>) => void;
  hasPermission: (permission: string) => boolean;
}

// Mock users for demo with updated permission structure
const mockUsers: User[] = [
  {
    id: '1',
    username: 'admin',
    email: 'admin@hollanddairy.com',
    name: 'System Administrator',
    role: 'admin',
    avatar: '/avatars/admin.jpg',
    permissions: [
      { module: 'dashboard', actions: ['read'] },
      { module: 'customers', actions: ['read', 'write', 'delete'] },
      { module: 'orders', actions: ['read', 'write', 'delete'] },
      { module: 'products', actions: ['read', 'write', 'delete'] },
      { module: 'payments', actions: ['read', 'write', 'delete'] },
      { module: 'promotions', actions: ['read', 'write', 'delete'] },
      { module: 'returns', actions: ['read', 'write', 'delete'] },
      { module: 'routes', actions: ['read', 'write', 'delete'] },
      { module: 'assets', actions: ['read', 'write', 'delete'] },
      { module: 'competitors', actions: ['read', 'write', 'delete'] },
      { module: 'reports', actions: ['read', 'export'] },
      { module: 'users', actions: ['read', 'write', 'delete'] },
      { module: 'settings', actions: ['read', 'write'] },
    ],
  },
  {
    id: '2',
    username: 'supervisor',
    email: 'supervisor@hollanddairy.com',
    name: 'Sales Supervisor',
    role: 'supervisor',
    avatar: '/avatars/supervisor.jpg',
    permissions: [
      { module: 'dashboard', actions: ['read'] },
      { module: 'customers', actions: ['read', 'write'] },
      { module: 'orders', actions: ['read', 'write'] },
      { module: 'products', actions: ['read', 'write'] },
      { module: 'payments', actions: ['read', 'write'] },
      { module: 'promotions', actions: ['read', 'write'] },
      { module: 'returns', actions: ['read', 'write'] },
      { module: 'routes', actions: ['read', 'write'] },
      { module: 'assets', actions: ['read', 'write'] },
      { module: 'competitors', actions: ['read', 'write'] },
      { module: 'reports', actions: ['read', 'export'] },
    ],
  },
  {
    id: '3',
    username: 'salesrep',
    email: 'salesrep@hollanddairy.com',
    name: 'Sales Representative',
    role: 'sales_rep',
    avatar: '/avatars/salesrep.jpg',
    permissions: [
      { module: 'dashboard', actions: ['read'] },
      { module: 'customers', actions: ['read', 'write'] },
      { module: 'orders', actions: ['read', 'write'] },
      { module: 'products', actions: ['read'] },
      { module: 'payments', actions: ['read', 'write'] },
      { module: 'returns', actions: ['read', 'write'] },
      { module: 'routes', actions: ['read'] },
      { module: 'assets', actions: ['read', 'write'] },
      { module: 'competitors', actions: ['read', 'write'] },
    ],
  },
];

export const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      token: null,

      login: async (username: string, password: string): Promise<boolean> => {
        // Mock authentication - in real app, this would call an API
        const user = mockUsers.find(u => u.username === username);
        
        if (user && password === 'password') {
          const token = `mock-token-${user.id}-${Date.now()}`;
          
          set({
            user,
            isAuthenticated: true,
            token,
          });
          
          return true;
        }
        
        return false;
      },

      logout: () => {
        set({
          user: null,
          isAuthenticated: false,
          token: null,
        });
      },

      switchRole: (role: UserRole) => {
        const { user } = get();
        if (user) {
          const newUser = mockUsers.find(u => u.role === role);
          if (newUser) {
            set({ user: newUser });
          }
        }
      },

      updateUser: (userData: Partial<User>) => {
        const { user } = get();
        if (user) {
          set({
            user: { ...user, ...userData },
          });
        }
      },

      hasPermission: (permission: string): boolean => {
        const { user } = get();
        if (!user) return false;

        // Parse permission string (e.g., "customers:read" -> module: "customers", action: "read")
        const [module, action] = permission.split(':');
        
        // Find the module permission
        const modulePermission = user.permissions.find(p => p.module === module);
        if (!modulePermission) return false;

        // Check if the action is allowed
        return modulePermission.actions.includes(action);
      },
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
        token: state.token,
      }),
    }
  )
);