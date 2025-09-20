
"use client";

import { useState, useEffect } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { UserPlus, PlusCircle, Printer, MessageCircle } from 'lucide-react';
import { customers as initialCustomers, transactions as initialTransactions, type Customer, type Transaction } from '@/lib/data';
import { cn } from '@/lib/utils';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function KhatabookPage() {
  const [customers, setCustomers] = useState<Customer[]>(initialCustomers);
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [appTitle, setAppTitle] = useState('Aman Jewellers');
  const userAvatar = PlaceHolderImages.find(p => p.id === 'user-avatar');

  useEffect(() => {
    const storedTitle = localStorage.getItem('appTitle');
    if (storedTitle) {
      setAppTitle(storedTitle);
    }
  }, []);

  const handleSelectCustomer = (customer: Customer) => {
    setSelectedCustomer(customer);
  };

  const getCustomerTransactions = () => {
    if (!selectedCustomer) return [];
    return initialTransactions.filter(t => t.customerId === selectedCustomer.id);
  };

  const getCustomerBalance = () => {
    if (!selectedCustomer) return 0;
    const transactions = getCustomerTransactions();
    return transactions.reduce((acc, t) => acc + (t.type === 'credit' ? t.amount : -t.amount), 0);
  };

  const handlePrint = () => {
    const printWindow = window.open('', '_blank');
    if (printWindow && selectedCustomer) {
        const transactions = getCustomerTransactions();
        const balance = getCustomerBalance();

        printWindow.document.write(`
        <html>
            <head><title>Statement for ${selectedCustomer.name}</title>
            <style>
                body { font-family: sans-serif; padding: 20px; }
                h1, h2 { color: #1A237E; }
                table { width: 100%; border-collapse: collapse; margin-top: 20px; }
                th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
                th { background-color: #f2f2f2; }
                .balance { font-weight: bold; font-size: 1.2em; margin-top: 20px; text-align: right; }
                .credit { color: green; }
                .debit { color: red; }
            </style>
            </head>
            <body>
                <h1>${appTitle}</h1>
                <h2>Transaction Statement for ${selectedCustomer.name}</h2>
                <p><strong>Contact:</strong> ${selectedCustomer.phone}</p>
                <p><strong>Date:</strong> ${new Date().toLocaleDateString()}</p>
                <table>
                    <thead>
                        <tr>
                            <th>Date</th>
                            <th>Description</th>
                            <th>Debit (-)</th>
                            <th>Credit (+)</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${transactions.map(t => `
                            <tr>
                                <td>${t.date}</td>
                                <td>${t.description}</td>
                                <td class="debit">${t.type === 'debit' ? `Rs ${t.amount.toFixed(2)}` : '-'}</td>
                                <td class="credit">${t.type === 'credit' ? `Rs ${t.amount.toFixed(2)}` : '-'}</td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
                <div class="balance">
                    Final Balance: Rs ${balance.toFixed(2)}
                </div>
            </body>
        </html>
      `);
      printWindow.document.close();
      printWindow.print();
    }
  };

  const handleWhatsApp = () => {
    if (!selectedCustomer) return;
    const transactions = getCustomerTransactions();
    const balance = getCustomerBalance();
    
    let message = `*Transaction Statement for ${selectedCustomer.name} from ${appTitle}*\n\n`;
    transactions.forEach(t => {
      const sign = t.type === 'credit' ? '+' : '-';
      message += `${t.date}: ${t.description} -> *${sign}Rs ${t.amount.toFixed(2)}*\n`;
    });
    message += `\n*Final Balance: Rs ${balance.toFixed(2)}*`;
    
    const whatsappUrl = `https://wa.me/${selectedCustomer.phone}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-full">
      {/* Customer List */}
      <div className="md:col-span-1 flex flex-col">
        <Card className="flex-1 flex flex-col">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Customers</CardTitle>
              <CardDescription>Select a customer to view details.</CardDescription>
            </div>
            <Button size="sm">
                <UserPlus className="mr-2 h-4 w-4" />
                Add
            </Button>
          </CardHeader>
          <CardContent className="flex-1 overflow-auto p-0">
            <div className="flex flex-col">
              {customers.map((customer) => (
                <button
                  key={customer.id}
                  onClick={() => handleSelectCustomer(customer)}
                  className={cn(
                    "flex items-center gap-4 p-4 text-left hover:bg-muted/50 transition-colors w-full border-b",
                    selectedCustomer?.id === customer.id && "bg-muted"
                  )}
                >
                  <Avatar>
                    <AvatarImage src={userAvatar?.imageUrl} alt={customer.name} data-ai-hint={userAvatar?.imageHint} />
                    <AvatarFallback>{customer.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <p className="font-semibold">{customer.name}</p>
                    <p className="text-sm text-muted-foreground">{customer.phone}</p>
                  </div>
                </button>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Transaction Details */}
      <div className="md:col-span-2">
        {selectedCustomer ? (
            <Card>
                <CardHeader>
                    <div className="flex justify-between items-start">
                        <div className="flex items-center gap-4">
                             <Avatar className="w-16 h-16">
                                <AvatarImage src={userAvatar?.imageUrl} alt={selectedCustomer.name} data-ai-hint={userAvatar?.imageHint} />
                                <AvatarFallback className="text-xl">{selectedCustomer.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div>
                                <CardTitle className="text-2xl font-headline">{selectedCustomer.name}</CardTitle>
                                <CardDescription>{selectedCustomer.phone}</CardDescription>
                            </div>
                        </div>
                        <div className="flex gap-2">
                           <Button onClick={handleWhatsApp} variant="outline" size="sm">
                                <MessageCircle className="mr-2 h-4 w-4" />
                                WhatsApp
                            </Button>
                             <Button onClick={handlePrint} variant="outline" size="sm">
                                <Printer className="mr-2 h-4 w-4" />
                                Print
                            </Button>
                        </div>
                    </div>
                     <div className="mt-4 text-center p-4 bg-background rounded-lg border">
                        <p className="text-sm text-muted-foreground">Outstanding Balance</p>
                        <p className={cn(
                            "text-3xl font-bold",
                            getCustomerBalance() >= 0 ? "text-green-600" : "text-red-600"
                        )}>
                            Rs {getCustomerBalance().toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </p>
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="font-semibold">Transaction History</h3>
                        <Button size="sm">
                            <PlusCircle className="mr-2 h-4 w-4" />
                            Add Transaction
                        </Button>
                    </div>
                    <Table>
                        <TableHeader>
                            <TableRow>
                            <TableHead>Date</TableHead>
                            <TableHead>Description</TableHead>
                            <TableHead className="text-right">Amount</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {getCustomerTransactions().map((t) => (
                            <TableRow key={t.id}>
                                <TableCell>{t.date}</TableCell>
                                <TableCell>{t.description}</TableCell>
                                <TableCell className={cn("text-right font-medium", t.type === 'credit' ? 'text-green-600' : 'text-red-600')}>
                                {t.type === 'credit' ? '+' : '-'} Rs {t.amount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                </TableCell>
                            </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        ) : (
          <Card className="flex items-center justify-center h-full">
            <CardContent className="text-center p-6">
              <p className="text-muted-foreground">Select a customer to see their transactions.</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}

    