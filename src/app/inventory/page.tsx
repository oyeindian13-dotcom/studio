"use client";

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { Card, CardContent } from "@/components/ui/card";
import { Button } from '@/components/ui/button';
import { inventoryItems as initialItems, type InventoryItem } from '@/lib/data';
import { PlusCircle, Image as ImageIcon, X, Weight, Gem } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogClose } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

// In a real app, you would fetch this from your auth context
const useUser = () => ({ user: { role: 'Admin' } });

// Placeholder rates, in a real app these would come from an API
const LIVE_GOLD_RATE_PER_10G = 72500;
const LIVE_SILVER_RATE_PER_KG = 91000;

const goldRatePerGram = LIVE_GOLD_RATE_PER_10G / 10;
const silverRatePerGram = LIVE_SILVER_RATE_PER_KG / 1000;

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
  const [newItemMetal, setNewItemMetal] = useState<'gold' | 'silver' | ''>('');
  const [newItemWeight, setNewItemWeight] = useState('');
  const [calculatedPrice, setCalculatedPrice] = useState(0);
  const [newItemImage, setNewItemImage] = useState<File | null>(null);
  const [newItemImagePreview, setNewItemImagePreview] = useState<string | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  useEffect(() => {
    const weight = parseFloat(newItemWeight);
    if (!newItemMetal || !weight || weight <= 0) {
      setCalculatedPrice(0);
      return;
    }

    let price = 0;
    if (newItemMetal === 'gold') {
      price = weight * goldRatePerGram;
    } else if (newItemMetal === 'silver') {
      price = weight * silverRatePerGram;
    }
    setCalculatedPrice(price);

  }, [newItemMetal, newItemWeight]);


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
    setNewItemMetal('');
    setNewItemWeight('');
    setCalculatedPrice(0);
    setNewItemImage(null);
    if (newItemImagePreview) {
      URL.revokeObjectURL(newItemImagePreview);
    }
    setNewItemImagePreview(null);
  };

  const handleAddItem = () => {
    if (!newItemName || !newItemMetal || !newItemWeight || !newItemImage || !newItemImagePreview) {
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
      price: calculatedPrice,
      imageUrl: newItemImagePreview, // Using preview URL for local display
      imageHint: `${newItemName.split(' ').slice(0, 2).join(' ')}`,
      weight: parseFloat(newItemWeight),
      metal: newItemMetal,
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
                 <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label htmlFor="item-metal"><Gem className="inline-block mr-1 h-4 w-4" />Metal Type</Label>
                        <Select value={newItemMetal} onValueChange={(value) => setNewItemMetal(value as 'gold' | 'silver' | '')}>
                            <SelectTrigger id="item-metal">
                                <SelectValue placeholder="Select Metal" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="gold">Gold</SelectItem>
                                <SelectItem value="silver">Silver</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="item-weight"><Weight className="inline-block mr-1 h-4 w-4" />Weight (grams)</Label>
                        <Input id="item-weight" type="number" value={newItemWeight} onChange={(e) => setNewItemWeight(e.target.value)} placeholder="e.g., 10.5" />
                    </div>
                 </div>
                 <div className="space-y-2">
                    <Label>Calculated Price</Label>
                    <div className="flex h-10 w-full items-center rounded-md border border-input bg-muted px-3 py-2 text-sm">
                        Rs {calculatedPrice.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </div>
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
                 {item.weight && item.metal && (
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span className="font-medium capitalize flex items-center gap-1"><Gem className="h-3 w-3" /> {item.metal}</span>
                    <span className="font-medium flex items-center gap-1"><Weight className="h-3 w-3" /> {item.weight}g</span>
                  </div>
                )}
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

    