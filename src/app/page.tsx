
"use client";

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Gem, Coins } from "lucide-react";
import { useState, useEffect } from "react";

export default function DashboardPage() {
  // Placeholder values - in a real app, these would come from an API
  const liveGoldRate = 0;
  const liveSilverRate = 0;
  const [appTitle, setAppTitle] = useState('Aman Jewellers');

  useEffect(() => {
    const storedTitle = localStorage.getItem('appTitle');
    if (storedTitle) {
      setAppTitle(storedTitle);
    }
  }, []);

  return (
    <div className="space-y-6">
       <div className="flex items-center justify-between">
        <h1 className="text-3xl font-headline font-bold">
          Welcome to {appTitle}
        </h1>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
         <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-amber-500">Live Gold Rate</CardTitle>
                <Gem className="h-4 w-4 text-amber-500" />
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">
                    {liveGoldRate > 0 ? `Rs ${liveGoldRate.toLocaleString('en-IN')}` : 'Loading...'}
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
                    {liveSilverRate > 0 ? `Rs ${liveSilverRate.toLocaleString('en-IN')}` : 'Loading...'}
                </div>
                <p className="text-xs text-muted-foreground">per 1 kg</p>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}

    