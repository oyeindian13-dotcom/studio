
export type Loan = {
  id: string;
  applicantName: string;
  loanAmount: number;
  collateralValue: number;
  status: 'Pending' | 'Approved' | 'Rejected' | 'Overdue';
  date: string;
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

export const customers: Customer[] = [];

export const transactions: Transaction[] = [];
