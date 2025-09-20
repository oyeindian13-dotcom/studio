"use client";

import { Phone, Mail, MapPin, Clock, Star, Map, MessageSquare, Instagram, Globe, KeyRound, Save, UserCog, ExternalLink, ShieldCheck, CreditCard } from 'lucide-react';
import './settings.css';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { useToast } from '@/hooks/use-toast';
import { useState } from 'react';

export default function SettingsPage() {
    const { toast } = useToast();
    const [upiId, setUpiId] = useState('paidrupees@sbi');

    const handleSaveUpiId = () => {
        // In a real app, you would save this to a backend/database.
        toast({
            title: "UPI ID Saved",
            description: `The new UPI ID "${upiId}" has been saved.`,
        });
    };
  return (
    <div className="container-settings-page space-y-8">
        <Card>
            <CardHeader>
                <CardTitle className="text-2xl font-headline">Store Information</CardTitle>
                <CardDescription>Manage your business contact and location details.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="store-info-grid">
                    <div className="info-item">
                        <Phone />
                        <div>
                            <h4>Contact Numbers</h4>
                            <p>+91-8858874858, 9336785250</p>
                        </div>
                    </div>
                    <div className="info-item">
                        <Mail />
                        <div>
                            <h4>Email Address</h4>
                            <p>info@amansonar.in</p>
                        </div>
                    </div>
                     <div className="info-item col-span-2">
                        <MapPin />
                        <div>
                            <h4>Address</h4>
                            <p>Dhoomanganj, Prayagraj, Uttar Pradesh 211011</p>
                        </div>
                    </div>
                    <div className="info-item col-span-2">
                        <Clock />
                        <div>
                            <h4>Open Hours</h4>
                            <p>Every day 10:00 AM to 7:00 PM</p>
                        </div>
                    </div>
                </div>

                <div className="action-grid">
                    <a href="https://g.page/r/CZJtUHZ48aROEAE/review" className="action-button review-button" target="_blank" rel="noopener noreferrer">
                        <Star /> Leave a Google Review
                    </a>
                     <a href="https://maps.app.goo.gl/ewqDLGsVByKsVkHGA" className="action-button map-button" target="_blank" rel="noopener noreferrer">
                        <Map /> Get Directions
                    </a>
                </div>

                 <h3 className="section-title">Follow Us On</h3>
                <div className="social-links-grid">
                    <a href="https://wa.me/918858874858" className="social-link-card" target="_blank" rel="noopener noreferrer">
                        <MessageSquare className="w-8 h-8" />
                        <span>WhatsApp</span>
                    </a>
                    <a href="https://www.instagram.com/aman_jewellers_prayagraj?igsh=aWJuMjByY2hxOW1r" className="social-link-card" target="_blank" rel="noopener noreferrer">
                        <Instagram className="w-8 h-8" />
                        <span>Instagram</span>
                    </a>
                    <a href="https://www.amansonar.in" className="social-link-card" target="_blank" rel="noopener noreferrer">
                        <Globe className="w-8 h-8" />
                        <span>Website</span>
                    </a>
                </div>
            </CardContent>
        </Card>

        <Card>
            <CardHeader>
                <CardTitle className="text-2xl font-headline">Permission Management</CardTitle>
                <CardDescription>Control user roles and what they can access.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col items-center text-center">
                 <ShieldCheck className="w-16 h-16 text-primary mb-4" />
                <p className="mb-4 text-muted-foreground">Define roles and manage permissions for your staff to ensure secure access to your application features.</p>
                <Button asChild>
                    <Link href="/permissions">
                       Manage Permissions <ExternalLink className="ml-2 h-4 w-4" />
                    </Link>
                </Button>
            </CardContent>
        </Card>
        
        <Card>
            <CardHeader>
                <CardTitle className="text-2xl font-headline">UPI & Payment Settings</CardTitle>
                <CardDescription>Manage UPI ID and third-party API credentials.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="api-section">
                    <h4 className="api-title flex items-center gap-2"><CreditCard /> UPI Settings</h4>
                     <div className="grid md:grid-cols-2 gap-4 items-end">
                        <div className="space-y-2">
                            <Label htmlFor="upi-id">Your UPI ID</Label>
                            <Input id="upi-id" placeholder="Enter your UPI ID" value={upiId} onChange={(e) => setUpiId(e.target.value)} />
                        </div>
                        <Button onClick={handleSaveUpiId}>
                            <Save className="mr-2" />
                            Save UPI ID
                        </Button>
                    </div>
                </div>
                <div className="api-section">
                    <h4 className="api-title">eNACH Service API</h4>
                    <div className="grid md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="enach-api-key">API Key</Label>
                            <Input id="enach-api-key" placeholder="Enter your eNACH API Key" type="password" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="enach-api-secret">API Secret</Label>
                            <Input id="enach-api-secret" placeholder="Enter your eNACH API Secret" type="password" />
                        </div>
                    </div>
                </div>
                 <div className="api-section">
                    <h4 className="api-title">AEPS Service API</h4>
                    <div className="grid md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="aeps-api-key">API Key</Label>
                            <Input id="aeps-api-key" placeholder="Enter your AEPS API Key" type="password" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="aeps-api-secret">API Secret</Label>
                            <Input id="aeps-api-secret" placeholder="Enter your AEPS API Secret" type="password" />
                        </div>
                    </div>
                </div>
                 <div className="flex justify-end">
                    <Button>
                        <Save className="mr-2" />
                        Save API Settings
                    </Button>
                </div>
            </CardContent>
        </Card>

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
                        <div className="bank-info-item"><strong>Account Name:</strong> <span>AMAN JEWELLERS</span></div>
                        <div className="bank-info-item"><strong>Account No:</strong> <span>44102705816</span></div>
                        <div className="bank-info-item"><strong>IFSC Code:</strong> <span>SBINO002576</span></div>
                        <div className="bank-info-item col-span-2"><strong>Branch:</strong> <span>MANUARI BAZAR</span></div>
                    </div>
                </div>
            </CardContent>
        </Card>
        
        <footer className="text-center text-sm text-muted-foreground py-4">
            <p>© 2024 Aman Jewellers. All Rights Reserved.</p>
        </footer>
    </div>
  );
}
