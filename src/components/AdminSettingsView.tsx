import { FormEvent, useState } from 'react';
import { Eye, EyeOff, KeyRound, Lock, ShieldCheck, UserCheck } from 'lucide-react';
import { auth, FIREBASE_PROJECT_ID } from '../lib/firebase';
import {
  linkOrUpdateAdminPassword,
  mapAuthError,
  updateAdminDisplayProfile,
} from '../services/erpFirestore';
import { UserProfile } from '../types/erp';

interface AdminSettingsViewProps {
  admin: UserProfile;
  onProfileUpdated: (displayName: string) => void;
  onNotify: (msg: string, tone?: 'success' | 'error') => void;
}

export function AdminSettingsView({
  admin,
  onProfileUpdated,
  onNotify,
}: AdminSettingsViewProps) {
  const [displayName, setDisplayName] = useState(admin.displayName);
  const [savingName, setSavingName] = useState(false);

  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [savingPass, setSavingPass] = useState(false);
  const [passError, setPassError] = useState('');

  const hasEmailPasswordLinked =
    auth.currentUser?.providerData.some((p) => p.providerId === 'password') ?? false;

  const handleSaveProfile = async (e: FormEvent) => {
    e.preventDefault();
    setSavingName(true);
    try {
      await updateAdminDisplayProfile(admin, displayName);
      onProfileUpdated(displayName.trim());
      onNotify('Super Admin profile updated.', 'success');
    } catch (err) {
      onNotify(mapAuthError(err).message, 'error');
    } finally {
      setSavingName(false);
    }
  };

  const handleSavePassword = async (e: FormEvent) => {
    e.preventDefault();
    setPassError('');
    if (newPassword.length < 6) {
      setPassError('Password must be at least 6 characters.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setPassError('Passwords do not match.');
      return;
    }
    if (!auth.currentUser) {
      setPassError('No active Firebase Auth session.');
      return;
    }
    setSavingPass(true);
    try {
      const mode = await linkOrUpdateAdminPassword(auth.currentUser, admin, newPassword);
      setNewPassword('');
      setConfirmPassword('');
      onNotify(
        mode === 'linked'
          ? `Password login enabled for ${admin.authEmail}.`
          : 'Super Admin password updated successfully.',
        'success'
      );
    } catch (err) {
      setPassError(mapAuthError(err).message);
    } finally {
      setSavingPass(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <div className="lg:col-span-7 space-y-6">
        {/* Super Admin Profile */}
        <form
          onSubmit={handleSaveProfile}
          className="rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white/92 dark:bg-slate-900/92 backdrop-blur-md p-6 space-y-4"
        >
          <div className="flex items-center gap-2.5 border-b border-slate-100 dark:border-slate-800 pb-3.5">
            <UserCheck className="h-5 w-5 text-[#12312b] dark:text-emerald-400" />
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
                Single Super Admin Profile
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Locked to verified administrator account ({admin.authEmail})
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Administrator Email
              </label>
              <input
                type="text"
                disabled
                value={admin.authEmail}
                className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/40 px-3 py-2 text-sm text-slate-500 dark:text-slate-400"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Display Name
              </label>
              <input
                type="text"
                required
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950/70 px-3 py-2 text-sm text-slate-900 dark:text-slate-100 focus:border-[#12312b] dark:focus:border-emerald-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={savingName}
              className="rounded-lg bg-[#12312b] hover:bg-[#19443c] dark:bg-emerald-700 dark:hover:bg-emerald-600 px-4 py-2 text-xs font-semibold text-white transition-colors cursor-pointer disabled:opacity-55"
            >
              {savingName ? 'Saving...' : 'Update Profile'}
            </button>
          </div>
        </form>

        {/* Link or Update Email/Password for Super Admin */}
        <form
          onSubmit={handleSavePassword}
          className="rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white/92 dark:bg-slate-900/92 backdrop-blur-md p-6 space-y-4"
        >
          <div className="flex items-center gap-2.5 border-b border-slate-100 dark:border-slate-800 pb-3.5">
            <KeyRound className="h-5 w-5 text-[#12312b] dark:text-emerald-400" />
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
                {hasEmailPasswordLinked
                  ? 'Change Super Admin Password'
                  : 'Enable Email & Password Login'}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {hasEmailPasswordLinked
                  ? `Update your password for ${admin.authEmail}`
                  : `Link a password so you can also sign in using ${admin.authEmail} + password`}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                New Password
              </label>
              <div className="relative">
                <input
                  type={showPass ? 'text' : 'password'}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Min. 6 characters"
                  className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950/70 px-3 py-2 pr-9 text-sm text-slate-900 dark:text-slate-100 focus:border-[#12312b] dark:focus:border-emerald-500 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPass((v) => !v)}
                  aria-label={showPass ? 'Hide password' : 'Show password'}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400"
                >
                  {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Confirm Password
              </label>
              <input
                type={showPass ? 'text' : 'password'}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-enter password"
                className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950/70 px-3 py-2 text-sm text-slate-900 dark:text-slate-100 focus:border-[#12312b] dark:focus:border-emerald-500 focus:outline-none"
              />
            </div>
          </div>

          {passError && (
            <div
              role="alert"
              className="rounded-lg border border-red-200 dark:border-red-900/60 bg-red-50 dark:bg-red-950/50 px-3 py-2 text-xs text-red-700 dark:text-red-300"
            >
              {passError}
            </div>
          )}

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={savingPass}
              className="rounded-lg bg-[#12312b] hover:bg-[#19443c] dark:bg-emerald-700 dark:hover:bg-emerald-600 px-4 py-2 text-xs font-semibold text-white transition-colors cursor-pointer disabled:opacity-55"
            >
              {savingPass
                ? 'Saving...'
                : hasEmailPasswordLinked
                ? 'Update Password'
                : 'Enable Password Sign-In'}
            </button>
          </div>
        </form>
      </div>

      {/* Security Architecture Summary */}
      <div className="lg:col-span-5">
        <div className="rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white/92 dark:bg-slate-900/92 backdrop-blur-md p-6 space-y-4">
          <div className="flex items-center gap-2.5 border-b border-slate-100 dark:border-slate-800 pb-3.5">
            <ShieldCheck className="h-5 w-5 text-[#12312b] dark:text-emerald-400" />
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
                Security & Access Controls
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Enforced server-side in Cloud Firestore Rules
              </p>
            </div>
          </div>

          <ul className="space-y-3 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
            <li className="flex items-start gap-2.5">
              <Lock className="h-4 w-4 shrink-0 mt-0.5 text-emerald-700 dark:text-emerald-400" />
              <span>
                <strong>Single Super Admin Lock:</strong> Only one Super Admin slot exists in{' '}
                <code className="font-mono-num">system/superAdmin</code>. No user or rule can
                create a second administrator.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <Lock className="h-4 w-4 shrink-0 mt-0.5 text-emerald-700 dark:text-emerald-400" />
              <span>
                <strong>No Self-Registration:</strong> Unrecognized accounts are rejected at sign-in
                and cannot read or write any branch records.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <Lock className="h-4 w-4 shrink-0 mt-0.5 text-emerald-700 dark:text-emerald-400" />
              <span>
                <strong>Branch & Permission Isolation:</strong> Employees are restricted by backend
                rules to their assigned branch and active permissions.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <Lock className="h-4 w-4 shrink-0 mt-0.5 text-emerald-700 dark:text-emerald-400" />
              <span>
                <strong>Firebase Authentication Checklist:</strong> Ensure{' '}
                <strong>Email/Password</strong> is enabled under Authentication → Sign-in method in
                project <code className="font-mono-num">{FIREBASE_PROJECT_ID}</code> so branch
                employees can log in.
              </span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
