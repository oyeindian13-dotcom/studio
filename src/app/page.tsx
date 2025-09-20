import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Gem } from "lucide-react";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
       <div className="flex items-center justify-between">
        <h1 className="text-3xl font-headline font-bold">
          Welcome to Aman Jewellers
        </h1>
      </div>
      <Card className="max-w-2xl">
        <CardHeader className="flex flex-row items-center gap-4">
          <Gem className="w-12 h-12 text-primary" />
          <div>
            <CardTitle className="font-headline text-2xl">Jewellery Management Suite</CardTitle>
            <CardDescription>
              Use the sidebar to navigate to different modules like Billing, Inventory, and LoanBook.
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent>
          <p>This is your central hub for managing all aspects of your jewellery business. Select a module from the left to get started.</p>
        </CardContent>
      </Card>
    </div>
  );
}
