export type Branch = 'Dammam' | 'Qaseem' | 'Tabuk' | 'Riyadh';

export type UserRole = 'admin' | 'employee';

export type ReportCategory = 'Expired' | 'Damaged' | 'Near Expiry';

export type WallpaperPreset = 'emerald-mesh' | 'obsidian-aurora';

export type PageId =
  | 'dashboard'
  | 'newentry'
  | 'entries'
  | 'products'
  | 'exports'
  | 'employees'
  | 'activity'
  | 'settings';

export interface EmployeePermissions {
  viewDashboard: boolean;
  createEntries: boolean;
  viewReports: boolean;
  exportExcel: boolean;
}

export interface UserProfile {
  uid: string;
  username: string;
  authEmail: string;
  displayName: string;
  role: UserRole;
  branch: Branch | 'All branches';
  active: boolean;
  passwordResetRequired: boolean;
  permissions: EmployeePermissions;
  createdBy: string;
  createdAt?: string;
  updatedAt?: string;
}

export type UserSession = UserProfile;

export interface DraftItem {
  id: string;
  branch: Branch;
  category: ReportCategory;
  productCode: string;
  productName: string;
  cost: number;
  pack: number | null;
  unit: string;
  ctn: number;
  loose: number;
  expiry: string;
  remarks: string;
  preparedBy: string;
  createdByUid?: string;
  createdAt: string;
  updatedAt?: string;
}

export interface ReportLineItem {
  id: string;
  category: ReportCategory;
  productCode: string;
  productName: string;
  cost: number;
  pack: number | null;
  unit: string;
  ctn: number;
  loose: number;
  expiry: string;
  remarks: string;
}

export interface SubmittedReport {
  id: string;
  branch: Branch;
  preparedBy: string;
  submittedByUid?: string;
  submittedAt: string;
  editedAt?: string;
  status: string;
  items: ReportLineItem[];
  createdAt?: string;
  updatedAt?: string;
}

export interface ActivityLogEntry {
  id: string;
  actorUid: string;
  actorUsername: string;
  actorRole: UserRole;
  branch: string;
  action: string;
  target: string;
  details: string;
  createdAt: string;
}
