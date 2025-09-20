"use client";

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetFooter,
  SheetClose,
} from '@/components/ui/sheet';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useToast } from '@/hooks/use-toast';
import { newApplicationSchema, type NewApplication } from '@/lib/schemas';
import { Gem, Scale, Upload } from 'lucide-react';

interface NewApplicationSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function NewApplicationSheet({ open, onOpenChange }: NewApplicationSheetProps) {
  const { toast } = useToast();
  const form = useForm<NewApplication>({
    resolver: zodResolver(newApplicationSchema),
    defaultValues: {
      applicantName: '',
      contactInfo: '',
      loanAmount: undefined,
      goldWeight: undefined,
      goldPurity: undefined,
    },
  });

  function onSubmit(values: NewApplication) {
    console.log(values);
    toast({
      title: 'Application Submitted',
      description: `Loan application for ${values.applicantName} has been created.`,
    });
    form.reset();
    onOpenChange(false);
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="sm:max-w-lg">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col h-full">
            <SheetHeader>
              <SheetTitle className="font-headline text-2xl">New Loan Application</SheetTitle>
              <SheetDescription>
                Enter the details for the new gold loan application.
              </SheetDescription>
            </SheetHeader>
            <ScrollArea className="flex-1 my-4 pr-6">
              <div className="space-y-6">
                <div className="space-y-4">
                    <h3 className="font-headline text-lg">Applicant Details</h3>
                    <FormField
                    control={form.control}
                    name="applicantName"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Applicant Name</FormLabel>
                        <FormControl>
                            <Input placeholder="John Doe" {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                    <FormField
                    control={form.control}
                    name="contactInfo"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Contact Info (Email or Phone)</FormLabel>
                        <FormControl>
                            <Input placeholder="john.doe@example.com" {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                    <FormField
                    control={form.control}
                    name="loanAmount"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Loan Amount Requested ($)</FormLabel>
                        <FormControl>
                            <Input type="number" placeholder="5000" {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                </div>
                <div className="space-y-4">
                    <h3 className="font-headline text-lg">Collateral Details</h3>
                    <div className="grid grid-cols-2 gap-4">
                        <FormField
                        control={form.control}
                        name="goldWeight"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel className="flex items-center gap-2"><Scale className="w-4 h-4 text-muted-foreground"/> Weight (grams)</FormLabel>
                                <FormControl>
                                    <Input type="number" placeholder="10.5" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                        />
                        <FormField
                        control={form.control}
                        name="goldPurity"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel className="flex items-center gap-2"><Gem className="w-4 h-4 text-muted-foreground"/> Purity (karat)</FormLabel>
                                <FormControl>
                                    <Input type="number" placeholder="22" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                        />
                    </div>
                     <FormItem>
                        <FormLabel>Collateral Images</FormLabel>
                         <FormControl>
                            <div className="relative flex items-center justify-center w-full p-4 border-2 border-dashed rounded-lg cursor-pointer border-input hover:border-primary/50 bg-background hover:bg-muted">
                                <div className="text-center">
                                    <Upload className="w-8 h-8 mx-auto text-muted-foreground" />
                                    <p className="mt-2 text-sm text-muted-foreground">
                                        Upload images
                                    </p>
                                </div>
                                <Input type="file" multiple className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
                            </div>
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                </div>
              </div>
            </ScrollArea>
            <SheetFooter>
              <SheetClose asChild>
                <Button type="button" variant="secondary">
                  Cancel
                </Button>
              </SheetClose>
              <Button type="submit">Create Application</Button>
            </SheetFooter>
          </form>
        </Form>
      </SheetContent>
    </Sheet>
  );
}
