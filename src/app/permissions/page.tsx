"use client";

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from '@/components/ui/button';
import { Save, ShieldCheck } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const roles = ['Admin', 'Manager', 'Employee', 'Customer'];
const permissions = [
  { id: 'viewDashboard', label: 'View Dashboard' },
  { id: 'manageBilling', label: 'Manage Billing' },
  { id: 'manageInventory', label: 'Manage Inventory' },
  { id: 'manageLoans', label: 'Manage Loans' },
  { id: 'manageKhata', label: 'Manage Khatabook' },
  { id: 'viewReports', label: 'View Reports' },
  { id: 'managePayments', label: 'Manage Payments' },
  { id: 'manageSettings', label: 'Manage Settings' },
  { id: 'managePermissions', label: 'Manage Permissions' },
];

const initialPermissionsState = {
  Admin: {
    viewDashboard: true,
    manageBilling: true,
    manageInventory: true,
    manageLoans: true,
    manageKhata: true,
    viewReports: true,
    managePayments: true,
    manageSettings: true,
    managePermissions: true,
  },
  Manager: {
    viewDashboard: true,
    manageBilling: true,
    manageInventory: true,
    manageLoans: true,
    manageKhata: true,
    viewReports: true,
    managePayments: true,
    manageSettings: false,
    managePermissions: false,
  },
  Employee: {
    viewDashboard: true,
    manageBilling: true,
    manageInventory: false,
    manageLoans: false,
    manageKhata: true,
    viewReports: false,
    managePayments: true,
    manageSettings: false,
    managePermissions: false,
  },
  Customer: {
    viewDashboard: true,
    manageBilling: false,
    manageInventory: false,
    manageLoans: false,
    manageKhata: false,
    viewReports: false,
    managePayments: true,
    manageSettings: false,
    managePermissions: false,
  },
};

type Role = keyof typeof initialPermissionsState;
type Permission = keyof typeof initialPermissionsState.Admin;


export default function PermissionsPage() {
    const [rolePermissions, setRolePermissions] = useState(initialPermissionsState);
    const { toast } = useToast();

    const handlePermissionChange = (role: Role, permissionId: Permission) => {
        // Admin permissions cannot be changed
        if (role === 'Admin') {
            toast({
                variant: 'destructive',
                title: "Permission Denied",
                description: "Admin permissions cannot be modified.",
            });
            return;
        }

        setRolePermissions(prev => ({
            ...prev,
            [role]: {
                ...prev[role],
                [permissionId]: !prev[role][permissionId],
            },
        }));
    };

    const handleSaveChanges = () => {
        // In a real app, you would save this to your backend.
        console.log("Saving permissions:", rolePermissions);
        toast({
            title: "Permissions Saved",
            description: "User role permissions have been updated successfully.",
        });
    }

  return (
    <div className="container-settings-page space-y-8">
        <Card>
            <CardHeader>
                <div className="flex items-center gap-4">
                    <ShieldCheck className="w-10 h-10 text-primary" />
                    <div>
                        <CardTitle className="text-2xl font-headline">Role & Permission Management</CardTitle>
                        <CardDescription>Define what users can see and do within the application.</CardDescription>
                    </div>
                </div>
            </CardHeader>
            <CardContent>
                <div className="overflow-x-auto">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead className="font-bold min-w-[150px]">Permission</TableHead>
                                {roles.map(role => (
                                    <TableHead key={role} className="text-center font-bold">{role}</TableHead>
                                ))}
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {permissions.map(permission => (
                                <TableRow key={permission.id}>
                                    <TableCell className="font-medium">{permission.label}</TableCell>
                                    {roles.map(role => (
                                        <TableCell key={role} className="text-center">
                                            <Checkbox
                                                checked={rolePermissions[role as Role][permission.id as Permission]}
                                                onCheckedChange={() => handlePermissionChange(role as Role, permission.id as Permission)}
                                                disabled={role === 'Admin'}
                                                aria-label={`${role} ${permission.label}`}
                                            />
                                        </TableCell>
                                    ))}
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>
                <div className="flex justify-end mt-6">
                    <Button onClick={handleSaveChanges}>
                        <Save className="mr-2" />
                        Save Changes
                    </Button>
                </div>
            </CardContent>
        </Card>
    </div>
  );
}
