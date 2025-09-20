import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";

export default function SettingsPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Settings</CardTitle>
        <CardDescription>Manage application settings.</CardDescription>
      </CardHeader>
      <CardContent>
        <p>Settings module content will be here.</p>
      </CardContent>
    </Card>
  );
}
