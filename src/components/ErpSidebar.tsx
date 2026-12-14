import {
  Activity,
  Database,
  FileSpreadsheet,
  FileText,
  LayoutDashboard,
  LogOut,
  Moon,
  PlusSquare,
  Settings,
  Sun,
  Users,
  X,
} from 'lucide-react';
import { ADMA_LOGO_PNG } from '../data/assets';
import { PageId, UserSession, WallpaperPreset } from '../types/erp';

interface ErpSidebarProps {
  session: UserSession;
  activePage: PageId;
  onSelectPage: (page: PageId) => void;
  onLogout: () => void;
  draftCount: number;
  preset: WallpaperPreset;
  onPresetChange: (p: WallpaperPreset) => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

const THEME_OPTIONS: Array<{ id: WallpaperPreset; label: string; icon: typeof Sun }> = [
  { id: 'emerald-mesh', label: 'Emerald', icon: Sun },
  { id: 'obsidian-aurora', label: 'Obsidian', icon: Moon },
];

export function ErpSidebar({
  session,
  activePage,
  onSelectPage,
  onLogout,
  draftCount,
  preset,
  onPresetChange,
  mobileOpen,
  onCloseMobile,
}: ErpSidebarProps) {
  const isAdmin = session.role === 'admin';

  const navItems: Array<{
    id: PageId;
    label: string;
    icon: typeof LayoutDashboard;
    visible: boolean;
    count?: number;
    section?: 'core' | 'admin';
  }> = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: LayoutDashboard,
      visible: isAdmin || session.permissions.viewDashboard,
      section: 'core',
    },
    {
      id: 'newentry',
      label: 'Add Report Entry',
      icon: PlusSquare,
      visible: !isAdmin && session.permissions.createEntries,
      count: draftCount > 0 ? draftCount : undefined,
      section: 'core',
    },
    {
      id: 'entries',
      label: isAdmin ? 'Submitted Reports' : 'My Reports',
      icon: FileText,
      visible: isAdmin || session.permissions.viewReports,
      section: 'core',
    },
    {
      id: 'exports',
      label: 'Excel Reports',
      icon: FileSpreadsheet,
      visible: isAdmin || session.permissions.exportExcel,
      section: 'core',
    },
    {
      id: 'products',
      label: 'Product Master',
      icon: Database,
      visible: isAdmin,
      section: 'core',
    },
    {
      id: 'employees',
      label: 'Employees & Access',
      icon: Users,
      visible: isAdmin,
      section: 'admin',
    },
    {
      id: 'activity',
      label: 'Activity Logs',
      icon: Activity,
      visible: isAdmin,
      section: 'admin',
    },
    {
      id: 'settings',
      label: 'Admin Settings',
      icon: Settings,
      visible: isAdmin,
      section: 'admin',
    },
  ];

  const coreNav = navItems.filter((item) => item.visible && item.section === 'core');
  const adminNav = navItems.filter((item) => item.visible && item.section === 'admin');

  const renderNavButton = (item: (typeof navItems)[number]) => {
    const Icon = item.icon;
    const isActive = activePage === item.id;
    return (
      <button
        key={item.id}
        type="button"
        onClick={() => {
          onSelectPage(item.id);
          onCloseMobile();
        }}
        className={`w-full flex items-center justify-between gap-2.5 rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
          isActive
            ? 'bg-[#12312b] text-white dark:bg-emerald-700'
            : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100/80 dark:hover:bg-slate-800/70'
        }`}
      >
        <span className="flex items-center gap-2.5 truncate">
          <Icon className="h-4 w-4 shrink-0" />
          <span className="truncate">{item.label}</span>
        </span>
        {item.count !== undefined && (
          <span
            className={`font-mono-num text-xs font-semibold ${
              isActive ? 'text-emerald-200' : 'text-[#12312b] dark:text-emerald-400'
            }`}
          >
            {item.count}
          </span>
        )}
      </button>
    );
  };

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between p-4 overflow-y-auto">
      <div>
        <div className="flex items-center justify-between gap-2 px-2 pb-5 border-b border-slate-200/80 dark:border-slate-800">
          <div className="flex items-center gap-3 min-w-0">
            <img
              src={ADMA_LOGO_PNG}
              alt="Adma Shamran Logo"
              referrerPolicy="no-referrer"
              className="h-10 w-10 shrink-0 object-contain"
            />
            <div className="min-w-0">
              <div className="truncate text-sm font-bold text-[#12312b] dark:text-emerald-200">
                Adma Shamran
              </div>
              <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                Branch Stock ERP
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close navigation"
            className="lg:hidden rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <nav className="mt-5 space-y-1">{coreNav.map(renderNavButton)}</nav>

        {adminNav.length > 0 && (
          <div className="mt-6 pt-4 border-t border-slate-200/70 dark:border-slate-800">
            <div className="px-3.5 pb-2 text-[11px] font-semibold tracking-wider text-slate-400 dark:text-slate-500 uppercase">
              Administration
            </div>
            <nav className="space-y-1">{adminNav.map(renderNavButton)}</nav>
          </div>
        )}
      </div>

      <div className="space-y-4 pt-4 mt-4 border-t border-slate-200/80 dark:border-slate-800">
        {/* Clean Emerald / Obsidian Color Switcher */}
        <div className="grid grid-cols-2 gap-1 rounded-lg bg-slate-100 dark:bg-slate-800 p-1">
          {THEME_OPTIONS.map((opt) => {
            const Icon = opt.icon;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => onPresetChange(opt.id)}
                className={`inline-flex items-center justify-center gap-1.5 rounded-md py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  preset === opt.id
                    ? 'bg-white dark:bg-slate-900 text-[#12312b] dark:text-emerald-300 shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {opt.label}
              </button>
            );
          })}
        </div>

        {/* Account & Sign Out */}
        <div className="px-2">
          <div className="text-xs font-bold text-slate-900 dark:text-slate-100 truncate">
            {session.displayName}
          </div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
            @{session.username} · {isAdmin ? 'Super Admin' : `${session.branch} Branch`}
          </div>
          <button
            type="button"
            onClick={onLogout}
            className="mt-3 w-full inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white/80 dark:bg-slate-800/70 px-3 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-red-300 hover:bg-red-50 hover:text-red-700 dark:hover:border-red-900 dark:hover:bg-red-950/50 dark:hover:text-red-300 transition-colors cursor-pointer"
          >
            <LogOut className="h-3.5 w-3.5" />
            Logout
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block fixed inset-y-0 left-0 z-30 w-[260px] border-r border-slate-200/80 dark:border-slate-800/80 bg-white/88 dark:bg-slate-900/88 backdrop-blur-xl">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-40 flex">
          <div
            className="fixed inset-0 bg-slate-950/45 backdrop-blur-xs"
            onClick={onCloseMobile}
          />
          <aside className="relative z-50 w-72 max-w-[85vw] h-full border-r border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl">
            {sidebarContent}
          </aside>
        </div>
      )}
    </>
  );
}
