import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import { Calendar, CheckCircle2, LogOut, Menu, ShieldAlert, XCircle } from 'lucide-react';
import { auth } from './lib/firebase';
import {
  addDraftItem,
  deleteSubmittedReport,
  logActivity,
  logoutSession,
  mapAuthError,
  removeDraftItem,
  resolveOrClaimUserProfile,
  signInSuperAdminWithGoogle,
  signInWithUsernameOrEmail,
  submitBranchReport,
  subscribeActivityLogs,
  subscribeDrafts,
  subscribeEmployees,
  subscribeReports,
  updateDraftItem,
  updateSubmittedReportItems,
} from './services/erpFirestore';
import { AdminActivityView } from './components/AdminActivityView';
import { AdminEmployeesView } from './components/AdminEmployeesView';
import { AdminSettingsView } from './components/AdminSettingsView';
import { DashboardView } from './components/DashboardView';
import { ErrorBoundary } from './components/ErrorBoundary';
import { ErpSidebar } from './components/ErpSidebar';
import { ExcelExportView } from './components/ExcelExportView';
import { ForcePasswordModal } from './components/ForcePasswordModal';
import { LiveWallpaper } from './components/LiveWallpaper';
import { LoginView } from './components/LoginView';
import { NewEntryView } from './components/NewEntryView';
import { OfflineIndicator } from './components/OfflineIndicator';
import { ProductMasterView } from './components/ProductMasterView';
import { PWAInstallButton } from './components/PWAInstallButton';
import { SubmittedReportsView } from './components/SubmittedReportsView';
import {
  ActivityLogEntry,
  Branch,
  DraftItem,
  PageId,
  SubmittedReport,
  UserProfile,
  WallpaperPreset,
} from './types/erp';
import {
  formatMonthName,
  getReportMonth,
  loadWallpaperPref,
  saveWallpaperPref,
  todayISO,
} from './utils/erpStore';

interface ToastState {
  id: number;
  message: string;
  tone: 'success' | 'error';
}

function getAllowedPages(session: UserProfile | null): PageId[] {
  if (!session) return [];
  if (session.role === 'admin') {
    return ['dashboard', 'entries', 'exports', 'products', 'employees', 'activity', 'settings'];
  }
  const pages: PageId[] = [];
  if (session.permissions.viewDashboard) pages.push('dashboard');
  if (session.permissions.createEntries) pages.push('newentry');
  if (session.permissions.viewReports) pages.push('entries');
  if (session.permissions.exportExcel) pages.push('exports');
  return pages;
}

