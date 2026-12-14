import { FormEvent, useMemo, useState } from 'react';
import {
  Check,
  Eye,
  EyeOff,
  KeyRound,
  Mail,
  Pencil,
  Power,
  RefreshCw,
  Search,
  ShieldCheck,
  Trash2,
  UserPlus,
  X,
} from 'lucide-react';
import { FIREBASE_PROJECT_ID } from '../lib/firebase';
import {
  createEmployeeAccount,
  deleteEmployeeProfile,
  isSyntheticEmployeeEmail,
  mapAuthError,
  reissueEmployeeCredentials,
  triggerEmployeeResetEmail,
  updateEmployeeProfile,
} from '../services/erpFirestore';
import { Branch, EmployeePermissions, UserProfile } from '../types/erp';
import { BRANCHES, DEFAULT_EMPLOYEE_PERMISSIONS } from '../utils/erpStore';
import { ConfirmDialog } from './ConfirmDialog';

interface AdminEmployeesViewProps {
  admin: UserProfile;
  employees: UserProfile[];
  onNotify: (msg: string, tone?: 'success' | 'error') => void;
}

const PERMISSION_LABELS: Array<{
  key: keyof EmployeePermissions;
  label: string;
  desc: string;
}> = [
  {
    key: 'viewDashboard',
    label: 'Dashboard Overview',
    desc: 'View branch quantity metrics (no SAR costs)',
  },
  {
    key: 'createEntries',
    label: 'Create & Submit Entries',
    desc: 'Add draft items and submit branch reports',
  },
  {
    key: 'viewReports',
    label: 'View Submitted Reports',
    desc: 'Inspect locked submissions for own branch',
  },
  {
    key: 'exportExcel',
    label: 'Export Excel Reports',
    desc: 'Download quantity-only Excel sheets',
  },
];

function generateRandomPassword(length = 12): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789!@#$';
  const bytes = new Uint32Array(length);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (b) => chars[b % chars.length]).join('');
}

