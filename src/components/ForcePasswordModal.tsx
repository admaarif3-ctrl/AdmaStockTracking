import { FormEvent, useState } from 'react';
import { Eye, EyeOff, KeyRound, LogOut } from 'lucide-react';
import { User } from 'firebase/auth';
import { UserProfile } from '../types/erp';
import { completeForcedPasswordChange, mapAuthError } from '../services/erpFirestore';

interface ForcePasswordModalProps {
  firebaseUser: User;
  profile: UserProfile;
  onCompleted: () => void;
  onLogout: () => void;
}

export function ForcePasswordModal({
  firebaseUser,
  profile,
  onCompleted,
  onLogout,
}: ForcePasswordModalProps) {
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [show, setShow] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (password.length < 6) {
      setError('New password must be at least 6 characters long.');
      return;
    }
    if (password !== confirm) {
      setError('Passwords do not match.');
      return;
    }

    setSubmitting(true);
    try {
      await completeForcedPasswordChange(firebaseUser, profile, password);
      onCompleted();
    } catch (err) {
      setError(mapAuthError(err).message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="force-pwd-title"
    >
      <div className="w-full max-w-md rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-7 shadow-2xl">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-50 dark:bg-emerald-950/60 text-[#12312b] dark:text-emerald-300">
            <KeyRound className="h-5 w-5" />
          </div>
          <div>
            <h2
              id="force-pwd-title"
              className="text-base font-bold text-slate-900 dark:text-slate-100"
            >
              Password Update Required
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Account: {profile.username} · {profile.branch}
            </p>
          </div>
        </div>

        <p className="mt-4 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
          Your administrator requires you to set a new private password before accessing the ERP
          workspace.
        </p>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label
              htmlFor="new-pwd-input"
              className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
            >
              New Password (min. 6 characters)
            </label>
            <div className="relative">
              <input
                id="new-pwd-input"
                type={show ? 'text' : 'password'}
                autoComplete="new-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950/70 px-3.5 py-2.5 pr-10 text-sm text-slate-900 dark:text-slate-100 focus:border-[#12312b] dark:focus:border-emerald-500 focus:outline-none"
                placeholder="Enter new password"
              />
              <button
                type="button"
                onClick={() => setShow((s) => !s)}
                aria-label={show ? 'Hide password' : 'Show password'}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
              >
                {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          <div>
            <label
              htmlFor="confirm-pwd-input"
              className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
            >
              Confirm New Password
            </label>
            <input
              id="confirm-pwd-input"
              type={show ? 'text' : 'password'}
              autoComplete="new-password"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950/70 px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 focus:border-[#12312b] dark:focus:border-emerald-500 focus:outline-none"
              placeholder="Re-enter new password"
            />
          </div>

          {error && (
            <div
              role="alert"
              className="rounded-lg border border-red-200 dark:border-red-900/60 bg-red-50 dark:bg-red-950/50 px-3 py-2 text-xs text-red-700 dark:text-red-300"
            >
              {error}
            </div>
          )}

          <div className="flex items-center justify-between gap-3 pt-2">
            <button
              type="button"
              onClick={onLogout}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 px-3.5 py-2.5 text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sign out
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="rounded-lg bg-[#12312b] hover:bg-[#19443c] dark:bg-emerald-700 dark:hover:bg-emerald-600 px-4 py-2.5 text-xs font-semibold text-white transition-colors disabled:opacity-55 cursor-pointer"
            >
              {submitting ? 'Updating...' : 'Save Password & Continue'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
