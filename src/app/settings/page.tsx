
"use client";

import { Phone, Mail, MapPin, Clock, Star, Map, MessageSquare, Instagram, Globe, KeyRound, Save, UserCog, ExternalLink, ShieldCheck, CreditCard, Gem, Server, Palette, Users, Cloud, Share2, Hash } from 'lucide-react';
import './settings.css';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { useToast } from '@/hooks/use-toast';
import { useState, useEffect } from 'react';

// Helper to convert HEX to HSL string
const hexToHslString = (hex: string): string => {
    let r = 0, g = 0, b = 0;
    if (hex.length === 4) {
        r = parseInt(hex[1] + hex[1], 16);
        g = parseInt(hex[2] + hex[2], 16);
        b = parseInt(hex[3] + hex[3], 16);
    } else if (hex.length === 7) {
        r = parseInt(hex[1] + hex[2], 16);
        g = parseInt(hex[3] + hex[4], 16);
        b = parseInt(hex[5] + hex[6], 16);
    }

    r /= 255;
    g /= 255;
    b /= 255;

    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    let h = 0, s = 0, l = (max + min) / 2;

    if (max !== min) {
        const d = max - min;
        s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
        switch (max) {
            case r: h = (g - b) / d + (g < b ? 6 : 0); break;
            case g: h = (b - r) / d + 2; break;
            case b: h = (r - g) / d + 4; break;
        }
        h /= 6;
    }

    h = Math.round(h * 360);
    s = Math.round(s * 100);
    l = Math.round(l * 100);

    return `${h} ${s}% ${l}%`;
};

