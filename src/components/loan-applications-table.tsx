"use client";

import { MoreHorizontal } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import type { Loan } from '@/lib/data';
import { cn } from '@/lib/utils';

const statusStyles: { [key: string]: string } = {
  Pending: 'bg-yellow-100 text-yellow-800 border-yellow-200 hover:bg-yellow-100',
  Approved: 'bg-green-100 text-green-800 border-green-200 hover:bg-green-100',
  Rejected: 'bg-red-100 text-red-800 border-red-200 hover:bg-red-100',
  Overdue: 'bg-orange-100 text-orange-800 border-orange-200 hover:bg-orange-100',
};

const darkStatusStyles: { [key: string]: string } = {
    Pending: 'dark:bg-yellow-900/50 dark:text-yellow-300 dark:border-yellow-800/60 dark:hover:bg-yellow-900/50',
    Approved: 'dark:bg-green-900/50 dark:text-green-300 dark:border-green-800/60 dark:hover:bg-green-900/50',
    Rejected: 'dark:bg-red-900/50 dark:text-red-300 dark:border-red-800/60 dark:hover:bg-red-900/50',
    Overdue: 'dark:bg-orange-900/50 dark:text-orange-300 dark:border-orange-800/60 dark:hover:bg-orange-900/50',
  };

export default function LoanApplicationsTable({ loans, userRole }: { loans: Loan[], userRole: 'lender' | 'customer' }) {
  const isLender = userRole === 'lender';

  return (
    <Card>
     {!isLender && (
       <CardHeader>
        <CardTitle className="font-headline">
          {isLender ? 'Recent Applications' : 'Your Loan History'}
        </CardTitle>
        <CardDescription>
          {isLender ? 'A list of recent gold loan applications.' : 'Here is the history of your loan applications.'}
        </CardDescription>
      </CardHeader>
     )}
      <CardContent className={cn(!isLender && "p-6 pt-0")}>
        <Table>
          <TableHeader>
            <TableRow>
              {isLender && <TableHead>Applicant</TableHead>}
              <TableHead>Loan Amount</TableHead>
              <TableHead>Collateral Value</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>
                <span className="sr-only">Actions</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {loans.map((loan) => (
              <TableRow key={loan.id}>
                {isLender && <TableCell className="font-medium">{loan.applicantName}</TableCell>}
                <TableCell>
                  {new Intl.NumberFormat('en-US', {
                    style: 'currency',
                    currency: 'USD',
                  }).format(loan.loanAmount)}
                </TableCell>
                <TableCell>
                  {new Intl.NumberFormat('en-US', {
                    style: 'currency',
                    currency: 'USD',
                  }).format(loan.collateralValue)}
                </TableCell>
                <TableCell>
                  <Badge variant="outline" className={cn(statusStyles[loan.status], darkStatusStyles[loan.status])}>
                    {loan.status}
                  </Badge>
                </TableCell>
                <TableCell>{loan.date}</TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button aria-haspopup="true" size="icon" variant="ghost">
                        <MoreHorizontal className="h-4 w-4" />
                        <span className="sr-only">Toggle menu</span>
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuLabel>Actions</DropdownMenuLabel>
                      <DropdownMenuItem>View</DropdownMenuItem>
                      {isLender && (
                        <>
                          <DropdownMenuItem>Edit</DropdownMenuItem>
                          <DropdownMenuItem>Approve</DropdownMenuItem>
                          <DropdownMenuItem className="text-destructive focus:text-destructive">
                            Reject
                          </DropdownMenuItem>
                        </>
                      )}
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
