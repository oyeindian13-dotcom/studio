
"use client";

import type { Metadata } from 'next';
import './globals.css';
import { SidebarProvider, Sidebar, SidebarInset, SidebarTrigger, SidebarHeader } from '@/components/ui/sidebar';
import { MainNav } from '@/components/main-nav';
import { Toaster } from '@/components/ui/toaster';
import { Button } from '@/components/ui/button';
import { Gem, LogOut, UserCircle } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Link from 'next/link';
import { useIdleLogout } from '@/hooks/use-idle-logout';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

// AppLayout needs to be a client component to use the useIdleLogout hook.
function AppLayout({ children }: { children: React.ReactNode }) {
  useIdleLogout(5 * 60 * 1000); // 5 minutes
  const userAvatar = PlaceHolderImages.find(p => p.id === 'user-avatar');
  const router = useRouter();
  const [user, setUser] = useState<{ role: string; name: string } | null>(null);
  const [appTitle, setAppTitle] = useState('Aman Jewellers');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const storedRole = localStorage.getItem('userRole');
    if (storedRole) {
      setUser({ role: storedRole, name: storedRole });
    } else {
      // If no role, redirect to login
      router.push('/login');
    }
    
    const storedTitle = localStorage.getItem('appTitle');
    if (storedTitle) {
      setAppTitle(storedTitle);
      document.title = storedTitle;
    }
    setIsLoading(false);
  }, [router]);

  const handleLogout = () => {
    // In a real app, you'd clear the user session here
    localStorage.removeItem('userRole');
    setUser(null);
    router.push('/login');
  };

  if (isLoading || !user) {
    return (
        <div className="flex h-screen items-center justify-center">
            {/* You can add a more sophisticated loader here */}
        </div>
    );
  }

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader className="p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-accent">
              <Gem className="text-accent-foreground" />
            </div>
            <h1 className="text-2xl font-headline font-semibold text-sidebar-primary">{appTitle}</h1>
          </div>
        </SidebarHeader>
        <MainNav userRole={user.role} />
      </Sidebar>
      <SidebarInset className="flex flex-col">
        <header className="flex h-14 items-center justify-between gap-4 border-b bg-card/50 px-4 sm:px-6">
          <div className="md:hidden">
            <SidebarTrigger />
          </div>
          <div className="flex flex-1 items-center justify-end gap-4">
            <span className="text-sm text-muted-foreground">Welcome, {user.name} ({user.role})</span>
            <Avatar>
              {userAvatar && (
                <Image
                  src={userAvatar.imageUrl}
                  alt={userAvatar.description}
                  width={40}
                  height={40}
                  data-ai-hint={userAvatar.imageHint}
                />
              )}
              <AvatarFallback>
                <UserCircle />
              </AvatarFallback>
            </Avatar>
            <Button onClick={handleLogout} variant="ghost" size="icon">
                <LogOut className="h-5 w-5" />
                <span className="sr-only">Logout</span>
            </Button>
          </div>
        </header>
        <main className="flex-1 overflow-auto p-4 sm:p-6">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  // Metadata cannot be defined in a client component, so we define it here
  // in the parent RootLayout which is a server component.
  const metadata: Metadata = {
    title: 'Aman Jewellers',
    description: 'Jewellery Management Software',
  };
  
  const pathname = usePathname();
  const [appTitle, setAppTitle] = useState('Aman Jewellers');
  
   useEffect(() => {
    const storedTitle = localStorage.getItem('appTitle');
    if (storedTitle) {
      setAppTitle(storedTitle);
    }
  }, []);

  if (pathname === '/login') {
    return (
      <html lang="en" className="dark">
        <head>
          <title>Login - {appTitle}</title>
          <link rel="preconnect" href="https://fonts.googleapis.com" />
          <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
          <link href="https://fonts.googleapis.com/css2?family=PT+Sans:ital,wght@0,400;0,700;1,400;1,700&family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap" rel="stylesheet" />
        </head>
        <body className="font-body antialiased">
            {children}
            <Toaster />
        </body>
      </html>
    )
  }

  return (
    <html lang="en" className="dark">
      <head>
        <title>{appTitle}</title>
        <meta name="description" content={String(metadata.description)} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=PT+Sans:ital,wght@0,400;0,700;1,400;1,700&family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased">
        <AppLayout>
          {children}
        </AppLayout>
        <Toaster />
      </body>
    </html>
  );
}
