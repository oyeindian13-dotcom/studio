"use client";

import * as React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from '@/components/ui/badge';
import { users as initialUsers, type User } from '@/lib/data';
import { cn } from '@/lib/utils';
import { MoreHorizontal, UserPlus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

const roleColors: Record<User['role'], string> = {
    Admin: 'bg-red-500/10 text-red-500 dark:bg-red-500/20',
    Manager: 'bg-blue-500/10 text-blue-500 dark:bg-blue-500/20',
    Employee: 'bg-green-500/10 text-green-500 dark:bg-green-500/20',
    Customer: 'bg-gray-500/10 text-gray-500 dark:bg-gray-500/20',
};

const statusColors: Record<User['status'], string> = {
    Active: 'text-green-500',
    Inactive: 'text-gray-500',
}

export default function UsersPage() {
    const [users, setUsers] = React.useState<User[]>(initialUsers);

    return (
        <div className="space-y-6">
            <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                    <div>
                        <CardTitle className="text-2xl font-headline">User Management</CardTitle>
                        <CardDescription>View and manage all users in the system.</CardDescription>
                    </div>
                     <Button>
                        <UserPlus className="mr-2 h-5 w-5" />
                        Add New User
                    </Button>
                </CardHeader>
                <CardContent>
                    <div className="overflow-x-auto">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Name</TableHead>
                                    <TableHead>Role</TableHead>
                                    <TableHead>Contact</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead className="text-right">Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {users.map(user => (
                                    <TableRow key={user.id}>
                                        <TableCell className="font-medium">{user.name}</TableCell>
                                        <TableCell>
                                            <Badge className={cn("border-none", roleColors[user.role])}>
                                                {user.role}
                                            </Badge>
                                        </TableCell>
                                        <TableCell>
                                            <div className="flex flex-col">
                                                <span>{user.email}</span>
                                                <span className="text-muted-foreground text-xs">{user.mobile}</span>
                                            </div>
                                        </TableCell>
                                        <TableCell>
                                            <div className="flex items-center gap-2">
                                                <span className={cn('h-2 w-2 rounded-full', user.status === 'Active' ? 'bg-green-500' : 'bg-gray-500')}></span>
                                                <span className={cn(statusColors[user.status])}>{user.status}</span>
                                            </div>
                                        </TableCell>
                                        <TableCell className="text-right">
                                             <DropdownMenu>
                                                <DropdownMenuTrigger asChild>
                                                <Button aria-haspopup="true" size="icon" variant="ghost">
                                                    <MoreHorizontal className="h-4 w-4" />
                                                    <span className="sr-only">Toggle menu</span>
                                                </Button>
                                                </DropdownMenuTrigger>
                                                <DropdownMenuContent align="end">
                                                <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                                <DropdownMenuItem>Edit Details</DropdownMenuItem>
                                                <DropdownMenuItem>Change Role</DropdownMenuItem>
                                                <DropdownMenuItem className="text-destructive focus:text-destructive">
                                                    Deactivate User
                                                </DropdownMenuItem>
                                                </DropdownMenuContent>
                                            </DropdownMenu>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}
