import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { OfflineRecord, Order, Payment, Visit, AssetAudit, CompetitorEntry } from '@/types';

interface OfflineStore {
  records: OfflineRecord[];
  isOnline: boolean;
  syncInProgress: boolean;
  lastSyncTime: string | null;
  
  // Actions
  addRecord: (type: OfflineRecord['type'], data: any) => void;
  removeRecord: (id: string) => void;
  updateRecord: (id: string, updates: Partial<OfflineRecord>) => void;
  setOnlineStatus: (status: boolean) => void;
  syncRecords: () => Promise<void>;
  clearSyncedRecords: () => void;
  getRecordsByType: (type: OfflineRecord['type']) => OfflineRecord[];
  getPendingSyncCount: () => number;
}

export const useOfflineStore = create<OfflineStore>()(
  persist(
    (set, get) => ({
      records: [],
      isOnline: navigator.onLine,
      syncInProgress: false,
      lastSyncTime: null,

      addRecord: (type: OfflineRecord['type'], data: any) => {
        const record: OfflineRecord = {
          id: `offline_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
          type,
          data,
          timestamp: new Date().toISOString(),
          syncAttempts: 0,
        };

        set((state) => ({
          records: [...state.records, record],
        }));
      },

      removeRecord: (id: string) => {
        set((state) => ({
          records: state.records.filter(record => record.id !== id),
        }));
      },

      updateRecord: (id: string, updates: Partial<OfflineRecord>) => {
        set((state) => ({
          records: state.records.map(record =>
            record.id === id ? { ...record, ...updates } : record
          ),
        }));
      },

      setOnlineStatus: (status: boolean) => {
        set({ isOnline: status });
        
        // Auto-sync when coming back online
        if (status && get().records.length > 0) {
          get().syncRecords();
        }
      },

      syncRecords: async () => {
        const { records, isOnline } = get();
        
        if (!isOnline || records.length === 0) {
          return;
        }

        set({ syncInProgress: true });

        try {
          // Group records by type for batch processing
          const recordsByType = records.reduce((acc, record) => {
            if (!acc[record.type]) {
              acc[record.type] = [];
            }
            acc[record.type].push(record);
            return acc;
          }, {} as Record<string, OfflineRecord[]>);

          // Sync each type
          for (const [type, typeRecords] of Object.entries(recordsByType)) {
            await syncRecordsByType(type as OfflineRecord['type'], typeRecords);
          }

          // Clear successfully synced records
          get().clearSyncedRecords();
          
          set({ 
            lastSyncTime: new Date().toISOString(),
            syncInProgress: false 
          });

        } catch (error) {
          console.error('Sync failed:', error);
          set({ syncInProgress: false });
        }
      },

      clearSyncedRecords: () => {
        set((state) => ({
          records: state.records.filter(record => 
            record.syncAttempts === 0 || record.syncError
          ),
        }));
      },

      getRecordsByType: (type: OfflineRecord['type']) => {
        return get().records.filter(record => record.type === type);
      },

      getPendingSyncCount: () => {
        return get().records.length;
      },
    }),
    {
      name: 'offline-storage',
      partialize: (state) => ({
        records: state.records,
        lastSyncTime: state.lastSyncTime,
      }),
    }
  )
);

// Mock sync functions - in real app, these would call actual APIs
async function syncRecordsByType(type: OfflineRecord['type'], records: OfflineRecord[]) {
  const { updateRecord, removeRecord } = useOfflineStore.getState();

  for (const record of records) {
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Mock API call based on type
      switch (type) {
        case 'order':
          await mockSyncOrder(record.data as Order);
          break;
        case 'payment':
          await mockSyncPayment(record.data as Payment);
          break;
        case 'visit':
          await mockSyncVisit(record.data as Visit);
          break;
        case 'asset_audit':
          await mockSyncAssetAudit(record.data as AssetAudit);
          break;
        case 'competitor_entry':
          await mockSyncCompetitorEntry(record.data as CompetitorEntry);
          break;
      }

      // Remove successfully synced record
      removeRecord(record.id);
      
    } catch (error) {
      // Update record with sync error
      updateRecord(record.id, {
        syncAttempts: record.syncAttempts + 1,
        lastSyncAttempt: new Date().toISOString(),
        syncError: error instanceof Error ? error.message : 'Unknown sync error',
      });
    }
  }
}

// Mock sync functions
async function mockSyncOrder(order: Order): Promise<void> {
  console.log('Syncing order:', order.orderNumber);
  // Simulate potential failure
  if (Math.random() < 0.1) {
    throw new Error('Network timeout');
  }
}

async function mockSyncPayment(payment: Payment): Promise<void> {
  console.log('Syncing payment:', payment.reference);
  if (Math.random() < 0.05) {
    throw new Error('Payment validation failed');
  }
}

async function mockSyncVisit(visit: Visit): Promise<void> {
  console.log('Syncing visit:', visit.id);
}

async function mockSyncAssetAudit(audit: AssetAudit): Promise<void> {
  console.log('Syncing asset audit:', audit.id);
}

async function mockSyncCompetitorEntry(entry: CompetitorEntry): Promise<void> {
  console.log('Syncing competitor entry:', entry.id);
}

// Listen for online/offline events
if (typeof window !== 'undefined') {
  window.addEventListener('online', () => {
    useOfflineStore.getState().setOnlineStatus(true);
  });

  window.addEventListener('offline', () => {
    useOfflineStore.getState().setOnlineStatus(false);
  });
}