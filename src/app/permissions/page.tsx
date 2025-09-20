"use client";

import * as React from 'react';
import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from '@/components/ui/button';
import { Save, ShieldCheck } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { roles, initialPermissionsState, type Permission, features, FeatureId } from '@/lib/permissions';

type Role = keyof typeof initialPermissionsState;

export default function PermissionsPage() {
    const [rolePermissions, setRolePermissions] = useState(initialPermissionsState);
    const { toast } = useToast();

    const handlePermissionChange = (role: Role, permissionId: Permission) => {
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
        console.log("Saving permissions:", rolePermissions);
        toast({
            title: "Permissions Saved",
            description: "User role permissions have been updated successfully.",
        });
    }

    const getPermissionId = (featureId: FeatureId, action: 'view' | 'edit'): Permission => {
        return `${action}${featureId.charAt(0).toUpperCase() + featureId.slice(1)}` as Permission;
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
                                <TableHead rowSpan={2} className="font-bold min-w-[150px] align-bottom pb-3">Permission</TableHead>
                                {roles.map(role => (
                                    <TableHead key={role} colSpan={2} className="text-center font-bold">{role}</TableHead>
                                ))}
                            </TableRow>
                             <TableRow>
                                {roles.map(role => (
                                    <React.Fragment key={role}>
                                        <TableHead className="text-center">View</TableHead>
                                        <TableHead className="text-center">Edit</TableHead>
                                    </React.Fragment>
                                ))}
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {features.map(feature => (
                                <TableRow key={feature.id}>
                                    <TableCell className="font-medium">{feature.label}</TableCell>
                                    {roles.map(role => {
                                       const viewPermissionId = getPermissionId(feature.id, 'view');
                                       const editPermissionId = getPermissionId(feature.id, 'edit');
                                       return (
                                        <React.Fragment key={role}>
                                            <TableCell className="text-center">
                                                <Checkbox
                                                    checked={rolePermissions[role as Role][viewPermissionId]}
                                                    onCheckedChange={() => handlePermissionChange(role as Role, viewPermissionId)}
                                                    disabled={role === 'Admin'}
                                                    aria-label={`${role} View ${feature.label}`}
                                                />
                                            </TableCell>
                                             <TableCell className="text-center">
                                                <Checkbox
                                                    checked={rolePermissions[role as Role][editPermissionId]}
                                                    onCheckedChange={() => handlePermissionChange(role as Role, editPermissionId)}
                                                    disabled={role === 'Admin'}
                                                    aria-label={`${role} Edit ${feature.label}`}
                                                />
                                            </TableCell>
                                        </React.Fragment>
                                       )
                                    })}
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
