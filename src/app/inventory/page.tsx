import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";

export default function InventoryPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Inventory</CardTitle>
        <CardDescription>Manage your product inventory.</CardDescription>
      </CardHeader>
      <CardContent>
        <p>Inventory management content will be here.</p>
      </CardContent>
    </Card>
  );
}
