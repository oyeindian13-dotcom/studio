export type Loan = {
  id: string;
  applicantName: string;
  loanAmount: number;
  collateralValue: number;
  status: 'Pending' | 'Approved' | 'Rejected' | 'Overdue';
  date: string;
};

export const loans: Loan[] = [];
