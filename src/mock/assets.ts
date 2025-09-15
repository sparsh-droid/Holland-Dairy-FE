import { Asset, AssetAudit, AssetType, AssetStatus, AssetCondition } from '@/types';
import { mockCustomers } from './customers';

export const mockAssets: Asset[] = [
  {
    id: '1',
    name: 'Holland Dairy Display Fridge',
    type: 'fridge' as AssetType,
    code: 'FRIDGE001',
    customerId: '1',
    customer: mockCustomers[0],
    status: 'active' as AssetStatus,
    condition: 'good' as AssetCondition,
    location: 'Front entrance, right side',
    installDate: '2023-12-01T00:00:00Z',
    lastAuditDate: '2024-01-10T00:00:00Z',
    photos: ['fridge001_front.jpg', 'fridge001_side.jpg'],
    notes: 'Main display fridge for dairy products',
  },
  {
    id: '2',
    name: 'Holland Dairy Cooler Unit',
    type: 'cooler' as AssetType,
    code: 'COOLER001',
    customerId: '2',
    customer: mockCustomers[1],
    status: 'active' as AssetStatus,
    condition: 'excellent' as AssetCondition,
    location: 'Back of store, dairy section',
    installDate: '2024-01-05T00:00:00Z',
    lastAuditDate: '2024-01-15T00:00:00Z',
    photos: ['cooler001_installed.jpg'],
    notes: 'Recently installed, working perfectly',
  },
  {
    id: '3',
    name: 'Holland Dairy Brand Signage',
    type: 'signage' as AssetType,
    code: 'SIGN001',
    customerId: '1',
    customer: mockCustomers[0],
    status: 'active' as AssetStatus,
    condition: 'fair' as AssetCondition,
    location: 'Above main entrance',
    installDate: '2023-08-15T00:00:00Z',
    lastAuditDate: '2024-01-10T00:00:00Z',
    photos: ['sign001_exterior.jpg'],
    notes: 'Some fading noticed, may need replacement soon',
  },
  {
    id: '4',
    name: 'Product Display Stand',
    type: 'display' as AssetType,
    code: 'DISPLAY001',
    customerId: '3',
    customer: mockCustomers[2],
    status: 'maintenance' as AssetStatus,
    condition: 'poor' as AssetCondition,
    location: 'Center aisle, dairy section',
    installDate: '2023-06-20T00:00:00Z',
    lastAuditDate: '2024-01-12T00:00:00Z',
    photos: ['display001_damaged.jpg'],
    notes: 'Shelving unit damaged, needs repair',
  },
  {
    id: '5',
    name: 'POS Marketing Materials',
    type: 'pos_material' as AssetType,
    code: 'POS001',
    customerId: '4',
    customer: mockCustomers[3],
    status: 'active' as AssetStatus,
    condition: 'good' as AssetCondition,
    location: 'Checkout counter area',
    installDate: '2024-01-08T00:00:00Z',
    lastAuditDate: '2024-01-16T00:00:00Z',
    photos: ['pos001_counter.jpg'],
    notes: 'Promotional banners and product information cards',
  },
];

export const mockAssetAudits: AssetAudit[] = [
  {
    id: '1',
    assetId: '1',
    auditDate: '2024-01-10T10:30:00Z',
    auditorId: 'REP001',
    condition: 'good' as AssetCondition,
    status: 'active' as AssetStatus,
    photos: ['audit1_fridge_front.jpg', 'audit1_fridge_interior.jpg'],
    notes: 'Fridge is functioning well, temperature maintained at 4°C',
    issues: ['Minor scratches on exterior'],
    actionRequired: 'Schedule cleaning and minor touch-up',
  },
  {
    id: '2',
    assetId: '2',
    auditDate: '2024-01-15T14:20:00Z',
    auditorId: 'REP001',
    condition: 'excellent' as AssetCondition,
    status: 'active' as AssetStatus,
    photos: ['audit2_cooler_new.jpg'],
    notes: 'New installation working perfectly',
    issues: [],
  },
  {
    id: '3',
    assetId: '3',
    auditDate: '2024-01-10T11:00:00Z',
    auditorId: 'REP001',
    condition: 'fair' as AssetCondition,
    status: 'active' as AssetStatus,
    photos: ['audit3_sign_faded.jpg'],
    notes: 'Signage showing signs of weather damage',
    issues: ['Color fading', 'Edge peeling'],
    actionRequired: 'Plan replacement within 3 months',
  },
  {
    id: '4',
    assetId: '4',
    auditDate: '2024-01-12T09:45:00Z',
    auditorId: 'REP002',
    condition: 'poor' as AssetCondition,
    status: 'maintenance' as AssetStatus,
    photos: ['audit4_display_broken.jpg'],
    notes: 'Display stand has structural damage',
    issues: ['Broken shelf', 'Loose screws', 'Unstable base'],
    actionRequired: 'Immediate repair or replacement required',
  },
  {
    id: '5',
    assetId: '5',
    auditDate: '2024-01-16T16:15:00Z',
    auditorId: 'REP003',
    condition: 'good' as AssetCondition,
    status: 'active' as AssetStatus,
    photos: ['audit5_pos_materials.jpg'],
    notes: 'POS materials in good condition and well-positioned',
    issues: [],
  },
];

export const getAssets = (): Promise<Asset[]> => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(mockAssets), 500);
  });
};

export const getAssetById = (id: string): Promise<Asset | null> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const asset = mockAssets.find(a => a.id === id);
      resolve(asset || null);
    }, 300);
  });
};

export const getAssetsByCustomer = (customerId: string): Promise<Asset[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const filtered = mockAssets.filter(a => a.customerId === customerId);
      resolve(filtered);
    }, 400);
  });
};

export const getAssetAudits = (assetId?: string): Promise<AssetAudit[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      if (assetId) {
        const filtered = mockAssetAudits.filter(audit => audit.assetId === assetId);
        resolve(filtered);
      } else {
        resolve(mockAssetAudits);
      }
    }, 400);
  });
};

export const createAssetAudit = (auditData: Partial<AssetAudit>): Promise<AssetAudit> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const newAudit: AssetAudit = {
        id: Date.now().toString(),
        assetId: auditData.assetId!,
        auditDate: new Date().toISOString(),
        auditorId: 'REP001', // Current user
        condition: auditData.condition!,
        status: auditData.status!,
        photos: auditData.photos || [],
        notes: auditData.notes || '',
        issues: auditData.issues || [],
        actionRequired: auditData.actionRequired,
        ...auditData,
      };
      mockAssetAudits.push(newAudit);
      
      // Update asset with latest audit info
      const asset = mockAssets.find(a => a.id === auditData.assetId);
      if (asset) {
        asset.condition = newAudit.condition;
        asset.status = newAudit.status;
        asset.lastAuditDate = newAudit.auditDate;
      }
      
      resolve(newAudit);
    }, 800);
  });
};

export const getAssetSummary = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const totalAssets = mockAssets.length;
      const activeAssets = mockAssets.filter(a => a.status === 'active').length;
      const maintenanceAssets = mockAssets.filter(a => a.status === 'maintenance').length;
      const excellentCondition = mockAssets.filter(a => a.condition === 'excellent').length;
      const needsAttention = mockAssets.filter(a => 
        a.condition === 'poor' || a.condition === 'damaged'
      ).length;
      
      resolve({
        totalAssets,
        activeAssets,
        maintenanceAssets,
        excellentCondition,
        needsAttention,
        utilizationRate: (activeAssets / totalAssets) * 100,
      });
    }, 300);
  });
};