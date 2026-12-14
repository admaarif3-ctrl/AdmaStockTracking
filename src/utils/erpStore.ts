import {
  Branch,
  DraftItem,
  EmployeePermissions,
  ReportCategory,
  ReportLineItem,
  SubmittedReport,
  WallpaperPreset,
} from '../types/erp';

export const BRANCHES: Branch[] = ['Dammam', 'Qaseem', 'Tabuk', 'Riyadh'];
export const CATEGORIES: ReportCategory[] = ['Expired', 'Damaged', 'Near Expiry'];

export const DEFAULT_EMPLOYEE_PERMISSIONS: EmployeePermissions = {
  viewDashboard: true,
  createEntries: true,
  viewReports: true,
  exportExcel: false,
};

export const ADMIN_PERMISSIONS: EmployeePermissions = {
  viewDashboard: true,
  createEntries: false,
  viewReports: true,
  exportExcel: true,
};

const WALLPAPER_KEY = 'adma_erp_wallpaper_v1';
const WALLPAPER_PAUSED_KEY = 'adma_erp_wallpaper_paused_v1';

export function formatSAR(n: number | undefined | null): string {
  return Number(n || 0).toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export function formatQty(n: number | undefined | null): string {
  const formatted = formatSAR(n);
  return formatted.replace(/\.00$/, '');
}

export function todayISO(): string {
  return new Date().toISOString().slice(0, 10);
}

export function getReportMonth(r: Pick<SubmittedReport, 'submittedAt'>): string {
  const d = new Date(r.submittedAt);
  if (Number.isNaN(d.getTime())) return '';
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
}

export function formatMonthName(m: string): string {
  if (!m) return 'All months';
  const d = new Date(`${m}-15T00:00:00`);
  if (Number.isNaN(d.getTime())) return m;
  return d.toLocaleString('en-US', { month: 'long', year: 'numeric' });
}

export function calcCartonEquivalent(item: { ctn: number; loose: number; pack: number | null }): number {
  return item.pack ? item.ctn + item.loose / item.pack : item.ctn;
}

export function calcLineCost(item: {
  ctn: number;
  loose: number;
  pack: number | null;
  cost: number;
}): number {
  return calcCartonEquivalent(item) * item.cost;
}

export function loadWallpaperPref(): { preset: WallpaperPreset; paused: boolean } {
  try {
    const preset = (localStorage.getItem(WALLPAPER_KEY) as WallpaperPreset) || 'emerald-mesh';
    const paused = localStorage.getItem(WALLPAPER_PAUSED_KEY) === '1';
    return {
      preset: preset === 'obsidian-aurora' ? 'obsidian-aurora' : 'emerald-mesh',
      paused,
    };
  } catch {
    return { preset: 'emerald-mesh', paused: false };
  }
}

export function saveWallpaperPref(preset: WallpaperPreset, paused: boolean): void {
  try {
    localStorage.setItem(WALLPAPER_KEY, preset);
    localStorage.setItem(WALLPAPER_PAUSED_KEY, paused ? '1' : '0');
  } catch {
    // ignore storage errors
  }
}

export function summarizeItems(items: Array<DraftItem | ReportLineItem>) {
  const summary = {
    Expired: 0,
    Damaged: 0,
    'Near Expiry': 0,
    cost: 0,
    totalCtn: 0,
  };
  for (const item of items) {
    const eq = calcCartonEquivalent(item);
    const cost = calcLineCost(item);
    summary[item.category] = (summary[item.category] || 0) + eq;
    summary.cost += cost;
    summary.totalCtn += eq;
  }
  return summary;
}
