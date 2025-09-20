
"use client";

import { useState, useRef, useEffect } from 'react';
import QRCode from 'qrcode';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Landmark, Fingerprint, Banknote, Calendar as CalendarIcon, User, PlusCircle, Usb } from 'lucide-react';
import './payment.css';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

export default function PaymentPage() {
    const [amount, setAmount] = useState('');
    const [upiId, setUpiId] = useState('paidrupees@sbi'); // Default UPI ID
    const [qrCodeDataUrl, setQrCodeDataUrl] = useState('');
    const [showQr, setShowQr] = useState(false);
    const [appTitle, setAppTitle] = useState('Aman Jewellers');
    const [accountName, setAccountName] = useState('AMAN JEWELLERS');
    const qrContainerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const storedTitle = localStorage.getItem('appTitle');
        if (storedTitle) {
            setAppTitle(storedTitle);
            setAccountName(storedTitle.toUpperCase());
        }
        // In a real app, UPI ID would also be fetched from settings/localStorage
    }, []);

    const generateQRCode = async () => {
        const numericAmount = parseFloat(amount);
        if (!numericAmount || numericAmount <= 0) {
            alert('Please enter a valid amount');
            return;
        }

        if (!upiId) {
            alert('Please set a UPI ID in settings first.');
            return;
        }

        const upiString = `upi://pay?pa=${upiId}&pn=${encodeURIComponent(appTitle)}&am=${numericAmount}&cu=INR`;

        try {
            const dataUrl = await QRCode.toDataURL(upiString, {
                width: 200,
                color: {
                    dark: "#1a237e",
                    light: "#ffffff",
                },
            });
            setQrCodeDataUrl(dataUrl);
            setShowQr(true);
            setTimeout(() => {
                qrContainerRef.current?.scrollIntoView({ behavior: 'smooth' });
            }, 100);
        } catch (err) {
            console.error(err);
            alert('Failed to generate QR code.');
        }
    };
    
    const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            generateQRCode();
        }
    };

    return (
        <div className="space-y-6">
             <div className="flex items-center justify-between">
                <h1 className="text-3xl font-headline font-bold">
                Payment Services
                </h1>
            </div>
            <Tabs defaultValue="upi" className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="upi"><Banknote className="mr-2" /> UPI Payment</TabsTrigger>
                    <TabsTrigger value="enach"><Landmark className="mr-2" /> eNACH Service</TabsTrigger>
                    <TabsTrigger value="aeps"><Fingerprint className="mr-2" /> Aadhaar AEPS</TabsTrigger>
                </TabsList>
                <TabsContent value="upi">
                    <Card>
                        <CardHeader>
                            <CardTitle>UPI Payment Portal</CardTitle>
                            <CardDescription>Generate a dynamic QR code for UPI payments.</CardDescription>
                        </CardHeader>
                        <CardContent>
                             <div className="container-upi">
                                <div className="form-container-upi">
                                    <div className="input-group-upi">
                                        <Label htmlFor="amount">Enter Amount (Rs)</Label>
                                        <Input
                                            type="number"
                                            id="amount"
                                            placeholder="e.g. 1000"
                                            min="1"
                                            step="1"
                                            value={amount}
                                            onChange={(e) => setAmount(e.target.value)}
                                            onKeyPress={handleKeyPress}
                                        />
                                    </div>
                                    <Button onClick={generateQRCode}>Generate Payment QR Code</Button>
                                </div>

                                {showQr && (
                                    <div className="qr-container-upi" ref={qrContainerRef}>
                                        <h2>Scan to Pay</h2>
                                        <div id="qrcode-wrapper">
                                            {qrCodeDataUrl && <img src={qrCodeDataUrl} alt="UPI QR Code" />}
                                        </div>

                                        <div className="qr-details-upi">
                                            <p><strong>Merchant:</strong> {appTitle.toUpperCase()}</p>
                                            <p><strong>UPI ID:</strong> {upiId}</p>
                                            <p><strong>Amount:</strong> Rs <span id="displayAmount">{amount}</span></p>
                                        </div>

                                        <div className="support-upi">
                                            <p><strong>Support:</strong> <a href="tel:+918858874858">+91 88588 74858</a></p>
                                        </div>

                                        <div className="instructions-upi">
                                            <h3>How to Pay</h3>
                                            <ol>
                                                <li>Open any UPI app on your phone (Google Pay, PhonePe, Paytm, BHIM, etc.)</li>
                                                <li>Tap on 'Scan QR Code'</li>
                                                <li>Point your camera at this QR code</li>
                                                <li>Verify the amount and merchant details</li>
                                                <li>Enter your UPI PIN to complete payment</li>
                                            </ol>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>
                <TabsContent value="enach">
                     <Card>
                        <CardHeader>
                            <CardTitle>eNACH Mandate Management</CardTitle>
                            <CardDescription>Create and manage electronic mandates for recurring payments.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <Card>
                                <CardHeader>
                                    <CardTitle className="text-lg">Create New Mandate</CardTitle>
                                </CardHeader>
                                <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="customer-name">Customer Name</Label>
                                        <Input id="customer-name" placeholder="Enter customer's full name" />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="bank-account">Bank Account Number</Label>
                                        <Input id="bank-account" placeholder="Enter account number" />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="mandate-amount">Amount (Rs)</Label>
                                        <Input id="mandate-amount" type="number" placeholder="Enter recurring amount" />
                                    </div>
                                     <div className="space-y-2">
                                        <Label htmlFor="frequency">Frequency</Label>
                                        <Select>
                                            <SelectTrigger id="frequency">
                                                <SelectValue placeholder="Select frequency" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="monthly">Monthly</SelectItem>
                                                <SelectItem value="quarterly">Quarterly</SelectItem>
                                                <SelectItem value="yearly">Yearly</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="start-date">Start Date</Label>
                                        <Input id="start-date" type="date" />
                                    </div>
                                    <div className="md:col-span-2 flex justify-end items-end">
                                        <Button><PlusCircle className="mr-2"/> Create Mandate</Button>
                                    </div>
                                </CardContent>
                            </Card>

                            <div>
                                <h3 className="text-lg font-medium mb-2">Existing Mandates</h3>
                                <div className="border rounded-lg">
                                    <Table>
                                        <TableHeader>
                                            <TableRow>
                                                <TableHead>Customer</TableHead>
                                                <TableHead>Amount</TableHead>
                                                <TableHead>Frequency</TableHead>
                                                <TableHead>Status</TableHead>
                                                <TableHead>Actions</TableHead>
                                            </TableRow>
                                        </TableHeader>
                                        <TableBody>
                                            <TableRow>
                                                <TableCell colSpan={5} className="text-center text-muted-foreground">
                                                    No mandates created yet.
                                                </TableCell>
                                            </TableRow>
                                        </TableBody>
                                    </Table>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>
                <TabsContent value="aeps">
                     <Card>
                        <CardHeader>
                            <CardTitle>Aadhaar Enabled Payment System (AEPS)</CardTitle>
                            <CardDescription>Facilitate cash withdrawal and balance enquiry using Aadhaar authentication.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-4">
                                     <div className="space-y-2">
                                        <Label htmlFor="aeps-aadhaar">Customer Aadhaar Number</Label>
                                        <Input id="aeps-aadhaar" placeholder="Enter 12-digit Aadhaar number" />
                                    </div>
                                     <div className="space-y-2">
                                        <Label htmlFor="aeps-amount">Amount (Rs)</Label>
                                        <Input id="aeps-amount" type="number" placeholder="Enter amount for withdrawal" />
                                    </div>
                                     <div className="space-y-2">
                                        <Label htmlFor="aeps-type">Transaction Type</Label>
                                        <Select>
                                            <SelectTrigger id="aeps-type">
                                                <SelectValue placeholder="Select transaction type" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="withdrawal">Cash Withdrawal</SelectItem>
                                                <SelectItem value="enquiry">Balance Enquiry</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                </div>
                                <div className="flex flex-col items-center justify-center p-6 bg-muted rounded-lg">
                                    <Fingerprint className="w-16 h-16 text-primary mb-4"/>
                                    <p className="text-center text-muted-foreground mb-4">A biometric device is required for Aadhaar authentication.</p>
                                    <Button variant="outline"><Usb className="mr-2"/> Connect Biometric Device</Button>
                                </div>
                            </div>
                            <div className="flex justify-end">
                                <Button size="lg"><Fingerprint className="mr-2"/> Initiate Transaction</Button>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>
             <Card>
            <CardHeader>
                <CardTitle className="text-2xl font-headline">Bank Account Details</CardTitle>
                <CardDescription>Your primary bank account for transactions.</CardDescription>
            </CardHeader>
            <CardContent>
                 <div className="bank-details-card">
                    <div className="bank-header">
                        <div className="sbi-svg-logo">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" width="60" height="60">
                                <defs>
                                    <style>
                                        {`
                                        .sbi-cls-1 { fill: #2e2c76; }
                                        .sbi-cls-2 { fill: #22b3e8; }
                                        `}
                                    </style>
                                </defs>
                                <path className="sbi-cls-2" d="M97.55,127.64c0-18.55-15.04-33.58-33.58-33.58s-33.58,15.04-33.58,33.58,13.77,32.46,31.33,33.58v-25.99c-3.23-.98-5.62-3.93-5.62-7.59,0-4.22,3.51-7.73,7.87-7.73s7.87,3.51,7.87,7.73c0,3.65-2.39,6.6-5.76,7.59v25.99c17.56-1.12,31.47-15.74,31.47-33.58h0Z"/>
                                <path className="sbi-cls-1" d="M145.14,113.64c2.04-4.07,4.07-8.14,6.11-12.21-11.56-10.81-33.52-10.33-40.68,5.14-1.91,4.12-1.84,8.69-.02,13.5,.88,2.32,2.46,5.21,4.97,7.28,1.28,1.06,6.21,3.5,10.20,5.31,3.73,1.69,8.86,2.9,11.22,6.23,2.69,3.81,1.03,8.51-5.22,9.36-3.50,.48-8.71-.98-16.47-7.24-2.74,3.58-5.47,7.16-8.21,10.74,26.11,22.77,50.22,2.83,44.57-14.89-1.43-4.50-4.39-7.96-8.04-10.60-5.66-4.08-11.56-5.19-15.50-6.91-7.39-3.22-6.34-12.28,3.90-11.73,6.48,.35,8.56,2.20,13.19,6.02h0Z"/>
                                <path className="sbi-cls-1" d="M158.37,94.03h25.32c8.51,0,18.49,7.40,18.49,16.23,0,2.04,.14,3.57,0,5.94-.28,4.69-4.60,9.94-7.39,9.94,4.34,0,8.67,6.21,9.73,10.51,2.58,10.44-2.90,25.31-20.84,25.31h-25.32V94.03h0Zm13.58,12.40h9.95c3.73,0,6.79,3.17,6.79,7.04v1.01c0,3.32-2.62,6.03-5.82,6.03h-4.11v12.56h4.79c4.33,0,7.87,3.67,7.87,8.16h0c0,4.49-3.54,8.16-7.87,8.16h-11.61v-42.98h0Z"/>
                                <polygon className="sbi-cls-1" points="211.30 94.03 225.61 94.03 225.61 161.97 211.30 161.97 211.30 94.03 211.30 94.03"/>
                            </svg>
                        </div>
                         <h3>STATE BANK OF INDIA</h3>
                    </div>
                     <div className="bank-info-grid">
                        <div className="bank-info-item"><strong>Bank Name:</strong> <span>STATE BANK OF INDIA</span></div>
                        <div className="bank-info-item"><strong>Account Name:</strong> <span>{accountName}</span></div>
                        <div className="bank-info-item"><strong>Account No:</strong> <span>44102705816</span></div>
                        <div className="bank-info-item"><strong>IFSC Code:</strong> <span>SBINO002576</span></div>
                        <div className="bank-info-item col-span-2"><strong>Branch:</strong> <span>MANUARI BAZAR</span></div>
                    </div>
                </div>
            </CardContent>
        </Card>
        </div>
    );
}

    