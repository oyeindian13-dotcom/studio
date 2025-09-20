"use client";

import { useState } from 'react';
import { PlusCircle, DollarSign, Landmark, FileText, CheckCircle, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import LoanApplicationsTable from '@/components/loan-applications-table';
import NewApplicationSheet from '@/components/new-application-sheet';
import { loans as initialLoans, type Loan } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { PieChart, Pie, Cell } from "recharts"

export default function LoanbookPage() {
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [loans, setLoans] = useState<Loan[]>(initialLoans);

  // In a real app, user role would come from an auth context
  const userRole = 'lender'; 

  const totalLoans = loans.length;
  const totalLoanAmount = loans.reduce((acc, loan) => acc + loan.loanAmount, 0);
  const pendingApplications = loans.filter(loan => loan.status === 'Pending').length;
  const approvedLoans = loans.filter(loan => loan.status === 'Approved').length;

  const chartData = [
    { status: 'Pending', value: pendingApplications, fill: 'hsl(var(--chart-1))' },
    { status: 'Approved', value: approvedLoans, fill: 'hsl(var(--chart-2))' },
    { status: 'Rejected', value: loans.filter(loan => loan.status === 'Rejected').length, fill: 'hsl(var(--chart-3))' },
    { status: 'Overdue', value: loans.filter(loan => loan.status === 'Overdue').length, fill: 'hsl(var(--chart-4))' },
  ].filter(d => d.value > 0);

  const chartConfig = {
    value: {
      label: "Loans",
    },
    Pending: {
      label: "Pending",
      color: "hsl(var(--chart-1))",
    },
    Approved: {
      label: "Approved",
      color: "hsl(var(--chart-2))",
    },
    Rejected: {
      label: "Rejected",
      color: "hsl(var(--chart-3))",
    },
     Overdue: {
      label: "Overdue",
      color: "hsl(var(--chart-4))",
    },
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-headline font-bold">
          LoanBook Dashboard
        </h1>
        <Button onClick={() => setIsSheetOpen(true)} className="bg-primary hover:bg-primary/90 text-primary-foreground">
          <PlusCircle className="mr-2 h-5 w-5" />
          New Loan Application
        </Button>
      </div>

        <>
           <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Loans</CardTitle>
                <Landmark className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{totalLoans}</div>
                <p className="text-xs text-muted-foreground">All loan applications</p>
              </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total Loan Amount</CardTitle>
                    <DollarSign className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">
                        {new Intl.NumberFormat('en-IN', {
                            style: 'currency',
                            currency: 'INR',
                        }).format(totalLoanAmount)}
                    </div>
                    <p className="text-xs text-muted-foreground">Sum of all loans</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Approved Loans</CardTitle>
                    <CheckCircle className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{approvedLoans}</div>
                     <p className="text-xs text-muted-foreground">
                        {totalLoans > 0 ? `${((approvedLoans / totalLoans) * 100).toFixed(0)}% approval rate` : 'No loans yet'}
                    </p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Pending Applications</CardTitle>
                    <Clock className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{pendingApplications}</div>
                    <p className="text-xs text-muted-foreground">Awaiting review</p>
                </CardContent>
            </Card>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
             <Card className="lg:col-span-4">
                <CardHeader>
                    <CardTitle className="font-headline">All Applications</CardTitle>
                     <CardDescription>
                        View and manage all loan applications.
                    </CardDescription>
                </CardHeader>
                <CardContent className="pl-2">
                     <LoanApplicationsTable loans={loans} userRole={userRole} />
                </CardContent>
            </Card>
            <Card className="lg:col-span-3">
              <CardHeader>
                <CardTitle className="font-headline">Loan Status Overview</CardTitle>
                 <CardDescription>
                    A visual breakdown of loan statuses.
                </CardDescription>
              </CardHeader>
              <CardContent>
                {chartData.length > 0 ? (
                    <ChartContainer config={chartConfig} className="mx-auto aspect-square max-h-[300px]">
                    <PieChart>
                        <ChartTooltip content={<ChartTooltipContent nameKey="status" hideLabel />} />
                        <Pie data={chartData} dataKey="value" nameKey="status" innerRadius={60} strokeWidth={5}>
                        {chartData.map((entry) => (
                            <Cell key={entry.status} fill={entry.fill} />
                        ))}
                        </Pie>
                    </PieChart>
                    </ChartContainer>
                ) : (
                    <div className="flex flex-col items-center justify-center h-[300px] text-center">
                        <FileText className="w-12 h-12 text-muted-foreground" />
                        <p className="mt-4 text-muted-foreground">No loan data available to display chart.</p>
                    </div>
                )}
              </CardContent>
            </Card>
          </div>
        </>

      <NewApplicationSheet open={isSheetOpen} onOpenChange={setIsSheetOpen} />
    </div>
  );
}
