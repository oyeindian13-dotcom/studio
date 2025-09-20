"use client";

import { useState, useRef } from 'react';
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
    const qrContainerRef = useRef<HTMLDivElement>(null);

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

        const upiString = `upi://pay?pa=${upiId}&pn=AMAN JEWELLERS&am=${numericAmount}&cu=INR`;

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
                                        <Label htmlFor="amount">Enter Amount (₹)</Label>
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
                                            <p><strong>Merchant:</strong> AMAN JEWELLERS</p>
                                            <p><strong>UPI ID:</strong> {upiId}</p>
                                            <p><strong>Amount:</strong> ₹<span id="displayAmount">{amount}</span></p>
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
                                <CardContent className="grid md:grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="customer-name">Customer Name</Label>
                                        <Input id="customer-name" placeholder="Enter customer's full name" />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="bank-account">Bank Account Number</Label>
                                        <Input id="bank-account" placeholder="Enter account number" />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="mandate-amount">Amount (₹)</Label>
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
                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="space-y-4">
                                     <div className="space-y-2">
                                        <Label htmlFor="aeps-aadhaar">Customer Aadhaar Number</Label>
                                        <Input id="aeps-aadhaar" placeholder="Enter 12-digit Aadhaar number" />
                                    </div>
                                     <div className="space-y-2">
                                        <Label htmlFor="aeps-amount">Amount (₹)</Label>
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
        </div>
    );
}
