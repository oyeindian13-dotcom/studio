
export const roles = ['Admin', 'Manager', 'Employee', 'Customer'];

export const features = [
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'billing', label: 'Billing' },
  { id: 'calculator', label: 'Calculator' },
  { id: 'inventory', label: 'Inventory' },
  { id: 'loanbook', label: 'LoanBook' },
  { id: 'khatabook', label: 'Khatabook' },
  { id: 'reports', label: 'Reports' },
  { id: 'payment', label: 'Payments' },
  { id: 'verify', label: 'Verify Document' },
  { id: 'aiAssistant', label: 'AI Assistant' },
  { id: 'settings', label: 'Settings' },
  { id: 'permissions', label: 'Permissions' },
  { id: 'users', label: 'Users' },
];

export type Action = 'view' | 'edit';
export type FeatureId = typeof features[number]['id'];
export type Permission = `${Action}${Capitalize<FeatureId>}`;

function capitalize<T extends string>(s: T): Capitalize<T> {
  return (s.charAt(0).toUpperCase() + s.slice(1)) as Capitalize<T>;
}

export const permissionsMap: Record<Permission, string> = {} as any;
export const allPermissions: { id: Permission; label: string; feature: FeatureId; action: Action }[] = [];

features.forEach(feature => {
  const viewPermission: Permission = `view${capitalize(feature.id)}`;
  const editPermission: Permission = `edit${capitalize(feature.id)}`;

  permissionsMap[viewPermission] = `View ${feature.label}`;
  permissionsMap[editPermission] = `Edit ${feature.label}`;

  allPermissions.push({ id: viewPermission, label: `View ${feature.label}`, feature: feature.id, action: 'view' });
  allPermissions.push({ id: editPermission, label: `Edit ${feature.label}`, feature: feature.id, action: 'edit' });
});


export const initialPermissionsState: Record<string, Record<Permission, boolean>> = {
  Admin: Object.keys(permissionsMap).reduce((acc, key) => ({ ...acc, [key]: true }), {}),
  Manager: {
    viewDashboard: true, editDashboard: true,
    viewBilling: true, editBilling: true,
    viewCalculator: true, editCalculator: true,
    viewInventory: true, editInventory: true,
    viewLoanbook: true, editLoanbook: true,
    viewKhatabook: true, editKhatabook: true,
    viewReports: true, editReports: false,
    viewPayment: true, editPayment: true,
    viewVerify: true, editVerify: true,
    viewAiAssistant: true, editAiAssistant: true,
    viewSettings: true, editSettings: false,
    viewPermissions: false, editPermissions: false,
    viewUsers: true, editUsers: true,
  },
  Employee: {
    viewDashboard: true, editDashboard: false,
    viewBilling: true, editBilling: true,
    viewCalculator: true, editCalculator: true,
    viewInventory: true, editInventory: true,
    viewLoanbook: false, editLoanbook: false,
    viewKhatabook: true, editKhatabook: true,
    viewReports: false, editReports: false,
    viewPayment: true, editPayment: false,
    viewVerify: false, editVerify: false,
    viewAiAssistant: true, editAiAssistant: false,
    viewSettings: false, editSettings: false,
    viewPermissions: false, editPermissions: false,
    viewUsers: false, editUsers: false,
  },
  Customer: {
    viewDashboard: true, editDashboard: false,
    viewBilling: false, editBilling: false,
    viewCalculator: false, editCalculator: false,
    viewInventory: true, editInventory: false,
    viewLoanbook: false, editLoanbook: false,
    viewKhatabook: false, editKhatabook: false,
    viewReports: false, editReports: false,
    viewPayment: true, editPayment: false,
    viewVerify: false, editVerify: false,
    viewAiAssistant: false, editAiAssistant: false,
    viewSettings: false, editSettings: false,
    viewPermissions: false, editPermissions: false,
    viewUsers: false, editUsers: false,
  },
};
