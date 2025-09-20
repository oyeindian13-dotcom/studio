import DashboardClient from "@/components/dashboard-client";
import { loans } from "@/lib/data";

// This is a placeholder for a real auth check.
// In a real app, you'd get the user from a session or token.
const getCurrentUser = () => {
  // To test different roles, change this value to 'customer' or 'lender'
  // For a customer, you can also specify their name to filter loans.
  return { role: 'lender', name: 'Lender' };
  // return { role: 'customer', name: 'Alice Johnson' };
};


export default function DashboardPage() {
  const user = getCurrentUser();

  const userLoans = user.role === 'customer'
    ? loans.filter(loan => loan.applicantName === user.name)
    : loans;

  return <DashboardClient loans={userLoans} userRole={user.role} />;
}
