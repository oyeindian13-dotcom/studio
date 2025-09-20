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
    id: 'L001',
    applicantName: 'Alice Johnson',
    loanAmount: 5000,
    collateralValue: 7500,
    status: 'Approved',
    date: '2024-07-15',
  },
  {
    id: 'L002',
    applicantName: 'Bob Williams',
    loanAmount: 12000,
    collateralValue: 18000,
    status: 'Pending',
    date: '2024-07-20',
  },
  {
    id: 'L003',
    applicantName: 'Charlie Brown',
    loanAmount: 3500,
    collateralValue: 5000,
    status: 'Rejected',
    date: '2024-07-18',
  },
  {
    id: 'L004',
    applicantName: 'Diana Miller',
    loanAmount: 8000,
    collateralValue: 11000,
    status: 'Approved',
    date: '2024-06-30',
  },
  {
    id: 'L005',
    applicantName: 'Ethan Davis',
    loanAmount: 25000,
    collateralValue: 35000,
    status: 'Overdue',
    date: '2024-05-10',
  },
  {
    id: 'L006',
    applicantName: 'Fiona Garcia',
    loanAmount: 7200,
    collateralValue: 10000,
    status: 'Pending',
    date: '2024-07-21',
  },
    {
    id: 'L007',
    applicantName: 'George Rodriguez',
    loanAmount: 1500,
    collateralValue: 2200,
    status: 'Approved',
    date: '2024-07-11',
  },
];
