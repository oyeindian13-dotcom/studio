
export const roles = ['Admin', 'Manager', 'Employee', 'Customer'];

export const permissionsMap = {
  viewDashboard: 'Dashboard',
  manageBilling: 'Billing',
  manageCalculator: 'Calculator',
  manageInventory: 'Inventory',
  manageLoans: 'LoanBook',
  manageKhata: 'Khatabook',
  viewReports: 'Reports',
  managePayments: 'Payments',
  verifyDocuments: 'Verify Document',
  manageSettings: 'Settings',
  managePermissions: 'Permissions',
};

export type Permission = keyof typeof permissionsMap;

export const permissions: { id: Permission; label: string }[] = Object.entries(permissionsMap).map(([id, label]) => ({ id: id as Permission, label }));

export const initialPermissionsState: Record<string, Record<Permission, boolean>> = {
  Admin: {
    viewDashboard: true,
    manageBilling: true,
    manageCalculator: true,
    manageInventory: true,
    manageLoans: true,
    manageKhata: true,
    viewReports: true,
    managePayments: true,
    verifyDocuments: true,
    manageSettings: true,
    managePermissions: true,
  },
  Manager: {
    viewDashboard: true,
    manageBilling: true,
    manageCalculator: true,
    manageInventory: true,
    manageLoans: true,
    manageKhata: true,
    viewReports: true,
    managePayments: true,
    verifyDocuments: true,
    manageSettings: false,
    managePermissions: false,
  },
  Employee: {
    viewDashboard: true,
    manageBilling: true,
    manageCalculator: true,
    manageInventory: false,
    manageLoans: false,
    manageKhata: true,
    viewReports: false,
    managePayments: true,
    verifyDocuments: false,
    manageSettings: false,
    managePermissions: false,
  },
  Customer: {
    viewDashboard: true,
    manageBilling: false,
    manageCalculator: false,
    manageInventory: false,
    manageLoans: false,
    manageKhata: false,
    viewReports: false,
    managePayments: true,
    verifyDocuments: false,
    manageSettings: false,
    managePermissions: false,
  },
};
