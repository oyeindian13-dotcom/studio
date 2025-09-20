"use client";

import { Phone, Mail, MapPin, Clock, Star, Map, MessageSquare, Instagram, Globe, KeyRound, Save, UserCog, ExternalLink, ShieldCheck, CreditCard, Gem, Server } from 'lucide-react';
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
                <CardTitle className="text-2xl font-headline">API & Service Settings</CardTitle>
                <CardDescription>Manage UPI ID and third-party API credentials.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="api-section">
                    <h4 className="api-title flex items-center gap-2"><CreditCard /> UPI Settings</h4>
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-end">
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
                    <h4 className="api-title flex items-center gap-2"><Gem /> Metal Rates API</h4>
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-end">
                        <div className="space-y-2">
                            <Label htmlFor="rates-api-url">API URL</Label>
                            <Input id="rates-api-url" placeholder="Enter your Metal Rates API URL" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="rates-api-key">API Key</Label>
                            <Input id="rates-api-key" placeholder="Enter your Metal Rates API Key" type="password" />
                        </div>
                    </div>
                </div>
                <div className="api-section">
                    <h4 className="api-title">eNACH Service API</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                        Save All API Settings
                    </Button>
                </div>
            </CardContent>
        </Card>
        
        <footer className="text-center text-sm text-muted-foreground py-4">
            <p>© 2024 Aman Jewellers. All Rights Reserved.</p>
        </footer>
    </div>
  );
}
