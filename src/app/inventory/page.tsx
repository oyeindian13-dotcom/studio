"use client";

import { useState } from 'react';
import Image from 'next/image';
import { Card, CardContent } from "@/components/ui/card";
import { Button } from '@/components/ui/button';
import { inventoryItems as initialItems, type InventoryItem } from '@/lib/data';
import { PlusCircle } from 'lucide-react';

// In a real app, you would fetch this from your auth context
const useUser = () => ({ user: { role: 'Admin' } });

export default function InventoryPage() {
  const [items, setItems] = useState<InventoryItem[]>(initialItems);
  const { user } = useUser();
  
  // A simple check based on a mock user role.
  // In a real app, you'd use the permissions from `src/lib/permissions.ts`
  const canEditInventory = user.role === 'Admin' || user.role === 'Manager' || user.role === 'Employee';

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-headline font-bold">
          Product Inventory
        </h1>
        {canEditInventory && (
          <Button>
            <PlusCircle className="mr-2 h-5 w-5" />
            Add New Item
          </Button>
        )}
      </div>

      {items.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {items.map((item) => (
            <Card key={item.id} className="overflow-hidden group">
              <div className="relative aspect-square w-full overflow-hidden">
                <Image
                  src={item.imageUrl}
                  alt={item.name}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                  data-ai-hint={item.imageHint}
                />
              </div>
              <CardContent className="p-4 space-y-2">
                <h3 className="font-semibold text-lg truncate">{item.name}</h3>
                <p className="text-sm text-muted-foreground min-h-[40px]">{item.description}</p>
                <p className="text-xl font-bold text-primary">Rs {item.price.toLocaleString('en-IN')}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
         <div className="flex flex-col items-center justify-center text-center py-20 border-2 border-dashed rounded-lg">
            <h2 className="text-xl font-semibold">Your Inventory is Empty</h2>
            <p className="mt-2 text-muted-foreground">
                {canEditInventory ? "Click 'Add New Item' to start building your product catalog." : "No products are currently available in the inventory."}
            </p>
         </div>
      )}
    </div>
  );
}
