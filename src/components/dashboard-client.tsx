"use client";

import { useState } from 'react';
import { PlusCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import LoanApplicationsTable from '@/components/loan-applications-table';
import NewApplicationSheet from '@/components/new-application-sheet';
import type { Loan } from '@/lib/data';

type DashboardClientProps = {
  loans: Loan[];
  userRole: 'lender' | 'customer';
};

export default function DashboardClient({ loans, userRole }: DashboardClientProps) {
  const [isSheetOpen, setIsSheetOpen] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-headline font-bold">
          {userRole === 'lender' ? 'Loan Applications' : 'My Loans'}
        </h1>
        {userRole === 'lender' && (
          <Button onClick={() => setIsSheetOpen(true)} className="bg-primary hover:bg-primary/90 text-primary-foreground">
            <PlusCircle className="mr-2 h-5 w-5" />
            New Application
          </Button>
        )}
      </div>

      <LoanApplicationsTable loans={loans} userRole={userRole} />

      <NewApplicationSheet open={isSheetOpen} onOpenChange={setIsSheetOpen} />
    </div>
  );
}
