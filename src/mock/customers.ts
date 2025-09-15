import { Customer } from '@/types';

export const mockCustomers: Customer[] = [
  {
    id: '1',
    name: 'Addis Supermarket',
    code: 'CUST001',
    type: 'retail',
    address: {
      street: 'Bole Road, Near Atlas Hotel',
      city: 'Addis Ababa',
      region: 'Addis Ababa',
      postalCode: '1000',
      country: 'Ethiopia',
    },
    contact: {
      phone: '+251911123456',
      email: 'manager@addissupermarket.com',
      contactPerson: 'Alemayehu Tadesse',
    },
    creditProfile: {
      creditLimit: 50000,
      currentBalance: 12500,
      paymentTerms: 30,
      creditStatus: 'good',
    },
    geoLocation: {
      latitude: 9.0192,
      longitude: 38.7525,
      accuracy: 10,
      timestamp: '2024-01-15T08:30:00Z',
    },
    status: 'active',
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-15T08:30:00Z',
  },
  {
    id: '2',
    name: 'Merkato Mini Market',
    code: 'CUST002',
    type: 'retail',
    address: {
      street: 'Merkato Area, Block 15',
      city: 'Addis Ababa',
      region: 'Addis Ababa',
      country: 'Ethiopia',
    },
    contact: {
      phone: '+251911234567',
      contactPerson: 'Tigist Bekele',
    },
    creditProfile: {
      creditLimit: 25000,
      currentBalance: 8750,
      paymentTerms: 15,
      creditStatus: 'good',
    },
    geoLocation: {
      latitude: 9.0084,
      longitude: 38.7575,
      accuracy: 15,
      timestamp: '2024-01-14T14:20:00Z',
    },
    status: 'active',
    createdAt: '2024-01-02T00:00:00Z',
    updatedAt: '2024-01-14T14:20:00Z',
  },
  {
    id: '3',
    name: 'Bahir Dar Wholesale',
    code: 'CUST003',
    type: 'wholesale',
    address: {
      street: 'Main Street, Commercial District',
      city: 'Bahir Dar',
      region: 'Amhara',
      country: 'Ethiopia',
    },
    contact: {
      phone: '+251911345678',
      email: 'orders@bahirdarwholesale.com',
      contactPerson: 'Mulugeta Alemu',
    },
    creditProfile: {
      creditLimit: 100000,
      currentBalance: 35000,
      paymentTerms: 45,
      creditStatus: 'warning',
    },
    status: 'active',
    createdAt: '2024-01-03T00:00:00Z',
    updatedAt: '2024-01-16T10:15:00Z',
  },
  {
    id: '4',
    name: 'Hawassa Distribution Center',
    code: 'CUST004',
    type: 'distributor',
    address: {
      street: 'Industrial Zone, Plot 45',
      city: 'Hawassa',
      region: 'SNNPR',
      country: 'Ethiopia',
    },
    contact: {
      phone: '+251911456789',
      email: 'procurement@hawassadc.com',
      contactPerson: 'Dawit Haile',
    },
    creditProfile: {
      creditLimit: 200000,
      currentBalance: 75000,
      paymentTerms: 60,
      creditStatus: 'good',
    },
    geoLocation: {
      latitude: 7.0621,
      longitude: 38.4755,
      accuracy: 5,
      timestamp: '2024-01-16T09:45:00Z',
    },
    status: 'active',
    createdAt: '2024-01-04T00:00:00Z',
    updatedAt: '2024-01-16T09:45:00Z',
  },
  {
    id: '5',
    name: 'Jimma Coffee Shop',
    code: 'CUST005',
    type: 'retail',
    address: {
      street: 'University Road, Near Campus',
      city: 'Jimma',
      region: 'Oromia',
      country: 'Ethiopia',
    },
    contact: {
      phone: '+251911567890',
      contactPerson: 'Hanan Mohammed',
    },
    creditProfile: {
      creditLimit: 15000,
      currentBalance: 2500,
      paymentTerms: 7,
      creditStatus: 'good',
    },
    status: 'active',
    createdAt: '2024-01-05T00:00:00Z',
    updatedAt: '2024-01-15T16:30:00Z',
  },
  {
    id: '6',
    name: 'Mekelle Trading',
    code: 'CUST006',
    type: 'wholesale',
    address: {
      street: 'Central Market Area',
      city: 'Mekelle',
      region: 'Tigray',
      country: 'Ethiopia',
    },
    contact: {
      phone: '+251911678901',
      email: 'sales@mekelletrading.com',
      contactPerson: 'Gebrehiwot Tekle',
    },
    creditProfile: {
      creditLimit: 80000,
      currentBalance: 95000,
      paymentTerms: 30,
      creditStatus: 'blocked',
    },
    status: 'suspended',
    createdAt: '2024-01-06T00:00:00Z',
    updatedAt: '2024-01-16T11:00:00Z',
  },
  {
    id: '7',
    name: 'Dire Dawa Express',
    code: 'CUST007',
    type: 'retail',
    address: {
      street: 'Railway Station Road',
      city: 'Dire Dawa',
      region: 'Dire Dawa',
      country: 'Ethiopia',
    },
    contact: {
      phone: '+251911789012',
      contactPerson: 'Ahmed Hassan',
    },
    creditProfile: {
      creditLimit: 20000,
      currentBalance: 5000,
      paymentTerms: 14,
      creditStatus: 'good',
    },
    status: 'active',
    createdAt: '2024-01-07T00:00:00Z',
    updatedAt: '2024-01-16T12:00:00Z',
  },
];

export const getCustomers = (): Promise<Customer[]> => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(mockCustomers), 500);
  });
};

export const getCustomerById = (id: string): Promise<Customer | null> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const customer = mockCustomers.find(c => c.id === id);
      resolve(customer || null);
    }, 300);
  });
};

export const searchCustomers = (query: string): Promise<Customer[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const filtered = mockCustomers.filter(customer =>
        customer.name.toLowerCase().includes(query.toLowerCase()) ||
        customer.code.toLowerCase().includes(query.toLowerCase()) ||
        customer.contact.contactPerson.toLowerCase().includes(query.toLowerCase())
      );
      resolve(filtered);
    }, 400);
  });
};

// CRUD Operations
export const createCustomer = (customerData: Partial<Customer>): Promise<Customer> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const newCustomer: Customer = {
        id: (mockCustomers.length + 1).toString(),
        code: `CUST${String(mockCustomers.length + 1).padStart(3, '0')}`,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        ...customerData,
      } as Customer;
      
      mockCustomers.push(newCustomer);
      resolve(newCustomer);
    }, 500);
  });
};

export const updateCustomer = (id: string, customerData: Partial<Customer>): Promise<Customer> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const index = mockCustomers.findIndex(c => c.id === id);
      if (index === -1) {
        reject(new Error('Customer not found'));
        return;
      }
      
      mockCustomers[index] = {
        ...mockCustomers[index],
        ...customerData,
        updatedAt: new Date().toISOString(),
      };
      
      resolve(mockCustomers[index]);
    }, 500);
  });
};

export const deleteCustomer = (id: string): Promise<void> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const index = mockCustomers.findIndex(c => c.id === id);
      if (index === -1) {
        reject(new Error('Customer not found'));
        return;
      }
      
      mockCustomers.splice(index, 1);
      resolve();
    }, 300);
  });
};