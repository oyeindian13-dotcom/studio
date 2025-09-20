"use client";

import { useState, useRef } from 'react';
import QRCode from 'qrcode';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Landmark, Fingerprint, Banknote } from 'lucide-react';
import './payment.css';

export default function PaymentPage() {
    const [amount, setAmount] = useState('');
    const [qrCodeDataUrl, setQrCodeDataUrl] = useState('');
    const [showQr, setShowQr] = useState(false);
    const qrContainerRef = useRef<HTMLDivElement>(null);

    const generateQRCode = async () => {
        const numericAmount = parseFloat(amount);
        if (!numericAmount || numericAmount <= 0) {
            alert('Please enter a valid amount');
            return;
        }

        const upiString = `upi://pay?pa=paidrupees@sbi&pn=AMAN JEWELLERS&am=${numericAmount}&cu=INR`;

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
                                            <p><strong>UPI ID:</strong> paidrupees@sbi</p>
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
                            <CardTitle>eNACH Service</CardTitle>
                            <CardDescription>Manage electronic mandates for recurring payments.</CardDescription>
                        </CardHeader>
                        <CardContent className="flex items-center justify-center h-48">
                            <p className="text-muted-foreground">eNACH service functionality will be here.</p>
                        </CardContent>
                    </Card>
                </TabsContent>
                <TabsContent value="aeps">
                     <Card>
                        <CardHeader>
                            <CardTitle>Aadhaar Enabled Payment System (AEPS)</CardTitle>
                            <CardDescription>Facilitate payments using Aadhaar authentication.</CardDescription>
                        </CardHeader>
                        <CardContent className="flex items-center justify-center h-48">
                            <p className="text-muted-foreground">AEPS service functionality will be here.</p>
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>
        </div>
    );
}