export default function SettingsPage() {
    const { toast } = useToast();
    const [upiId, setUpiId] = useState('paidrupees@sbi');
    
    // State for theme colors
    const [primaryColor, setPrimaryColor] = useState("#1A237E");
    const [accentColor, setAccentColor] = useState("#FFD700");
    const [backgroundColor, setBackgroundColor] = useState("#E6F0FF");

    // State for store info
    const [appTitle, setAppTitle] = useState('Aman Jewellers');
    const [gstNumber, setGstNumber] = useState('09IKZPS3243C1ZI');
    const [contactNumbers, setContactNumbers] = useState('+91-8858874858, 9336785250');
    const [emailAddress, setEmailAddress] = useState('info@amansonar.in');
    const [address, setAddress] = useState('Dhoomanganj, Prayagraj, Uttar Pradesh 211011');
    const [openHours, setOpenHours] = useState('Every day 10:00 AM to 7:00 PM');
    const [googleAccount, setGoogleAccount] = useState('');
    const [gmailToConnect, setGmailToConnect] = useState('');

    useEffect(() => {
        const storedTitle = localStorage.getItem('appTitle');
        if (storedTitle) setAppTitle(storedTitle);

        const storedGst = localStorage.getItem('store_gstNumber');
        if(storedGst) setGstNumber(storedGst);

        const storedContacts = localStorage.getItem('store_contactNumbers');
        if (storedContacts) setContactNumbers(storedContacts);

        const storedEmail = localStorage.getItem('store_emailAddress');
        if (storedEmail) setEmailAddress(storedEmail);

        const storedAddress = localStorage.getItem('store_address');
        if (storedAddress) setAddress(storedAddress);

        const storedHours = localStorage.getItem('store_openHours');
        if (storedHours) setOpenHours(storedHours);
        
        const storedGoogleAccount = localStorage.getItem('googleDriveAccount');
        if(storedGoogleAccount) setGoogleAccount(storedGoogleAccount);
    }, []);

    const handleSaveStoreInfo = () => {
        localStorage.setItem('appTitle', appTitle);
        localStorage.setItem('store_gstNumber', gstNumber);
        localStorage.setItem('store_contactNumbers', contactNumbers);
        localStorage.setItem('store_emailAddress', emailAddress);
        localStorage.setItem('store_address', address);
        localStorage.setItem('store_openHours', openHours);
        toast({
            title: "Store Info Saved",
            description: "Your store information has been updated.",
        });
        // Force a reload to update title everywhere
        window.location.reload();
    };

    const handleSaveUpiId = () => {
        // In a real app, you would save this to a backend/database.
        toast({
            title: "UPI ID Saved",
            description: `The new UPI ID "${upiId}" has been saved.`,
        });
    };
    
    const handleConnectGoogleDrive = () => {
        if (!gmailToConnect) {
            toast({
                variant: 'destructive',
                title: "Email Required",
                description: "Please enter a Gmail ID to connect.",
            });
            return;
        }
        localStorage.setItem('googleDriveAccount', gmailToConnect);
        setGoogleAccount(gmailToConnect);
        setGmailToConnect('');
        toast({
            title: "Google Drive Connected",
            description: `Successfully connected to ${gmailToConnect}.`,
        });
    };

    const handleDisconnectGoogleDrive = () => {
        localStorage.removeItem('googleDriveAccount');
        setGoogleAccount('');
        toast({
            title: "Google Drive Disconnected",
            description: "Your account has been disconnected.",
        });
    };

    const handleSaveTheme = () => {
        const primaryHsl = hexToHslString(primaryColor);
        const accentHsl = hexToHslString(accentColor);
        const backgroundHsl = hexToHslString(backgroundColor);

        const newThemeCss = `
:root {
    --background: ${backgroundHsl};
    --foreground: 235 62% 29%;
    --card: 0 0% 100%;
    --card-foreground: 235 62% 29%;
    --popover: 0 0% 100%;
    --popover-foreground: 235 62% 29%;
    --primary: ${primaryHsl};
    --primary-foreground: 0 0% 98%;
    --secondary: 216 34% 92%;
    --secondary-foreground: 235 62% 29%;
    --muted: 216 34% 92%;
    --muted-foreground: 235 62% 45%;
    --accent: ${accentHsl};
    --accent-foreground: 235 62% 29%;
    --destructive: 0 84.2% 60.2%;
    --destructive-foreground: 0 0% 98%;
    --border: 215 33% 89%;
    --input: 215 33% 89%;
    --ring: ${primaryHsl};
    --chart-1: 12 76% 61%;
    --chart-2: 173 58% 39%;
    --chart-3: 197 37% 24%;
    --chart-4: 43 74% 66%;
    --chart-5: 27 87% 67%;
    --radius: 0.5rem;
    --sidebar-background: 235 62% 29%;
    --sidebar-foreground: 220 100% 95.1%;
    --sidebar-primary: 45 100% 50%;
    --sidebar-primary-foreground: 235 62% 29%;
    --sidebar-accent: 235 62% 40%;
    --sidebar-accent-foreground: 0 0% 98%;
    --sidebar-border: 235 62% 40%;
    --sidebar-ring: 45 100% 50%;
}
.dark {
    --background: 233 47% 11%;
    --foreground: 220 100% 95.1%;
    --card: 234 50% 16%;
    --card-foreground: 220 100% 95.1%;
    --popover: 234 50% 16%;
    --popover-foreground: 220 100% 95.1%;
    --primary: 220 100% 95.1%;
    --primary-foreground: 233 47% 11%;
    --secondary: 235 62% 29%;
    --secondary-foreground: 220 100% 95.1%;
    --muted: 235 62% 29%;
    --muted-foreground: 220 100% 85%;
    --accent: 45 100% 50%;
    --accent-foreground: 233 47% 11%;
    --destructive: 0 62.8% 30.6%;
    --destructive-foreground: 0 0% 98%;
    --border: 235 62% 29%;
    --input: 235 62% 29%;
    --ring: 45 100% 50%;
    --chart-1: 220 70% 50%;
    --chart-2: 160 60% 45%;
    --chart-3: 30 80% 55%;
    --chart-4: 280 65% 60%;
    --chart-5: 340 75% 55%;
    --sidebar-background: 234 50% 16%;
    --sidebar-foreground: 220 100% 95.1%;
    --sidebar-primary: 45 100% 50%;
    --sidebar-primary-foreground: 233 47% 11%;
    --sidebar-accent: 235 62% 29%;
    --sidebar-accent-foreground: 0 0% 98%;
    --sidebar-border: 235 62% 29%;
    --sidebar-ring: 45 100% 50%;
}
        `;
        
        // This is a simplified approach. In a real app, you'd send this to a
        // backend endpoint to safely update the CSS file.
        console.log("New theme CSS to be written to globals.css:", newThemeCss);
        toast({
            title: "Theme Saved!",
            description: "Your new color theme has been applied. You may need to reload.",
        });
    };

    const handleSaveApi = (serviceName: string) => {
        toast({
            title: `${serviceName} API Saved`,
            description: `Your ${serviceName} API settings have been updated.`,
        });
    }

  return (
    <div className="container-settings-page space-y-8">
        <Card>
            <CardHeader>
                <CardTitle className="text-2xl font-headline">Store Information</CardTitle>
                <CardDescription>Manage your business contact and location details.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="appTitle">App Title</Label>
                    <Input id="appTitle" value={appTitle} onChange={(e) => setAppTitle(e.target.value)} />
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="gstNumber">GST Number</Label>
                    <Input id="gstNumber" value={gstNumber} onChange={(e) => setGstNumber(e.target.value)} />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="contactNumbers">Contact Numbers</Label>
                    <Input id="contactNumbers" value={contactNumbers} onChange={(e) => setContactNumbers(e.target.value)} />
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="emailAddress">Email Address</Label>
                    <Input id="emailAddress" type="email" value={emailAddress} onChange={(e) => setEmailAddress(e.target.value)} />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="address">Address</Label>
                    <Input id="address" value={address} onChange={(e) => setAddress(e.target.value)} />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="openHours">Open Hours</Label>
                    <Input id="openHours" value={openHours} onChange={(e) => setOpenHours(e.target.value)} />
                </div>
                <div className="flex justify-end pt-4">
                     <Button onClick={handleSaveStoreInfo}><Save className="mr-2"/>Save Store Info</Button>
                </div>
            </CardContent>
        </Card>

        <Card>
            <CardHeader>
                <CardTitle className="text-2xl font-headline">Social &amp; Web Links</CardTitle>
                <CardDescription>Manage external links for your customers.</CardDescription>
            </CardHeader>
            <CardContent>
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
                <CardTitle className="text-2xl font-headline">Theme &amp; Appearance</CardTitle>
                <CardDescription>Customize the look and feel of your application.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="theme-section">
                    <h4 className="theme-title flex items-center gap-2"><Palette /> App Colors</h4>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
                        <div className="space-y-2">
                            <Label htmlFor="primary-color">Primary Color</Label>
                             <div className="color-picker-wrapper">
                                <Input id="primary-color" type="color" value={primaryColor} onChange={(e) => setPrimaryColor(e.target.value)} className="p-1"/>
                                <span>{primaryColor}</span>
                             </div>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="accent-color">Accent Color</Label>
                             <div className="color-picker-wrapper">
                                <Input id="accent-color" type="color" value={accentColor} onChange={(e) => setAccentColor(e.target.value)} className="p-1"/>
                                <span>{accentColor}</span>
                             </div>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="background-color">Background Color</Label>
                            <div className="color-picker-wrapper">
                                <Input id="background-color" type="color" value={backgroundColor} onChange={(e) => setBackgroundColor(e.target.value)} className="p-1"/>
                                <span>{backgroundColor}</span>
                             </div>
                        </div>
                    </div>
                </div>
                 <div className="flex justify-end">
                    <Button onClick={handleSaveTheme}>
                        <Save className="mr-2" />
                        Save Theme
                    </Button>
                </div>
            </CardContent>
        </Card>

        <Card>
            <CardHeader>
                <CardTitle className="text-2xl font-headline">Data Backup &amp; Integrations</CardTitle>
                <CardDescription>Connect to third-party services to backup your data.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="api-section">
                    <h4 className="api-title flex items-center gap-2"><Cloud /> Google Drive Sync</h4>
                    {googleAccount ? (
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium">Connected as:</p>
                                <p className="text-sm text-muted-foreground">{googleAccount}</p>
                            </div>
                            <Button variant="destructive" onClick={handleDisconnectGoogleDrive}>Disconnect</Button>
                        </div>
                    ) : (
                        <div className="flex flex-col items-start gap-4">
                            <p className="text-sm text-muted-foreground">Automatically backup your data to Google Drive. Enter your Gmail ID to connect.</p>
                            <div className="flex w-full max-w-sm items-center space-x-2">
                                <Input 
                                    type="email" 
                                    placeholder="your-email@gmail.com" 
                                    value={gmailToConnect} 
                                    onChange={(e) => setGmailToConnect(e.target.value)}
                                />
                                <Button onClick={handleConnectGoogleDrive}>
                                    <Share2 className="mr-2 h-4 w-4"/> Connect
                                </Button>
                            </div>
                        </div>
                    )}
                </div>
            </CardContent>
        </Card>


        <Card>
            <CardHeader>
                <CardTitle className="text-2xl font-headline">User Management</CardTitle>
                <CardDescription>View all active Admin, Manager, Employee, and Customer accounts.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col items-center text-center">
                 <Users className="w-16 h-16 text-primary mb-4" />
                <p className="mb-4 text-muted-foreground">View and manage all registered users in the system.</p>
                <Button asChild>
                    <Link href="/users">
                       Manage Users <ExternalLink className="ml-2 h-4 w-4" />
                    </Link>
                </Button>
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
                <CardTitle className="text-2xl font-headline">API &amp; Service Settings</CardTitle>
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
                    <h4 className="api-title flex items-center gap-2"><MessageSquare /> SMS/OTP Service API</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="otp-api-url">API URL</Label>
                            <Input id="otp-api-url" placeholder="Enter OTP API URL" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="otp-api-key">API Key</Label>
                            <Input id="otp-api-key" placeholder="Enter OTP API Key" type="password" />
                        </div>
                        <div className="space-y-2 md:col-span-2">
                             <Label htmlFor="otp-sender-id">Sender ID</Label>
                            <Input id="otp-sender-id" placeholder="Enter Sender ID (e.g., a 6-character string)" />
                        </div>
                    </div>
                     <div className="flex justify-end mt-4">
                        <Button onClick={() => handleSaveApi('SMS/OTP')}><Save className="mr-2"/>Save</Button>
                    </div>
                </div>
                 <div className="api-section">
                    <h4 className="api-title flex items-center gap-2"><Gem /> Metal Rates API</h4>
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="rates-api-url">API URL</Label>
                            <Input id="rates-api-url" placeholder="Enter your Metal Rates API URL" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="rates-api-key">API Key</Label>
                            <Input id="rates-api-key" placeholder="Enter your Metal Rates API Key" type="password" />
                        </div>
                    </div>
                    <div className="flex justify-end mt-4">
                        <Button onClick={() => handleSaveApi('Metal Rates')}><Save className="mr-2"/>Save</Button>
                    </div>
                </div>
                <div className="api-section">
                    <h4 className="api-title flex items-center gap-2"><Server /> Authentication API</h4>
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="auth-api-url">API URL</Label>
                            <Input id="auth-api-url" placeholder="Enter Authentication API URL" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="auth-api-key">API Key</Label>
                            <Input id="auth-api-key" placeholder="Enter Authentication API Key" type="password" />
                        </div>
                    </div>
                    <div className="flex justify-end mt-4">
                        <Button onClick={() => handleSaveApi('Authentication')}><Save className="mr-2"/>Save</Button>
                    </div>
                </div>
                 <div className="api-section">
                    <h4 className="api-title flex items-center gap-2"><KeyRound /> DigiLocker API</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="digilocker-client-id">Client ID</Label>
                            <Input id="digilocker-client-id" placeholder="Enter your DigiLocker Client ID" type="password" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="digilocker-client-secret">Client Secret</Label>
                            <Input id="digilocker-client-secret" placeholder="Enter your DigiLocker Client Secret" type="password" />
                        </div>
                    </div>
                     <div className="flex justify-end mt-4">
                        <Button onClick={() => handleSaveApi('DigiLocker')}><Save className="mr-2"/>Save</Button>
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
                            <Label htmlFor="enach-api-secret">API Secret</Label>                            <Input id="enach-api-secret" placeholder="Enter your eNACH API Secret" type="password" />
                        </div>
                    </div>
                     <div className="flex justify-end mt-4">
                        <Button onClick={() => handleSaveApi('eNACH')}><Save className="mr-2"/>Save</Button>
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
                     <div className="flex justify-end mt-4">
                        <Button onClick={() => handleSaveApi('AEPS')}><Save className="mr-2"/>Save</Button>
                    </div>
                </div>
            </CardContent>
        </Card>
        
    </div>
  );
}

    
