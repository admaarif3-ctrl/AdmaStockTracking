import { useCallback, useEffect, useMemo, useState } from 'react';
import { Calendar, CheckCircle2, Menu, RefreshCw, XCircle } from 'lucide-react';
import { LiveWallpaper } from './components/LiveWallpaper';
import { LoginView } from './components/LoginView';
import { ErpSidebar } from './components/ErpSidebar';
import { DashboardView } from './components/DashboardView';
import { NewEntryView } from './components/NewEntryView';
import { SubmittedReportsView } from './components/SubmittedReportsView';
import { ProductMasterView } from './components/ProductMasterView';
import { ExcelExportView } from './components/ExcelExportView';
import {
  Branch,
  DraftItem,
  ErpDatabase,
  PageId,
  SubmittedReport,
  UserSession,
  WallpaperPreset,
} from './types/erp';
import {
  authenticateUser,
  deleteCloudRecord,
  formatMonthName,
  getReportMonth,
  loadLocalDb,
  loadSavedSession,
  loadWallpaperPref,
  persistLocalDb,
  putCloudRecord,
  saveSession,
  saveWallpaperPref,
  syncCloudDb,
  todayISO,
} from './utils/erpStore';

interface ToastState {
  id: number;
  message: string;
  tone: 'success' | 'error';
}

