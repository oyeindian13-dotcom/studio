import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Gem, Coins } from "lucide-react";

export default function DashboardPage() {
  // Placeholder values - in a real app, these would come from an API
  const liveGoldRate = 72500;
  const liveSilverRate = 91000;

  return (
    <div className="space-y-6">
       <div className="flex items-center justify-between">
        <h1 className="text-3xl font-headline font-bold">
          Welcome to Aman Jewellers
        </h1>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="lg:col-span-3">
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

         <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-amber-500">Live Gold Rate</CardTitle>
                <Gem className="h-4 w-4 text-amber-500" />
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">
                    Rs {liveGoldRate.toLocaleString('en-IN')}
                </div>
                <p className="text-xs text-muted-foreground">per 10 grams (24K)</p>
            </CardContent>
        </Card>

        <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-slate-400">Live Silver Rate</CardTitle>
                <Coins className="h-4 w-4 text-slate-400" />
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">
                    Rs {liveSilverRate.toLocaleString('en-IN')}
                </div>
                <p className="text-xs text-muted-foreground">per 1 kg</p>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
