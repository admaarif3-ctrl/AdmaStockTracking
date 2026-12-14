export type Branch = 'Dammam' | 'Qaseem' | 'Tabuk' | 'Riyadh';

export type UserRole = 'admin' | 'branch';

export type ReportCategory = 'Expired' | 'Damaged' | 'Near Expiry';

export type WallpaperPreset = 'emerald-mesh' | 'obsidian-aurora';

export type PageId = 'dashboard' | 'newentry' | 'entries' | 'products' | 'exports';

export interface UserSession {
  username: string;
  role: UserRole;
  branch: Branch | 'All branches';
}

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
  createdAt: string;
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
  submittedAt: string;
  editedAt?: string;
  status: string;
  items: ReportLineItem[];
}

export interface ErpDatabase {
  drafts: Record<string, DraftItem>;
  reports: Record<string, SubmittedReport>;
}
