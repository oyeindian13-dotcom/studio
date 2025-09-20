"use client";

import { usePathname } from 'next/navigation';
import {
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar';
import { LayoutDashboard, Receipt, Boxes, BookCopy, BookUser, BarChart2, Settings, CreditCard, Calculator, FileQuestion, ShieldCheck, Wand2, Users } from 'lucide-react';
import Link from 'next/link';
import { initialPermissionsState, type Permission, features, FeatureId } from '@/lib/permissions';

type MenuItem = {
  href: string;
  label: string;
  icon: React.ElementType;
  featureId: FeatureId;
};

const allMenuItems: MenuItem[] = [
  { href: '/', label: 'Dashboard', icon: LayoutDashboard, featureId: 'dashboard' },
  { href: '/billing', label: 'Billing', icon: Receipt, featureId: 'billing' },
  { href: '/calculator', label: 'Calculator', icon: Calculator, featureId: 'calculator' },
  { href: '/inventory', label: 'Inventory', icon: Boxes, featureId: 'inventory' },
  { href: '/loanbook', label: 'LoanBook', icon: BookCopy, featureId: 'loanbook' },
  { href: '/khatabook', label: 'Khatabook', icon: BookUser, featureId: 'khatabook' },
  { href: '/reports', label: 'Reports', icon: BarChart2, featureId: 'reports' },
  { href: '/payment', label: 'Payments', icon: CreditCard, featureId: 'payment' },
  { href: '/verify', label: 'Verify Document', icon: FileQuestion, featureId: 'verify' },
  { href: '/ai-assistant', label: 'AI Assistant', icon: Wand2, featureId: 'aiAssistant' },
  { href: '/users', label: 'Users', icon: Users, featureId: 'users' },
  { href: '/settings', label: 'Settings', icon: Settings, featureId: 'settings' },
  { href: '/permissions', label: 'Permissions', icon: ShieldCheck, featureId: 'permissions' },
];

export function MainNav({ userRole }: { userRole: string }) {
  const pathname = usePathname();

  const userPermissions = initialPermissionsState[userRole] || initialPermissionsState['Customer'];

  const menuItems = allMenuItems.filter(item => {
    const viewPermission = `view${item.featureId.charAt(0).toUpperCase() + item.featureId.slice(1)}` as Permission;
    return userPermissions[viewPermission];
  });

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
