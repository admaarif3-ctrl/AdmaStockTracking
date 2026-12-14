import {
  Branch,
  DraftItem,
  ErpDatabase,
  ReportCategory,
  ReportLineItem,
  SubmittedReport,
  UserRole,
  UserSession,
  WallpaperPreset,
} from '../types/erp';

export const CLOUD_URL = 'https://stockcontrol-e2107-default-rtdb.firebaseio.com';
export const BRANCHES: Branch[] = ['Dammam', 'Qaseem', 'Tabuk', 'Riyadh'];
export const CATEGORIES: ReportCategory[] = ['Expired', 'Damaged', 'Near Expiry'];

interface UserCredential {
  password: string;
  role: UserRole;
  branch: Branch | 'All branches';
}

export const USERS: Record<string, UserCredential> = {
  admin: { password: 'admin123', role: 'admin', branch: 'All branches' },
  dammam: { password: '1234', role: 'branch', branch: 'Dammam' },
  qaseem: { password: '1234', role: 'branch', branch: 'Qaseem' },
  tabuk: { password: '1234', role: 'branch', branch: 'Tabuk' },
  riyadh: { password: '1234', role: 'branch', branch: 'Riyadh' },
};

const DB_STORAGE_KEY = 'adma_db_v2';
const MIGRATED_KEY = 'adma_migrated';
const SESSION_KEY = 'adma_erp_session_v1';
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

export function authenticateUser(username: string, password: string): UserSession | null {
  const u = username.trim().toLowerCase();
  const rec = USERS[u];
  if (!rec || rec.password !== password) return null;
  return { username: u, role: rec.role, branch: rec.branch };
}

export function loadSavedSession(): UserSession | null {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as UserSession;
    if (!parsed?.username || !USERS[parsed.username]) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function saveSession(session: UserSession | null): void {
  try {
    if (session) localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    else localStorage.removeItem(SESSION_KEY);
  } catch {
    // ignore storage errors
  }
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

export function loadLocalDb(): ErpDatabase {
  try {
    const raw = localStorage.getItem(DB_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    return {
      drafts: parsed.drafts || {},
      reports: parsed.reports || {},
    };
  } catch {
    return { drafts: {}, reports: {} };
  }
}

export function persistLocalDb(db: ErpDatabase): void {
  try {
    localStorage.setItem(DB_STORAGE_KEY, JSON.stringify(db));
  } catch {
    // ignore storage errors
  }
}

async function cloudRequest<T>(method: 'GET' | 'PUT' | 'DELETE', path: string, body?: unknown): Promise<T | undefined> {
  if (!CLOUD_URL) return undefined;
  try {
    const res = await fetch(`${CLOUD_URL}/${path}.json`, {
      method,
      headers: body !== undefined ? { 'Content-Type': 'application/json' } : undefined,
      body: body === undefined ? undefined : JSON.stringify(body),
    });
    if (!res.ok) return undefined;
    return (await res.json()) as T;
  } catch {
    return undefined;
  }
}

export async function syncCloudDb(currentLocal: ErpDatabase): Promise<{ db: ErpDatabase; synced: boolean }> {
  if (!CLOUD_URL) return { db: currentLocal, synced: false };

  const firstMigration = !localStorage.getItem(MIGRATED_KEY);
  const nextDb: ErpDatabase = {
    drafts: { ...currentLocal.drafts },
    reports: { ...currentLocal.reports },
  };
  let allSucceeded = true;

  for (const collection of ['drafts', 'reports'] as const) {
    const remote = await cloudRequest<Record<string, any> | null>('GET', collection);
    if (remote === undefined) {
      allSucceeded = false;
      continue;
    }
    const merged: Record<string, any> = remote ? { ...remote } : {};
    if (firstMigration) {
      for (const id of Object.keys(currentLocal[collection] || {})) {
        if (!merged[id]) {
          merged[id] = currentLocal[collection][id];
          void cloudRequest('PUT', `${collection}/${id}`, merged[id]);
        }
      }
    }
    nextDb[collection] = merged;
  }

  if (firstMigration && allSucceeded) {
    try {
      localStorage.setItem(MIGRATED_KEY, '1');
    } catch {
      // ignore
    }
  }
  persistLocalDb(nextDb);
  return { db: nextDb, synced: allSucceeded };
}

export async function putCloudRecord(collection: 'drafts' | 'reports', record: DraftItem | SubmittedReport): Promise<void> {
  await cloudRequest('PUT', `${collection}/${record.id}`, record);
}

export async function deleteCloudRecord(collection: 'drafts' | 'reports', id: string): Promise<void> {
  await cloudRequest('DELETE', `${collection}/${id}`);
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
