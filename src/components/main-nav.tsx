"use client";

import { usePathname } from 'next/navigation';
import {
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar';
import { LayoutDashboard, Receipt, Boxes, BookCopy, BookUser, BarChart2, Settings, CreditCard, Calculator, FileQuestion, ShieldCheck } from 'lucide-react';
import Link from 'next/link';

const menuItems = [
  {
    href: '/',
    label: 'Dashboard',
    icon: LayoutDashboard,
  },
  {
    href: '/billing',
    label: 'Billing',
    icon: Receipt,
  },
    {
    href: '/calculator',
    label: 'Calculator',
    icon: Calculator,
  },
  {
    href: '/inventory',
    label: 'Inventory',
    icon: Boxes,
  },
  {
    href: '/loanbook',
    label: 'LoanBook',
    icon: BookCopy,
  },
  {
    href: '/khatabook',
    label: 'Khatabook',
    icon: BookUser,
  },
  {
    href: '/reports',
    label: 'Reports',
    icon: BarChart2,
  },
  {
    href: '/payment',
    label: 'Payments',
    icon: CreditCard,
  },
    {
    href: '/verify',
    label: 'Verify Document',
    icon: FileQuestion,
  },
  {
    href: '/settings',
    label: 'Settings',
    icon: Settings,
  },
  {
    href: '/permissions',
    label: 'Permissions',
    icon: ShieldCheck,
  }
];

export function MainNav() {
  const pathname = usePathname();

  return (
    <SidebarContent>
      <SidebarMenu>
        {menuItems.map((item) => (
          <SidebarMenuItem key={item.href}>
            <SidebarMenuButton
              asChild
              isActive={pathname === item.href}
              tooltip={item.label}
              className="text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground data-[active=true]:bg-sidebar-primary data-[active=true]:text-sidebar-primary-foreground"
            >
              <Link href={item.href}>
                <item.icon />
                <span>{item.label}</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
    </SidebarContent>
  );
}
