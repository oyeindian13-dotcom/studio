import DashboardClient from "@/components/dashboard-client";
import { loans } from "@/lib/data";

export default function DashboardPage() {
  return <DashboardClient loans={loans} />;
}
