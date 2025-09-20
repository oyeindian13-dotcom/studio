
export type Loan = {
  id: string;
  applicantName: string;
  loanAmount: number;
  collateralValue: number;
  status: 'Pending' | 'Approved' | 'Rejected' | 'Overdue';
  date: string;
};

export const loans: Loan[] = [
    {
    id: 'LN001',
    applicantName: 'Rohan Sharma',
    loanAmount: 50000,
    collateralValue: 75000,
    status: 'Approved',
    date: '2023-10-15',
  },
  {
    id: 'LN002',
    applicantName: 'Priya Singh',
    loanAmount: 25000,
    collateralValue: 40000,
    status: 'Pending',
    date: '2023-10-18',
  },
  {
    id: 'LN003',
    applicantName: 'Amit Patel',
    loanAmount: 75000,
    collateralValue: 100000,
    status: 'Rejected',
    date: '2023-10-20',
  },
    {
    id: 'LN004',
    applicantName: 'Sunita Verma',
    loanAmount: 100000,
    collateralValue: 150000,
    status: 'Overdue',
    date: '2023-08-05',
  },
];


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

export const customers: Customer[] = [
  { id: 'CUST01', name: 'Vikram Singh', phone: '9876543210', avatar: '/avatars/vikram.png' },
  { id: 'CUST02', name: 'Anjali Mehta', phone: '9876543211', avatar: '/avatars/anjali.png' },
  { id: 'CUST03', name: 'Rajesh Kumar', phone: '9876543212', avatar: '/avatars/rajesh.png' },
];

export const transactions: Transaction[] = [
  // Vikram's transactions
  { id: 'TRN001', customerId: 'CUST01', date: '2023-10-01', description: 'New Purchase - Gold Chain', type: 'credit', amount: 45000 },
  { id: 'TRN002', customerId: 'CUST01', date: '2023-10-10', description: 'Partial Payment', type: 'debit', amount: 20000 },
  { id: 'TRN003', customerId: 'CUST01', date: '2023-10-25', description: 'New Purchase - Earrings', type: 'credit', amount: 15000 },

  // Anjali's transactions
  { id: 'TRN004', customerId: 'CUST02', date: '2023-09-15', description: 'New Purchase - Silver Anklet', type: 'credit', amount: 5000 },
  { id: 'TRN005', customerId: 'CUST02', date: '2023-10-05', description: 'Full Payment', type: 'debit', amount: 5000 },

  // Rajesh's transactions
  { id: 'TRN006', customerId: 'CUST03', date: '2023-10-20', description: 'Advance for Ring', type: 'debit', amount: 10000 },
];