export function AdminEmployeesView({ admin, employees, onNotify }: AdminEmployeesViewProps) {
  // Create Employee Form State
  const [createOpen, setCreateOpen] = useState(false);
  const [displayName, setDisplayName] = useState('');
  const [username, setUsername] = useState('');
  const [realEmail, setRealEmail] = useState('');
  const [branch, setBranch] = useState<Branch>('Dammam');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [requireReset, setRequireReset] = useState(true);
  const [permissions, setPermissions] = useState<EmployeePermissions>({
    ...DEFAULT_EMPLOYEE_PERMISSIONS,
  });
  const [creating, setCreating] = useState(false);
  const [formError, setFormError] = useState('');
  const [providerDisabledNotice, setProviderDisabledNotice] = useState(false);

  // Filter / Search
  const [searchQuery, setSearchQuery] = useState('');
  const [branchFilter, setBranchFilter] = useState<string>('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'inactive'>('all');

  // Edit Permissions & Profile Modal
  const [editTarget, setEditTarget] = useState<UserProfile | null>(null);
  const [editName, setEditName] = useState('');
  const [editBranch, setEditBranch] = useState<Branch>('Dammam');
  const [editPerms, setEditPerms] = useState<EmployeePermissions>({
    ...DEFAULT_EMPLOYEE_PERMISSIONS,
  });
  const [savingEdit, setSavingEdit] = useState(false);

  // Password Reset / Re-issue Modal
  const [resetTarget, setResetTarget] = useState<UserProfile | null>(null);
  const [reissueUsername, setReissueUsername] = useState('');
  const [reissuePassword, setReissuePassword] = useState('');
  const [reissueEmail, setReissueEmail] = useState('');
  const [showReissuePass, setShowReissuePass] = useState(false);
  const [resetBusy, setResetBusy] = useState(false);
  const [resetError, setResetError] = useState('');

  // Delete Confirmation
  const [deleteTarget, setDeleteTarget] = useState<UserProfile | null>(null);

  const filteredEmployees = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return employees.filter((emp) => {
      if (branchFilter && emp.branch !== branchFilter) return false;
      if (statusFilter === 'active' && !emp.active) return false;
      if (statusFilter === 'inactive' && emp.active) return false;
      if (q) {
        const hay = `${emp.username} ${emp.displayName} ${emp.branch} ${emp.authEmail}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [employees, searchQuery, branchFilter, statusFilter]);

  const activeCount = employees.filter((e) => e.active).length;

  const resetCreateForm = () => {
    setDisplayName('');
    setUsername('');
    setRealEmail('');
    setBranch('Dammam');
    setPassword('');
    setRequireReset(true);
    setPermissions({ ...DEFAULT_EMPLOYEE_PERMISSIONS });
    setFormError('');
  };

  const handleCreateEmployee = async (e: FormEvent) => {
    e.preventDefault();
    setFormError('');
    setProviderDisabledNotice(false);
    setCreating(true);
    try {
      const created = await createEmployeeAccount(admin, {
        username,
        displayName,
        password,
        branch,
        permissions,
        realEmail,
        requireResetOnFirstLogin: requireReset,
      });
      onNotify(`Employee "${created.username}" created for ${created.branch} branch.`, 'success');
      resetCreateForm();
      setCreateOpen(false);
    } catch (err) {
      const mapped = mapAuthError(err);
      setFormError(mapped.message);
      if (mapped.isProviderDisabled) setProviderDisabledNotice(true);
    } finally {
      setCreating(false);
    }
  };

  const handleToggleActive = async (emp: UserProfile) => {
    const nextActive = !emp.active;
    try {
      await updateEmployeeProfile(
        admin,
        emp,
        { active: nextActive },
        nextActive ? 'EMPLOYEE_ACTIVATED' : 'EMPLOYEE_DEACTIVATED',
        `${nextActive ? 'Activated' : 'Deactivated'} employee ${emp.username} (${emp.branch})`
      );
      onNotify(
        `Employee ${emp.username} is now ${nextActive ? 'active' : 'deactivated'}.`,
        'success'
      );
    } catch (err) {
      onNotify(mapAuthError(err).message, 'error');
    }
  };

  const openEditModal = (emp: UserProfile) => {
    setEditTarget(emp);
    setEditName(emp.displayName);
    setEditBranch((emp.branch === 'All branches' ? 'Dammam' : emp.branch) as Branch);
    setEditPerms({ ...emp.permissions });
  };

  const handleSaveEdit = async (e: FormEvent) => {
    e.preventDefault();
    if (!editTarget) return;
    setSavingEdit(true);
    try {
      await updateEmployeeProfile(
        admin,
        editTarget,
        {
          displayName: editName,
          branch: editBranch,
          permissions: editPerms,
        },
        'EMPLOYEE_UPDATED',
        `Updated branch (${editBranch}) & permissions for ${editTarget.username}`
      );
      onNotify(`Updated permissions for ${editTarget.username}.`, 'success');
      setEditTarget(null);
    } catch (err) {
      onNotify(mapAuthError(err).message, 'error');
    } finally {
      setSavingEdit(false);
    }
  };

  const openResetModal = (emp: UserProfile) => {
    setResetTarget(emp);
    setReissueUsername(`${emp.username}_2`);
    setReissuePassword(generateRandomPassword(10));
    setReissueEmail(isSyntheticEmployeeEmail(emp.authEmail) ? '' : emp.authEmail);
    setResetError('');
    setShowReissuePass(true);
  };

  const handleFlagPasswordReset = async () => {
    if (!resetTarget) return;
    setResetBusy(true);
    setResetError('');
    try {
      await updateEmployeeProfile(
        admin,
        resetTarget,
        { passwordResetRequired: true },
        'PASSWORD_CHANGE_FLAGGED',
        `Required ${resetTarget.username} to change password on next login`
      );
      onNotify(
        `${resetTarget.username} will be prompted to set a new password upon next sign-in.`,
        'success'
      );
      setResetTarget(null);
    } catch (err) {
      setResetError(mapAuthError(err).message);
    } finally {
      setResetBusy(false);
    }
  };

  const handleSendResetEmail = async () => {
    if (!resetTarget) return;
    setResetBusy(true);
    setResetError('');
    try {
      await triggerEmployeeResetEmail(admin, resetTarget);
      onNotify(`Password reset email sent to ${resetTarget.authEmail}.`, 'success');
      setResetTarget(null);
    } catch (err) {
      setResetError(mapAuthError(err).message);
    } finally {
      setResetBusy(false);
    }
  };

  const handleReissueCredentials = async (e: FormEvent) => {
    e.preventDefault();
    if (!resetTarget) return;
    setResetBusy(true);
    setResetError('');
    try {
      await reissueEmployeeCredentials(
        admin,
        resetTarget,
        reissueUsername,
        reissuePassword,
        reissueEmail
      );
      onNotify(
        `Issued fresh login "${reissueUsername.toLowerCase()}" for ${resetTarget.displayName}. Share the temporary password securely.`,
        'success'
      );
      setResetTarget(null);
    } catch (err) {
      const mapped = mapAuthError(err);
      setResetError(mapped.message);
      if (mapped.isProviderDisabled) setProviderDisabledNotice(true);
    } finally {
      setResetBusy(false);
    }
  };

  const handleDeleteEmployee = async () => {
    if (!deleteTarget) return;
    try {
      await deleteEmployeeProfile(admin, deleteTarget);
      onNotify(`Removed employee ${deleteTarget.username}.`, 'success');
    } catch (err) {
      onNotify(mapAuthError(err).message, 'error');
    } finally {
      setDeleteTarget(null);
    }
  };

  return (
    <div className="space-y-6">
      {providerDisabledNotice && (
        <div className="rounded-xl border border-amber-300 dark:border-amber-800 bg-amber-50/95 dark:bg-amber-950/60 p-4 text-xs leading-relaxed text-amber-950 dark:text-amber-200">
          <div className="font-bold">Enable Email/Password Sign-In in Firebase Console</div>
          <p className="mt-1">
            To create and authenticate employee username/password accounts, open Firebase Console →
            Authentication → Sign-in method → enable <strong>Email/Password</strong> for project{' '}
            <code className="font-mono-num font-semibold">{FIREBASE_PROJECT_ID}</code>.
          </p>
        </div>
      )}

      {/* Top Summary & Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white/92 dark:bg-slate-900/92 backdrop-blur-md p-5">
        <div className="flex flex-wrap items-center gap-6 text-xs">
          <div>
            <span className="text-slate-500 dark:text-slate-400">Total Employees</span>
            <div className="mt-0.5 font-mono-num text-xl font-bold text-[#12312b] dark:text-emerald-200">
              {employees.length}
            </div>
          </div>
          <div className="h-8 w-px bg-slate-200 dark:bg-slate-800 hidden sm:block" />
          <div>
            <span className="text-slate-500 dark:text-slate-400">Active Accounts</span>
            <div className="mt-0.5 font-mono-num text-xl font-bold text-emerald-700 dark:text-emerald-400">
              {activeCount}
            </div>
          </div>
          <div className="h-8 w-px bg-slate-200 dark:bg-slate-800 hidden sm:block" />
          <div>
            <span className="text-slate-500 dark:text-slate-400">Deactivated</span>
            <div className="mt-0.5 font-mono-num text-xl font-bold text-slate-600 dark:text-slate-400">
              {employees.length - activeCount}
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setCreateOpen((o) => !o)}
          className="inline-flex items-center gap-2 rounded-lg bg-[#12312b] hover:bg-[#19443c] dark:bg-emerald-700 dark:hover:bg-emerald-600 px-4 py-2.5 text-xs font-semibold text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          {createOpen ? <X className="h-4 w-4" /> : <UserPlus className="h-4 w-4" />}
          {createOpen ? 'Cancel' : 'Create Employee Account'}
        </button>
      </div>

      {/* Create Employee Panel */}
      {createOpen && (
        <form
          onSubmit={handleCreateEmployee}
          className="rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md p-5 sm:p-6 space-y-5"
        >
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3.5">
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
                Provision New Branch Employee
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Assign username, password, branch scope, and granular ERP feature permissions
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Full Name *
              </label>
              <input
                type="text"
                required
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                placeholder="e.g. Tariq Al-Harbi"
                className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950/70 px-3 py-2 text-sm text-slate-900 dark:text-slate-100 focus:border-[#12312b] dark:focus:border-emerald-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Login Username *
              </label>
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value.replace(/\s+/g, ''))}
                placeholder="e.g. dammam.tariq"
                className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950/70 px-3 py-2 text-sm font-mono-num text-slate-900 dark:text-slate-100 focus:border-[#12312b] dark:focus:border-emerald-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Assigned Branch *
              </label>
              <select
                value={branch}
                onChange={(e) => setBranch(e.target.value as Branch)}
                className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950/70 px-3 py-2 text-sm text-slate-900 dark:text-slate-100 focus:border-[#12312b] dark:focus:border-emerald-500 focus:outline-none"
              >
                {BRANCHES.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Recovery Email (optional)
              </label>
              <input
                type="email"
                value={realEmail}
                onChange={(e) => setRealEmail(e.target.value)}
                placeholder="For email password resets"
                className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950/70 px-3 py-2 text-sm text-slate-900 dark:text-slate-100 focus:border-[#12312b] dark:focus:border-emerald-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Initial Password * (min. 6 chars)
                </label>
                <button
                  type="button"
                  onClick={() => {
                    setPassword(generateRandomPassword(12));
                    setShowPass(true);
                  }}
                  className="text-[11px] font-semibold text-[#12312b] dark:text-emerald-400 hover:underline cursor-pointer"
                >
                  Generate strong password
                </button>
              </div>
              <div className="relative">
                <input
                  type={showPass ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Assign initial password"
                  className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950/70 px-3 py-2 pr-10 text-sm font-mono-num text-slate-900 dark:text-slate-100 focus:border-[#12312b] dark:focus:border-emerald-500 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPass((v) => !v)}
                  aria-label={showPass ? 'Hide password' : 'Show password'}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
                >
                  {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-end pb-2">
              <label className="inline-flex items-center gap-2.5 text-xs text-slate-700 dark:text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={requireReset}
                  onChange={(e) => setRequireReset(e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-[#12312b] focus:ring-[#12312b]"
                />
                <span>Require employee to choose a new password on first login</span>
              </label>
            </div>
          </div>

          <div>
            <div className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
              Permitted Features
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {PERMISSION_LABELS.map((item) => (
                <label
                  key={item.key}
                  className={`flex items-start gap-2.5 rounded-lg border p-3 cursor-pointer transition-colors ${
                    permissions[item.key]
                      ? 'border-[#12312b]/50 dark:border-emerald-500/50 bg-emerald-50/50 dark:bg-emerald-950/30'
                      : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950/40'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={permissions[item.key]}
                    onChange={(e) =>
                      setPermissions((prev) => ({ ...prev, [item.key]: e.target.checked }))
                    }
                    className="mt-0.5 h-4 w-4 rounded border-slate-300 text-[#12312b] focus:ring-[#12312b]"
                  />
                  <div>
                    <div className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                      {item.label}
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">{item.desc}</div>
                  </div>
                </label>
              ))}
            </div>
          </div>

          {formError && (
            <div
              role="alert"
              className="rounded-lg border border-red-200 dark:border-red-900/60 bg-red-50 dark:bg-red-950/50 px-3.5 py-2.5 text-xs text-red-700 dark:text-red-300"
            >
              {formError}
            </div>
          )}

          <div className="flex flex-wrap items-center justify-end gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
            <button
              type="button"
              onClick={() => {
                resetCreateForm();
                setCreateOpen(false);
              }}
              className="rounded-lg border border-slate-200 dark:border-slate-700 px-4 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={creating}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#12312b] hover:bg-[#19443c] dark:bg-emerald-700 dark:hover:bg-emerald-600 px-4 py-2 text-xs font-semibold text-white transition-colors disabled:opacity-55 cursor-pointer"
            >
              <Check className="h-4 w-4" />
              {creating ? 'Creating Account...' : 'Create Employee'}
            </button>
          </div>
        </form>
      )}

      {/* Employee Directory Table */}
      <div className="rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white/92 dark:bg-slate-900/92 backdrop-blur-md overflow-hidden">
        <div className="p-5 border-b border-slate-200/80 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
              Employee Accounts & Permissions
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Branch-isolated access · Cost & financial figures are automatically hidden from all employees
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 w-full lg:w-auto">
            <div className="relative flex-1 sm:w-56">
              <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search name or username..."
                className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950/70 pl-8 pr-3 py-1.5 text-xs text-slate-900 dark:text-slate-100 focus:border-[#12312b] dark:focus:border-emerald-500 focus:outline-none"
              />
            </div>

            <select
              value={branchFilter}
              onChange={(e) => setBranchFilter(e.target.value)}
              className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950/70 px-2.5 py-1.5 text-xs text-slate-800 dark:text-slate-200"
            >
              <option value="">All branches</option>
              {BRANCHES.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as 'all' | 'active' | 'inactive')}
              className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950/70 px-2.5 py-1.5 text-xs text-slate-800 dark:text-slate-200"
            >
              <option value="all">All statuses</option>
              <option value="active">Active only</option>
              <option value="inactive">Deactivated only</option>
            </select>
          </div>
        </div>

        {filteredEmployees.length === 0 ? (
          <div className="p-10 text-center text-sm text-slate-500 dark:text-slate-400">
            {employees.length === 0
              ? 'No employee accounts created yet. Click "Create Employee Account" to add your first branch user.'
              : 'No employees match your current search filters.'}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[840px] border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200/80 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-800/50 text-slate-500 dark:text-slate-400">
                  <th className="py-3 px-4 font-semibold">Employee</th>
                  <th className="py-3 px-4 font-semibold">Username</th>
                  <th className="py-3 px-4 font-semibold">Branch</th>
                  <th className="py-3 px-4 font-semibold">Permissions</th>
                  <th className="py-3 px-4 font-semibold">Status</th>
                  <th className="py-3 px-4 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/70">
                {filteredEmployees.map((emp) => {
                  const activePermNames = PERMISSION_LABELS.filter(
                    (p) => emp.permissions[p.key]
                  ).map((p) => p.label.replace(' Overview', '').replace(' Reports', ''));

                  return (
                    <tr
                      key={emp.uid}
                      className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition-colors"
                    >
                      <td className="py-3 px-4">
                        <div className="font-semibold text-slate-900 dark:text-slate-100">
                          {emp.displayName}
                        </div>
                        {!isSyntheticEmployeeEmail(emp.authEmail) && (
                          <div className="text-[11px] text-slate-500 dark:text-slate-400">
                            {emp.authEmail}
                          </div>
                        )}
                      </td>
                      <td className="py-3 px-4 font-mono-num font-semibold text-[#12312b] dark:text-emerald-300">
                        {emp.username}
                      </td>
                      <td className="py-3 px-4 font-medium text-slate-800 dark:text-slate-200">
                        {emp.branch}
                      </td>
                      <td className="py-3 px-4 text-slate-600 dark:text-slate-300 max-w-[260px]">
                        {activePermNames.length > 0 ? activePermNames.join(' · ') : 'No permissions'}
                      </td>
                      <td className="py-3 px-4 whitespace-nowrap">
                        <div className="font-semibold">
                          <span
                            className={
                              emp.active
                                ? 'text-emerald-700 dark:text-emerald-400'
                                : 'text-red-600 dark:text-red-400'
                            }
                          >
                            {emp.active ? 'Active' : 'Deactivated'}
                          </span>
                        </div>
                        {emp.passwordResetRequired && (
                          <div className="text-[11px] text-amber-600 dark:text-amber-400">
                            Password change pending
                          </div>
                        )}
                      </td>
                      <td className="py-3 px-4 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => openEditModal(emp)}
                            className="inline-flex items-center gap-1 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-2.5 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 cursor-pointer"
                          >
                            <Pencil className="h-3 w-3" />
                            Permissions
                          </button>

                          <button
                            type="button"
                            onClick={() => openResetModal(emp)}
                            className="inline-flex items-center gap-1 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-2.5 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 cursor-pointer"
                          >
                            <KeyRound className="h-3 w-3" />
                            Reset Password
                          </button>

                          <button
                            type="button"
                            onClick={() => void handleToggleActive(emp)}
                            className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1.5 text-xs font-semibold cursor-pointer ${
                              emp.active
                                ? 'bg-amber-50 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 hover:bg-amber-100 dark:hover:bg-amber-900/60'
                                : 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-900/60'
                            }`}
                          >
                            <Power className="h-3 w-3" />
                            {emp.active ? 'Deactivate' : 'Activate'}
                          </button>

                          <button
                            type="button"
                            onClick={() => setDeleteTarget(emp)}
                            aria-label={`Remove ${emp.username}`}
                            className="inline-flex items-center rounded-md p-1.5 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/50 cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Edit Employee Branch & Permissions Modal */}
      {editTarget && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 backdrop-blur-xs p-4"
          role="dialog"
          aria-modal="true"
        >
          <form
            onSubmit={handleSaveEdit}
            className="w-full max-w-lg rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-2xl space-y-4"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="h-5 w-5 text-[#12312b] dark:text-emerald-400" />
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                    Edit Access · {editTarget.username}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Changes take effect immediately in Firestore Security Rules
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setEditTarget(null)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Display Name
                </label>
                <input
                  type="text"
                  required
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950/70 px-3 py-2 text-sm text-slate-900 dark:text-slate-100"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Assigned Branch
                </label>
                <select
                  value={editBranch}
                  onChange={(e) => setEditBranch(e.target.value as Branch)}
                  className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950/70 px-3 py-2 text-sm text-slate-900 dark:text-slate-100"
                >
                  {BRANCHES.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <div className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                Feature Permissions
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {PERMISSION_LABELS.map((item) => (
                  <label
                    key={item.key}
                    className="flex items-start gap-2.5 rounded-lg border border-slate-200 dark:border-slate-800 p-2.5 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={editPerms[item.key]}
                      onChange={(e) =>
                        setEditPerms((prev) => ({ ...prev, [item.key]: e.target.checked }))
                      }
                      className="mt-0.5 h-4 w-4 rounded border-slate-300 text-[#12312b]"
                    />
                    <div>
                      <div className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                        {item.label}
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400">
                        {item.desc}
                      </div>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
              <button
                type="button"
                onClick={() => setEditTarget(null)}
                className="rounded-lg border border-slate-200 dark:border-slate-700 px-4 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={savingEdit}
                className="rounded-lg bg-[#12312b] hover:bg-[#19443c] dark:bg-emerald-700 dark:hover:bg-emerald-600 px-4 py-2 text-xs font-semibold text-white cursor-pointer disabled:opacity-55"
              >
                {savingEdit ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Password Reset & Credential Re-issue Modal */}
      {resetTarget && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 backdrop-blur-xs p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-lg rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <KeyRound className="h-5 w-5 text-[#12312b] dark:text-emerald-400" />
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                    Password Reset · {resetTarget.username}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {resetTarget.displayName} ({resetTarget.branch})
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setResetTarget(null)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <button
                type="button"
                disabled={resetBusy}
                onClick={() => void handleFlagPasswordReset()}
                className="flex items-center justify-center gap-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 px-3 py-2.5 text-xs font-semibold text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                Require Change on Next Login
              </button>

              {!isSyntheticEmployeeEmail(resetTarget.authEmail) && (
                <button
                  type="button"
                  disabled={resetBusy}
                  onClick={() => void handleSendResetEmail()}
                  className="flex items-center justify-center gap-2 rounded-lg border border-emerald-200 dark:border-emerald-800 bg-emerald-50/70 dark:bg-emerald-950/50 px-3 py-2.5 text-xs font-semibold text-[#12312b] dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-900/60 cursor-pointer"
                >
                  <Mail className="h-3.5 w-3.5" />
                  Send Reset Email
                </button>
              )}
            </div>

            <form
              onSubmit={handleReissueCredentials}
              className="border-t border-slate-200 dark:border-slate-800 pt-4 space-y-3"
            >
              <div>
                <div className="text-xs font-bold text-slate-900 dark:text-slate-100">
                  Forgot Password? Re-issue Fresh Login Credentials
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Creates a new Firebase Auth credential preserving branch & permissions, and forces
                  the employee to set a new password at first login.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    New Username *
                  </label>
                  <input
                    type="text"
                    required
                    value={reissueUsername}
                    onChange={(e) => setReissueUsername(e.target.value.replace(/\s+/g, ''))}
                    className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950/70 px-3 py-2 text-xs font-mono-num text-slate-900 dark:text-slate-100"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Temporary Password *
                  </label>
                  <div className="relative">
                    <input
                      type={showReissuePass ? 'text' : 'password'}
                      required
                      value={reissuePassword}
                      onChange={(e) => setReissuePassword(e.target.value)}
                      className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950/70 px-3 py-2 pr-8 text-xs font-mono-num text-slate-900 dark:text-slate-100"
                    />
                    <button
                      type="button"
                      onClick={() => setShowReissuePass((v) => !v)}
                      className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400"
                    >
                      {showReissuePass ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                    </button>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Recovery Email (optional)
                </label>
                <input
                  type="email"
                  value={reissueEmail}
                  onChange={(e) => setReissueEmail(e.target.value)}
                  placeholder="Leave blank to use local username login"
                  className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950/70 px-3 py-2 text-xs text-slate-900 dark:text-slate-100"
                />
              </div>

              {resetError && (
                <div
                  role="alert"
                  className="rounded-lg border border-red-200 dark:border-red-900/60 bg-red-50 dark:bg-red-950/50 px-3 py-2 text-xs text-red-700 dark:text-red-300"
                >
                  {resetError}
                </div>
              )}

              <div className="flex justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setResetTarget(null)}
                  className="rounded-lg border border-slate-200 dark:border-slate-700 px-3.5 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 cursor-pointer"
                >
                  Close
                </button>
                <button
                  type="submit"
                  disabled={resetBusy}
                  className="rounded-lg bg-[#12312b] hover:bg-[#19443c] dark:bg-emerald-700 dark:hover:bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white cursor-pointer disabled:opacity-55"
                >
                  {resetBusy ? 'Issuing...' : 'Re-issue Credentials'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={deleteTarget !== null}
        title="Remove Employee Account"
        message={`Remove ERP profile for "${deleteTarget?.username}" (${deleteTarget?.displayName})? They will immediately lose access to all branch records and reports.`}
        confirmLabel="Remove Employee"
        tone="danger"
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() => void handleDeleteEmployee()}
      />
    </div>
  );
}
