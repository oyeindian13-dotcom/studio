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
import { initialPermissionsState, type Permission } from '@/lib/permissions';

const allMenuItems = [
  { href: '/', label: 'Dashboard', icon: LayoutDashboard, permission: 'viewDashboard' as Permission },
  { href: '/billing', label: 'Billing', icon: Receipt, permission: 'manageBilling' as Permission },
  { href: '/calculator', label: 'Calculator', icon: Calculator, permission: 'manageCalculator' as Permission },
  { href: '/inventory', label: 'Inventory', icon: Boxes, permission: 'manageInventory' as Permission },
  { href: '/loanbook', label: 'LoanBook', icon: BookCopy, permission: 'manageLoans' as Permission },
  { href: '/khatabook', label: 'Khatabook', icon: BookUser, permission: 'manageKhata' as Permission },
  { href: '/reports', label: 'Reports', icon: BarChart2, permission: 'viewReports' as Permission },
  { href: '/payment', label: 'Payments', icon: CreditCard, permission: 'managePayments' as Permission },
  { href: '/verify', label: 'Verify Document', icon: FileQuestion, permission: 'verifyDocuments' as Permission },
  { href: '/settings', label: 'Settings', icon: Settings, permission: 'manageSettings' as Permission },
  { href: '/permissions', label: 'Permissions', icon: ShieldCheck, permission: 'managePermissions' as Permission },
];

export function MainNav({ userRole }: { userRole: string }) {
  const pathname = usePathname();

  const userPermissions = initialPermissionsState[userRole] || initialPermissionsState['Customer'];

  const menuItems = allMenuItems.filter(item => userPermissions[item.permission]);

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