function ErpAppContent() {
  const [wallpaperPref, setWallpaperPref] = useState<{
    preset: WallpaperPreset;
    paused: boolean;
  }>(() => loadWallpaperPref());

  const [authReady, setAuthReady] = useState(false);
  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const [session, setSession] = useState<UserProfile | null>(null);
  const [authNotice, setAuthNotice] = useState('');

  const [drafts, setDrafts] = useState<Record<string, DraftItem>>({});
  const [reports, setReports] = useState<Record<string, SubmittedReport>>({});
  const [employees, setEmployees] = useState<UserProfile[]>([]);
  const [activityLogs, setActivityLogs] = useState<ActivityLogEntry[]>([]);

  const [activePage, setActivePage] = useState<PageId>('dashboard');
  const [selectedMonth, setSelectedMonth] = useState<string>(() => todayISO().slice(0, 7));
  const [entriesBranchPreFilter, setEntriesBranchPreFilter] = useState<Branch | ''>('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toast, setToast] = useState<ToastState | null>(null);

  const explicitLoginInProgressRef = useRef(false);

  // Sync Tailwind dark mode class with Emerald / Obsidian preset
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
    }, 3800);
  }, []);

  // Firebase Auth Session Listener (Single Source of Truth)
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        setFirebaseUser(null);
        setSession(null);
        setDrafts({});
        setReports({});
        setEmployees([]);
        setActivityLogs([]);
        setAuthReady(true);
        return;
      }

      // Skip duplicate resolution while explicit login call is resolving
      if (explicitLoginInProgressRef.current) {
        return;
      }

      try {
        const profile = await resolveOrClaimUserProfile(user);
        setFirebaseUser(user);
        setSession(profile);
        setAuthNotice('');
      } catch (err) {
        setFirebaseUser(null);
        setSession(null);
        setAuthNotice(mapAuthError(err).message);
      } finally {
        setAuthReady(true);
      }
    });

    return () => unsubscribe();
  }, []);

  // Scoped Firestore Real-Time Subscriptions
  useEffect(() => {
    if (!session || session.passwordResetRequired) return;

    const unsubs: Array<() => void> = [];
    unsubs.push(subscribeDrafts(session, setDrafts));
    unsubs.push(subscribeReports(session, setReports));

    if (session.role === 'admin') {
      unsubs.push(subscribeEmployees(session, setEmployees));
      unsubs.push(subscribeActivityLogs(session, setActivityLogs));
    }

    return () => {
      unsubs.forEach((u) => u());
    };
  }, [session]);

  const allowedPages = useMemo(() => getAllowedPages(session), [session]);

  // Ensure activePage always stays within user's permitted pages
  useEffect(() => {
    if (!session || allowedPages.length === 0) return;
    if (!allowedPages.includes(activePage)) {
      setActivePage(allowedPages[0]);
    }
  }, [session, allowedPages, activePage]);

  const handleLogin = async (usernameOrEmail: string, password: string) => {
    setAuthNotice('');
    explicitLoginInProgressRef.current = true;
    try {
      const profile = await signInWithUsernameOrEmail(usernameOrEmail, password);
      setFirebaseUser(auth.currentUser);
      setSession(profile);
      setEntriesBranchPreFilter('');
      const pages = getAllowedPages(profile);
      setActivePage(pages[0] || 'dashboard');
      await logActivity(profile, 'LOGIN', profile.username, `Signed in (${profile.branch})`);
    } finally {
      explicitLoginInProgressRef.current = false;
      setAuthReady(true);
    }
  };

  const handleGoogleLogin = async () => {
    setAuthNotice('');
    explicitLoginInProgressRef.current = true;
    try {
      const profile = await signInSuperAdminWithGoogle();
      setFirebaseUser(auth.currentUser);
      setSession(profile);
      setEntriesBranchPreFilter('');
      setActivePage('dashboard');
      await logActivity(profile, 'LOGIN_GOOGLE', profile.username, 'Super Admin signed in with Google');
    } finally {
      explicitLoginInProgressRef.current = false;
      setAuthReady(true);
    }
  };

  const handleLogout = async () => {
    const actor = session;
    setSession(null);
    setFirebaseUser(null);
    setDrafts({});
    setReports({});
    setEmployees([]);
    setActivityLogs([]);
    setActivePage('dashboard');
    setEntriesBranchPreFilter('');
    await logoutSession(actor);
  };

  const isAdmin = session?.role === 'admin';

  // Scoped reports sorted newest-first
  const scopedAllReports = useMemo(() => {
    if (!session) return [];
    return Object.values(reports)
      .filter((r) => isAdmin || r.branch === session.branch)
      .sort((a, b) => b.submittedAt.localeCompare(a.submittedAt));
  }, [reports, session, isAdmin]);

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
    return Object.values(drafts)
      .filter((d) => d.branch === session.branch)
      .sort((a, b) => a.createdAt.localeCompare(b.createdAt));
  }, [drafts, session, isAdmin]);

  const handleAddDraft = (item: DraftItem) => {
    if (!session) return;
    void addDraftItem(session, item).catch((err) => notify(mapAuthError(err).message, 'error'));
  };

  const handleUpdateDraft = (
    id: string,
    field: 'ctn' | 'loose' | 'expiry' | 'remarks',
    value: string | number
  ) => {
    if (!session) return;
    void updateDraftItem(id, field, value).catch((err) => notify(mapAuthError(err).message, 'error'));
  };

  const handleRemoveDraft = (id: string) => {
    if (!session) return;
    const item = drafts[id];
    if (!item) return;
    void removeDraftItem(session, item).catch((err) => notify(mapAuthError(err).message, 'error'));
  };

  const handleSubmitReport = async () => {
    if (!session || isAdmin || myDraftItems.length === 0) return;
    try {
      const reportId = await submitBranchReport(session, myDraftItems);
      notify(`Report ${reportId} submitted and locked successfully.`, 'success');
      if (session.permissions.viewReports) {
        setActivePage('entries');
      }
    } catch (err) {
      notify(mapAuthError(err).message, 'error');
    }
  };

  const handleUpdateReportItem = (
    reportId: string,
    itemId: string,
    field: 'ctn' | 'loose' | 'expiry' | 'remarks',
    value: string | number
  ) => {
    if (!session || !isAdmin) return;
    const rep = reports[reportId];
    if (!rep) return;
    const nextItems = rep.items.map((it) => (it.id === itemId ? { ...it, [field]: value } : it));
    void updateSubmittedReportItems(session, rep, nextItems).catch((err) =>
      notify(mapAuthError(err).message, 'error')
    );
  };

  const handleRemoveReportItem = (reportId: string, itemId: string) => {
    if (!session || !isAdmin) return;
    const rep = reports[reportId];
    if (!rep) return;
    const nextItems = rep.items.filter((it) => it.id !== itemId);
    void updateSubmittedReportItems(
      session,
      rep,
      nextItems,
      `Removed line item from ${rep.branch} report ${rep.id}`
    ).catch((err) => notify(mapAuthError(err).message, 'error'));
  };

  const handleDeleteReport = (reportId: string) => {
    if (!session || !isAdmin) return;
    const rep = reports[reportId];
    if (!rep) return;
    void deleteSubmittedReport(session, rep).catch((err) =>
      notify(mapAuthError(err).message, 'error')
    );
  };

  const navigateToPage = (page: PageId, branchFilter?: Branch) => {
    if (!allowedPages.includes(page)) return;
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
        : 'Review locked branch submissions and export quantity reports.',
    },
    products: {
      title: 'Product Master',
      subtitle: 'Imported SKU catalog with carton cost and packing definitions.',
    },
    exports: {
      title: 'Excel Reports',
      subtitle: isAdmin
        ? 'Generate branch-level and consolidated multi-branch Excel workbooks.'
        : `Export quantity-only Excel worksheets for ${session?.branch} branch.`,
    },
    employees: {
      title: 'Employees & Access Control',
      subtitle: 'Create employee accounts, assign branch permissions, activate/deactivate users, and reset passwords.',
    },
    activity: {
      title: 'Activity Audit Logs',
      subtitle: 'Monitor sign-ins, draft entries, report submissions, and administrative actions.',
    },
    settings: {
      title: 'Admin Settings',
      subtitle: 'Manage your single Super Admin profile, password login, and security configuration.',
    },
  };

  const showMonthSelector = ['dashboard', 'entries', 'exports'].includes(activePage);

  return (
    <div className="min-h-screen text-slate-900 dark:text-slate-100">
      <LiveWallpaper preset={wallpaperPref.preset} paused={wallpaperPref.paused} />

      {!authReady ? (
        <div className="min-h-screen flex items-center justify-center p-6">
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md px-8 py-6 text-center shadow-lg">
            <div className="mx-auto h-7 w-7 animate-spin rounded-full border-2 border-[#12312b] border-t-transparent dark:border-emerald-400 dark:border-t-transparent" />
            <p className="mt-3 text-xs font-semibold text-slate-600 dark:text-slate-300">
              Verifying secure ERP session...
            </p>
          </div>
        </div>
      ) : !session ? (
        <LoginView
          onLogin={handleLogin}
          onGoogleLogin={handleGoogleLogin}
          externalError={authNotice}
          preset={wallpaperPref.preset}
          onPresetChange={(preset) => setWallpaperPref((p) => ({ ...p, preset }))}
        />
      ) : (
        <div className="min-h-screen">
          {session.passwordResetRequired && firebaseUser && (
            <ForcePasswordModal
              firebaseUser={firebaseUser}
              profile={session}
              onCompleted={() => {
                setSession((prev) => (prev ? { ...prev, passwordResetRequired: false } : prev));
                notify('Password updated. Welcome to the ERP.', 'success');
              }}
              onLogout={() => void handleLogout()}
            />
          )}

          <ErpSidebar
            session={session}
            activePage={activePage}
            onSelectPage={(p) => navigateToPage(p)}
            onLogout={() => void handleLogout()}
            draftCount={myDraftItems.length}
            preset={wallpaperPref.preset}
            onPresetChange={(preset) => setWallpaperPref((p) => ({ ...p, preset }))}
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
                      {isAdmin ? 'Super Admin Console' : `${session.branch} Branch`}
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

                  <PWAInstallButton compact />

                  <button
                    type="button"
                    onClick={() => void handleLogout()}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200/90 dark:border-slate-700 bg-white/90 dark:bg-slate-900/90 px-3 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-red-300 hover:bg-red-50 hover:text-red-700 dark:hover:border-red-900 dark:hover:bg-red-950/50 dark:hover:text-red-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <LogOut className="h-3.5 w-3.5" />
                    Logout
                  </button>
                </div>
              </header>

              {/* Guard when employee has zero feature permissions assigned */}
              {allowedPages.length === 0 ? (
                <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white/92 dark:bg-slate-900/92 p-8 text-center max-w-lg mx-auto">
                  <ShieldAlert className="mx-auto h-10 w-10 text-amber-600 dark:text-amber-400" />
                  <h2 className="mt-3 text-base font-bold text-slate-900 dark:text-slate-100">
                    No Features Permitted
                  </h2>
                  <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-400">
                    Your account is active, but the Super Admin has not enabled any module
                    permissions for your profile yet.
                  </p>
                </div>
              ) : (
                <>
                  {activePage === 'dashboard' && (isAdmin || session.permissions.viewDashboard) && (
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

                  {activePage === 'newentry' && !isAdmin && session.permissions.createEntries && (
                    <NewEntryView
                      session={session}
                      draftItems={myDraftItems}
                      onAddDraft={handleAddDraft}
                      onUpdateDraft={handleUpdateDraft}
                      onRemoveDraft={handleRemoveDraft}
                      onSubmitReport={() => void handleSubmitReport()}
                      onNotify={notify}
                    />
                  )}

                  {activePage === 'entries' && (isAdmin || session.permissions.viewReports) && (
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

                  {activePage === 'exports' && (isAdmin || session.permissions.exportExcel) && (
                    <ExcelExportView
                      session={session}
                      reports={scopedMonthReports}
                      selectedMonth={selectedMonth}
                      onNotify={notify}
                    />
                  )}

                  {activePage === 'products' && isAdmin && <ProductMasterView />}

                  {activePage === 'employees' && isAdmin && (
                    <AdminEmployeesView
                      admin={session}
                      employees={employees}
                      onNotify={notify}
                    />
                  )}

                  {activePage === 'activity' && isAdmin && (
                    <AdminActivityView logs={activityLogs} />
                  )}

                  {activePage === 'settings' && isAdmin && (
                    <AdminSettingsView
                      admin={session}
                      onProfileUpdated={(displayName) =>
                        setSession((prev) => (prev ? { ...prev, displayName } : prev))
                      }
                      onNotify={notify}
                    />
                  )}
                </>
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

      <OfflineIndicator />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <ErpAppContent />
    </ErrorBoundary>
  );
}