export default function App() {
  const [wallpaperPref, setWallpaperPref] = useState<{
    preset: WallpaperPreset;
    paused: boolean;
  }>(() => loadWallpaperPref());

  const [session, setSession] = useState<UserSession | null>(() => loadSavedSession());
  const [db, setDb] = useState<ErpDatabase>(() => loadLocalDb());
  const [activePage, setActivePage] = useState<PageId>('dashboard');
  const [selectedMonth, setSelectedMonth] = useState<string>(() => todayISO().slice(0, 7));
  const [entriesBranchPreFilter, setEntriesBranchPreFilter] = useState<Branch | ''>('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [toast, setToast] = useState<ToastState | null>(null);

  // Keep <html> .dark class synchronized with Obsidian Aurora theme
  useEffect(() => {
    const root = document.documentElement;
    if (wallpaperPref.preset === 'obsidian-aurora') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    saveWallpaperPref(wallpaperPref.preset, wallpaperPref.paused);
  }, [wallpaperPref]);

  const notify = useCallback((message: string, tone: 'success' | 'error' = 'success') => {
    const id = Date.now();
    setToast({ id, message, tone });
    setTimeout(() => {
      setToast((cur) => (cur?.id === id ? null : cur));
    }, 3500);
  }, []);

  const refreshCloud = useCallback(async (showFeedback = false) => {
    setSyncing(true);
    const local = loadLocalDb();
    const { db: merged, synced } = await syncCloudDb(local);
    setDb(merged);
    setSyncing(false);
    if (showFeedback) {
      notify(
        synced
          ? 'Synced latest branch reports with cloud database.'
          : 'Loaded local storage (cloud sync unreachable).',
        synced ? 'success' : 'error'
      );
    }
  }, [notify]);

  // Initial sync & periodic polling when logged in
  useEffect(() => {
    if (!session) return;
    void refreshCloud(false);

    const interval = setInterval(() => {
      const tag = document.activeElement?.tagName;
      if (tag && ['INPUT', 'SELECT', 'TEXTAREA'].includes(tag)) return;
      void refreshCloud(false);
    }, 8000);

    const onStorage = (e: StorageEvent) => {
      if (e.key === 'adma_db_v2') {
        setDb(loadLocalDb());
      }
    };
    window.addEventListener('storage', onStorage);

    return () => {
      clearInterval(interval);
      window.removeEventListener('storage', onStorage);
    };
  }, [session, refreshCloud]);

  const handleLogin = async (username: string, password: string): Promise<string | null> => {
    const user = authenticateUser(username, password);
    if (!user) return 'Incorrect login ID or password.';
    setSession(user);
    saveSession(user);
    setActivePage('dashboard');
    setEntriesBranchPreFilter('');
    const local = loadLocalDb();
    setDb(local);
    const { db: merged } = await syncCloudDb(local);
    setDb(merged);
    return null;
  };

  const handleLogout = () => {
    setSession(null);
    saveSession(null);
    setActivePage('dashboard');
    setEntriesBranchPreFilter('');
  };

  const isAdmin = session?.role === 'admin';

  // Scoped reports (all for admin, own branch for branch user)
  const scopedAllReports = useMemo(() => {
    if (!session) return [];
    return Object.values(db.reports)
      .filter((r) => isAdmin || r.branch === session.branch)
      .sort((a, b) => b.submittedAt.localeCompare(a.submittedAt));
  }, [db.reports, session, isAdmin]);

  const availableMonths = useMemo(() => {
    const set = new Set<string>([
      todayISO().slice(0, 7),
      ...(selectedMonth ? [selectedMonth] : []),
      ...scopedAllReports.map(getReportMonth).filter(Boolean),
    ]);
    return Array.from(set).sort().reverse();
  }, [scopedAllReports, selectedMonth]);

  const scopedMonthReports = useMemo(() => {
    if (!selectedMonth) return scopedAllReports;
    return scopedAllReports.filter((r) => getReportMonth(r) === selectedMonth);
  }, [scopedAllReports, selectedMonth]);

  const myDraftItems = useMemo(() => {
    if (!session || isAdmin) return [];
    return Object.values(db.drafts)
      .filter((d) => d.branch === session.branch)
      .sort((a, b) => a.createdAt.localeCompare(b.createdAt));
  }, [db.drafts, session, isAdmin]);

  const handleAddDraft = (item: DraftItem) => {
    setDb((prev) => {
      const next: ErpDatabase = {
        ...prev,
        drafts: { ...prev.drafts, [item.id]: item },
      };
      persistLocalDb(next);
      return next;
    });
    void putCloudRecord('drafts', item);
  };

  const handleUpdateDraft = (
    id: string,
    field: 'ctn' | 'loose' | 'expiry' | 'remarks',
    value: string | number
  ) => {
    let updated: DraftItem | null = null;
    setDb((prev) => {
      const target = prev.drafts[id];
      if (!target || !session || target.branch !== session.branch) return prev;
      updated = { ...target, [field]: value };
      const next: ErpDatabase = {
        ...prev,
        drafts: { ...prev.drafts, [id]: updated },
      };
      persistLocalDb(next);
      return next;
    });
    if (updated) void putCloudRecord('drafts', updated);
  };

  const handleRemoveDraft = (id: string) => {
    setDb((prev) => {
      const drafts = { ...prev.drafts };
      delete drafts[id];
      const next: ErpDatabase = { ...prev, drafts };
      persistLocalDb(next);
      return next;
    });
    void deleteCloudRecord('drafts', id);
  };

  const handleSubmitReport = () => {
    if (!session || isAdmin || myDraftItems.length === 0) return;

    const newReport: SubmittedReport = {
      id: `R${Date.now().toString(36).toUpperCase()}`,
      branch: session.branch as Branch,
      preparedBy: myDraftItems[0].preparedBy || session.username,
      submittedAt: new Date().toISOString(),
      status: 'Submitted',
      items: myDraftItems.map(({ branch: _b, createdAt: _c, preparedBy: _p, ...rest }) => rest),
    };

    const draftIdsToRemove = myDraftItems.map((d) => d.id);

    setDb((prev) => {
      const nextDrafts = { ...prev.drafts };
      draftIdsToRemove.forEach((id) => delete nextDrafts[id]);
      const next: ErpDatabase = {
        drafts: nextDrafts,
        reports: { ...prev.reports, [newReport.id]: newReport },
      };
      persistLocalDb(next);
      return next;
    });

    void putCloudRecord('reports', newReport);
    draftIdsToRemove.forEach((id) => void deleteCloudRecord('drafts', id));
    notify(`Report ${newReport.id} submitted and locked successfully.`, 'success');
    setActivePage('entries');
  };

  const handleUpdateReportItem = (
    reportId: string,
    itemId: string,
    field: 'ctn' | 'loose' | 'expiry' | 'remarks',
    value: string | number
  ) => {
    if (!isAdmin) return;
    let updatedReport: SubmittedReport | null = null;
    setDb((prev) => {
      const rep = prev.reports[reportId];
      if (!rep) return prev;
      updatedReport = {
        ...rep,
        editedAt: new Date().toISOString(),
        items: rep.items.map((it) => (it.id === itemId ? { ...it, [field]: value } : it)),
      };
      const next: ErpDatabase = {
        ...prev,
        reports: { ...prev.reports, [reportId]: updatedReport },
      };
      persistLocalDb(next);
      return next;
    });
    if (updatedReport) void putCloudRecord('reports', updatedReport);
  };

  const handleRemoveReportItem = (reportId: string, itemId: string) => {
    if (!isAdmin) return;
    let updatedReport: SubmittedReport | null = null;
    setDb((prev) => {
      const rep = prev.reports[reportId];
      if (!rep) return prev;
      updatedReport = {
        ...rep,
        editedAt: new Date().toISOString(),
        items: rep.items.filter((it) => it.id !== itemId),
      };
      const next: ErpDatabase = {
        ...prev,
        reports: { ...prev.reports, [reportId]: updatedReport },
      };
      persistLocalDb(next);
      return next;
    });
    if (updatedReport) void putCloudRecord('reports', updatedReport);
  };

  const handleDeleteReport = (reportId: string) => {
    if (!isAdmin) return;
    setDb((prev) => {
      const nextReports = { ...prev.reports };
      delete nextReports[reportId];
      const next: ErpDatabase = { ...prev, reports: nextReports };
      persistLocalDb(next);
      return next;
    });
    void deleteCloudRecord('reports', reportId);
  };

  const navigateToPage = (page: PageId, branchFilter?: Branch) => {
    setEntriesBranchPreFilter(branchFilter || '');
    setActivePage(page);
  };

  const pageMeta: Record<PageId, { title: string; subtitle: string }> = {
    dashboard: {
      title: 'Branch Stock Control',
      subtitle: isAdmin
        ? 'Submitted expired, damaged, and near-expiry stock reports across all branches.'
        : `Submitted expired, damaged, and near-expiry reports for ${session?.branch} branch.`,
    },
    newentry: {
      title: 'Add Report Entry',
      subtitle: 'Build your branch draft report, verify stock quantities, and submit final ledger.',
    },
    entries: {
      title: isAdmin ? 'Submitted Reports' : 'My Submitted Reports',
      subtitle: isAdmin
        ? 'Audit locked branch submissions, edit line items, or export official Excel sheets.'
        : 'Review locked branch submissions and download Excel reports.',
    },
    products: {
      title: 'Product Master',
      subtitle: 'Imported SKU catalog with carton cost and packing definitions.',
    },
    exports: {
      title: 'Excel Reports',
      subtitle: 'Generate branch-level and consolidated multi-branch Excel workbooks.',
    },
  };

  const showMonthSelector = ['dashboard', 'entries', 'exports'].includes(activePage);

  return (
    <div className="min-h-screen text-slate-900 dark:text-slate-100">
      <LiveWallpaper preset={wallpaperPref.preset} paused={wallpaperPref.paused} />

      {!session ? (
        <LoginView
          onLogin={handleLogin}
          preset={wallpaperPref.preset}
          onPresetChange={(preset) => setWallpaperPref((p) => ({ ...p, preset }))}
          paused={wallpaperPref.paused}
          onTogglePause={() => setWallpaperPref((p) => ({ ...p, paused: !p.paused }))}
        />
      ) : (
        <div className="min-h-screen">
          <ErpSidebar
            session={session}
            activePage={activePage}
            onSelectPage={(p) => navigateToPage(p)}
            onLogout={handleLogout}
            draftCount={myDraftItems.length}
            preset={wallpaperPref.preset}
            onPresetChange={(preset) => setWallpaperPref((p) => ({ ...p, preset }))}
            paused={wallpaperPref.paused}
            onTogglePause={() => setWallpaperPref((p) => ({ ...p, paused: !p.paused }))}
            mobileOpen={mobileMenuOpen}
            onCloseMobile={() => setMobileMenuOpen(false)}
          />

          <div className="lg:pl-[260px]">
            <main className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
              {/* Top ERP Header */}
              <header className="mb-7 flex flex-wrap items-center justify-between gap-4 border-b border-slate-200/70 dark:border-slate-800/80 pb-5">
                <div className="flex items-start gap-3 min-w-0">
                  <button
                    type="button"
                    onClick={() => setMobileMenuOpen(true)}
                    aria-label="Open navigation menu"
                    className="lg:hidden mt-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white/90 dark:bg-slate-900/90 p-2 text-slate-700 dark:text-slate-200"
                  >
                    <Menu className="h-4 w-4" />
                  </button>
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      Adma Shamran Trading Co. ·{' '}
                      {isAdmin ? 'Admin Console' : `${session.branch} Branch`}
                    </div>
                    <h1 className="mt-0.5 text-2xl sm:text-3xl font-bold tracking-tight text-[#12312b] dark:text-emerald-100">
                      {pageMeta[activePage].title}
                    </h1>
                    <p className="mt-1 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                      {pageMeta[activePage].subtitle}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  {showMonthSelector && (
                    <label className="inline-flex items-center gap-2 rounded-lg border border-slate-200/90 dark:border-slate-700 bg-white/90 dark:bg-slate-900/90 px-3 py-2 text-xs font-semibold text-slate-800 dark:text-slate-200 shadow-xs">
                      <Calendar className="h-3.5 w-3.5 text-slate-500 dark:text-slate-400" />
                      <select
                        value={selectedMonth}
                        onChange={(e) => setSelectedMonth(e.target.value)}
                        aria-label="Filter by month"
                        className="bg-transparent focus:outline-none cursor-pointer"
                      >
                        <option value="">All months</option>
                        {availableMonths.map((m) => (
                          <option key={m} value={m} className="bg-white dark:bg-slate-900">
                            {formatMonthName(m)}
                          </option>
                        ))}
                      </select>
                    </label>
                  )}

                  <button
                    type="button"
                    onClick={() => void refreshCloud(true)}
                    disabled={syncing}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200/90 dark:border-slate-700 bg-white/90 dark:bg-slate-900/90 px-3 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <RefreshCw className={`h-3.5 w-3.5 ${syncing ? 'animate-spin' : ''}`} />
                    {syncing ? 'Syncing...' : 'Sync Data'}
                  </button>
                </div>
              </header>

              {/* Active Page View */}
              {activePage === 'dashboard' && (
                <DashboardView
                  session={session}
                  allReports={scopedAllReports}
                  filteredReports={scopedMonthReports}
                  availableMonths={availableMonths}
                  selectedMonth={selectedMonth}
                  onSelectMonth={setSelectedMonth}
                  onNavigate={navigateToPage}
                />
              )}

              {activePage === 'newentry' && !isAdmin && (
                <NewEntryView
                  session={session}
                  draftItems={myDraftItems}
                  onAddDraft={handleAddDraft}
                  onUpdateDraft={handleUpdateDraft}
                  onRemoveDraft={handleRemoveDraft}
                  onSubmitReport={handleSubmitReport}
                  onNotify={notify}
                />
              )}

              {activePage === 'entries' && (
                <SubmittedReportsView
                  key={entriesBranchPreFilter || 'all'}
                  session={session}
                  reports={scopedMonthReports}
                  selectedMonth={selectedMonth}
                  initialBranchFilter={entriesBranchPreFilter}
                  onUpdateReportItem={handleUpdateReportItem}
                  onRemoveReportItem={handleRemoveReportItem}
                  onDeleteReport={handleDeleteReport}
                  onNotify={notify}
                />
              )}

              {activePage === 'products' && isAdmin && <ProductMasterView />}

              {activePage === 'exports' && isAdmin && (
                <ExcelExportView
                  reports={scopedMonthReports}
                  selectedMonth={selectedMonth}
                  onNotify={notify}
                />
              )}
            </main>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toast && (
        <div
          role="status"
          className={`fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-xl border px-4 py-3 text-xs font-semibold shadow-xl backdrop-blur-md ${
            toast.tone === 'error'
              ? 'border-red-200 dark:border-red-900 bg-red-50/95 dark:bg-red-950/95 text-red-800 dark:text-red-200'
              : 'border-emerald-200 dark:border-emerald-900 bg-white/95 dark:bg-slate-900/95 text-[#12312b] dark:text-emerald-200'
          }`}
        >
          {toast.tone === 'error' ? (
            <XCircle className="h-4 w-4 shrink-0 text-red-600 dark:text-red-400" />
          ) : (
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
          )}
          <span>{toast.message}</span>
        </div>
      )}
    </div>
  );
}
