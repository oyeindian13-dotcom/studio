export type Loan = {
  id: string;
  applicantName: string;
  mobile?: string;
  loanAmount: number;
  collateralValue: number;
  status: 'Pending' | 'Approved' | 'Rejected' | 'Overdue';
  date: string;
};

export type User = {
  id: string;
  name: string;
  email: string;
  mobile: string;
  role: 'Admin' | 'Manager' | 'Employee' | 'Customer';
  status: 'Active' | 'Inactive';
};

export const loans: Loan[] = [];


export type Customer = {
  id: string;
  name: string;
  phone: string;
  avatar: string;
};

export type Transaction = {
  id: string;
  customerId: string;
  date: string;
  description: string;
  amount: number;
  type: 'credit' | 'debit';
};

export type InventoryItem = {
    id: string;
    name: string;
    description: string;
    price: number;
    imageUrl: string;
    imageHint: string;
    weight?: number;
    metal?: 'gold' | 'silver';
};

export const customers: Customer[] = [];

export const transactions: Transaction[] = [];

export const users: User[] = [
    {
        id: 'user-1',
        name: 'Aman Verma',
        email: 'admin@amansonar.in',
        mobile: '8858874858',
        role: 'Admin',
        status: 'Active',
    },
    {
        id: 'user-2',
        name: 'Rajesh Kumar',
        email: 'manager@example.com',
        mobile: '9876543210',
        role: 'Manager',
        status: 'Active',
    },
    {
        id: 'user-3',
        name: 'Sunita Sharma',
        email: 'employee@example.com',
        mobile: '8765432109',
        role: 'Employee',
        status: 'Active',
    },
    {
        id: 'user-4',
        name: 'Vijay Singh',
        email: 'customer@example.com',
        mobile: '7654321098',
        role: 'Customer',
        status: 'Inactive',
    },
];

export const inventoryItems: InventoryItem[] = [
    {
        id: 'item-1',
        name: 'Classic Gold Bangle',
        description: 'A timeless 22K gold bangle, perfect for any occasion.',
        price: 75000,
        imageUrl: 'https://picsum.photos/seed/gold-bangle/400/400',
        imageHint: 'gold bangle',
        weight: 10.3,
        metal: 'gold',
    },
    {
        id: 'item-2',
        name: 'Diamond Stud Earrings',
        description: 'Elegant diamond studs set in 18K white gold.',
        price: 45000,
        imageUrl: 'https://picsum.photos/seed/diamond-earrings/400/400',
        imageHint: 'diamond earrings',
        weight: 2.5,
        metal: 'gold',
    },
    {
        id: 'item-3',
        name: 'Antique Necklace Set',
        description: 'Exquisite antique design necklace with matching earrings.',
        price: 180000,
        imageUrl: 'https://picsum.photos/seed/necklace-set/400/400',
        imageHint: 'necklace set',
        weight: 25,
        metal: 'gold',
    },
    {
        id: 'item-4',
        name: 'Silver Payal (Anklet)',
        description: 'Traditional silver anklet with intricate ghungroo details.',
        price: 8500,
        imageUrl: 'https://picsum.photos/seed/silver-anklet/400/400',
        imageHint: 'silver anklet',
        weight: 93.4,
        metal: 'silver',
    }
];

    