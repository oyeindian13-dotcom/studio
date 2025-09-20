"use client";

import { useState } from 'react';
import Image from 'next/image';
import { Card, CardContent } from "@/components/ui/card";
import { Button } from '@/components/ui/button';
import { inventoryItems as initialItems, type InventoryItem } from '@/lib/data';
import { PlusCircle, Image as ImageIcon, X } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogClose } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';

// In a real app, you would fetch this from your auth context
const useUser = () => ({ user: { role: 'Admin' } });

export default function InventoryPage() {
  const [items, setItems] = useState<InventoryItem[]>(initialItems);
  const { user } = useUser();
  const { toast } = useToast();
  
  // A simple check based on a mock user role.
  // In a real app, you'd use the permissions from `src/lib/permissions.ts`
  const canEditInventory = user.role === 'Admin' || user.role === 'Manager' || user.role === 'Employee';

  // State for the new item form
  const [newItemName, setNewItemName] = useState('');
  const [newItemDescription, setNewItemDescription] = useState('');
  const [newItemPrice, setNewItemPrice] = useState('');
  const [newItemImage, setNewItemImage] = useState<File | null>(null);
  const [newItemImagePreview, setNewItemImagePreview] = useState<string | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setNewItemImage(file);
      setNewItemImagePreview(URL.createObjectURL(file));
    }
  };

  const resetForm = () => {
    setNewItemName('');
    setNewItemDescription('');
    setNewItemPrice('');
    setNewItemImage(null);
    if (newItemImagePreview) {
      URL.revokeObjectURL(newItemImagePreview);
    }
    setNewItemImagePreview(null);
  };

  const handleAddItem = () => {
    if (!newItemName || !newItemPrice || !newItemImage || !newItemImagePreview) {
      toast({
        variant: 'destructive',
        title: 'Validation Error',
        description: 'Please fill out all required fields and upload an image.',
      });
      return;
    }

    const newItem: InventoryItem = {
      id: `item-${Date.now()}`,
      name: newItemName,
      description: newItemDescription,
      price: parseFloat(newItemPrice),
      imageUrl: newItemImagePreview, // Using preview URL for local display
      imageHint: `${newItemName.split(' ').slice(0, 2).join(' ')}`,
    };

    setItems(prevItems => [newItem, ...prevItems]);
    toast({
      title: 'Item Added',
      description: `"${newItemName}" has been added to the inventory.`,
    });
    setIsDialogOpen(false);
  };
  
  // When dialog closes, reset the form
  const handleOpenChange = (open: boolean) => {
    if (!open) {
      resetForm();
    }
    setIsDialogOpen(open);
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-headline font-bold">
          Product Inventory
        </h1>
        {canEditInventory && (
          <Dialog open={isDialogOpen} onOpenChange={handleOpenChange}>
            <DialogTrigger asChild>
              <Button>
                <PlusCircle className="mr-2 h-5 w-5" />
                Add New Item
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle>Add New Inventory Item</DialogTitle>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="item-name">Item Name</Label>
                  <Input id="item-name" value={newItemName} onChange={(e) => setNewItemName(e.target.value)} placeholder="e.g., Gold Necklace" />
                </div>
                 <div className="space-y-2">
                  <Label htmlFor="item-description">Description</Label>
                  <Textarea id="item-description" value={newItemDescription} onChange={(e) => setNewItemDescription(e.target.value)} placeholder="e.g., 22K gold, antique design" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="item-price">Price (Rs)</Label>
                  <Input id="item-price" type="number" value={newItemPrice} onChange={(e) => setNewItemPrice(e.target.value)} placeholder="e.g., 50000" />
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="item-image">Item Image</Label>
                    <Input id="item-image" type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
                    {newItemImagePreview ? (
                        <div className="relative group">
                            <Image src={newItemImagePreview} alt="Preview" width={100} height={100} className="rounded-md object-cover w-full h-auto max-h-48"/>
                            <Button variant="destructive" size="icon" className="absolute top-2 right-2 h-6 w-6 opacity-0 group-hover:opacity-100" onClick={() => {
                                setNewItemImage(null);
                                if (newItemImagePreview) {
                                  URL.revokeObjectURL(newItemImagePreview);
                                }
                                setNewItemImagePreview(null);
                            }}>
                                <X className="h-4 w-4" />
                            </Button>
                        </div>
                    ) : (
                        <Button variant="outline" asChild>
                           <label htmlFor="item-image" className="cursor-pointer">
                                <ImageIcon className="mr-2"/> Upload Image
                           </label>
                        </Button>
                    )}
                </div>
              </div>
              <DialogFooter>
                <DialogClose asChild>
                    <Button variant="outline">Cancel</Button>
                </DialogClose>
                <Button onClick={handleAddItem}>Save Item</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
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
