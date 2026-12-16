import { FormEvent, useState } from 'react';
import { Eye, EyeOff, Lock, Moon, ShieldCheck, Sun, User } from 'lucide-react';
import { ADMA_LOGO_GIF } from '../data/assets';
import { FIREBASE_PROJECT_ID } from '../lib/firebase';
import { mapAuthError } from '../services/erpFirestore';
import { WallpaperPreset } from '../types/erp';
import { PWAInstallButton } from './PWAInstallButton';

interface LoginViewProps {
  onLogin: (usernameOrEmail: string, password: string) => Promise<void>;
  onGoogleLogin: () => Promise<void>;
  externalError?: string;
  preset: WallpaperPreset;
  onPresetChange: (p: WallpaperPreset) => void;
}

const THEME_OPTIONS: Array<{ id: WallpaperPreset; label: string; icon: typeof Sun }> = [
  { id: 'emerald-mesh', label: 'Emerald', icon: Sun },
  { id: 'obsidian-aurora', label: 'Obsidian', icon: Moon },
];

export function LoginView({
  onLogin,
  onGoogleLogin,
  externalError = '',
  preset,
  onPresetChange,
}: LoginViewProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');
  const [providerDisabled, setProviderDisabled] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [googleSubmitting, setGoogleSubmitting] = useState(false);

  const displayedError = error || externalError;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setProviderDisabled(false);
    setSubmitting(true);
    try {
      await onLogin(username, password);
    } catch (err) {
      const mapped = mapAuthError(err);
      setError(mapped.message);
      setProviderDisabled(mapped.isProviderDisabled);
    } finally {
      setSubmitting(false);
    }
  };

  const handleGoogleClick = async () => {
    setError('');
    setProviderDisabled(false);
    setGoogleSubmitting(true);
    try {
      await onGoogleLogin();
    } catch (err) {
      const mapped = mapAuthError(err);
      setError(mapped.message);
    } finally {
      setGoogleSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-[440px] rounded-xl border border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl p-7 sm:p-9 shadow-2xl shadow-slate-900/10 dark:shadow-black/40">
        <div className="flex flex-col items-center text-center">
          <img
            src={ADMA_LOGO_GIF}
            alt="Adma Shamran Trading Co. Logo"
            referrerPolicy="no-referrer"
            className="h-20 w-auto object-contain mb-3 dark:brightness-110"
          />
          <p className="text-xs font-medium tracking-wider text-slate-500 dark:text-slate-400">
            Adma Shamran Trading Co.
          </p>
          <h1 className="mt-1.5 text-2xl sm:text-3xl font-bold tracking-tight text-[#12312b] dark:text-emerald-100">
            Branch Stock Control ERP
          </h1>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
            Expiry · Damage · Near Expiry Reporting Portal
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-7 space-y-4">
          <div>
            <label
              htmlFor="login-id"
              className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
            >
              Username or Admin Email
            </label>
            <div className="relative">
              <User className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                id="login-id"
                type="text"
                autoComplete="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter assigned username or admin email"
                className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950/70 pl-10 pr-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:border-[#12312b] dark:focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-[#12312b]/15 dark:focus:ring-emerald-500/20"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="login-password"
              className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
            >
              Password
            </label>
            <div className="relative">
              <Lock className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                id="login-password"
                type={showPass ? 'text' : 'password'}
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950/70 pl-10 pr-10 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:border-[#12312b] dark:focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-[#12312b]/15 dark:focus:ring-emerald-500/20"
              />
              <button
                type="button"
                onClick={() => setShowPass((v) => !v)}
                aria-label={showPass ? 'Hide password' : 'Show password'}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
              >
                {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {displayedError && (
            <div
              role="alert"
              className="rounded-lg border border-red-200 dark:border-red-900/60 bg-red-50 dark:bg-red-950/50 px-3.5 py-2.5 text-xs font-medium text-red-700 dark:text-red-300 space-y-1"
            >
              <div>{displayedError}</div>
              {providerDisabled && (
                <div className="text-[11px] text-amber-800 dark:text-amber-300 pt-1 border-t border-red-200/70 dark:border-red-900/40">
                  Firebase Project: <code className="font-mono-num">{FIREBASE_PROJECT_ID}</code> →
                  Authentication → Sign-in method → Enable Email/Password.
                </div>
              )}
            </div>
          )}

          <button
            type="submit"
            disabled={submitting || googleSubmitting}
            className="w-full rounded-lg bg-[#12312b] hover:bg-[#19443c] dark:bg-emerald-700 dark:hover:bg-emerald-600 py-2.5 px-4 text-sm font-semibold text-white transition-colors disabled:opacity-60 cursor-pointer"
          >
            {submitting ? 'Authenticating...' : 'Sign in to ERP'}
          </button>
        </form>

        <div className="mt-5 flex items-center gap-3">
          <div className="h-px flex-1 bg-slate-200 dark:bg-slate-800" />
          <span className="text-[11px] font-medium text-slate-400 dark:text-slate-500">
            Super Admin Access
          </span>
          <div className="h-px flex-1 bg-slate-200 dark:bg-slate-800" />
        </div>

        <button
          type="button"
          onClick={() => void handleGoogleClick()}
          disabled={submitting || googleSubmitting}
          className="mt-4 w-full inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950/70 hover:bg-slate-50 dark:hover:bg-slate-800 py-2.5 px-4 text-xs font-semibold text-slate-700 dark:text-slate-200 transition-colors disabled:opacity-60 cursor-pointer"
        >
          <ShieldCheck className="h-4 w-4 text-[#12312b] dark:text-emerald-400" />
          {googleSubmitting ? 'Verifying Google account...' : 'Sign in as Super Admin (Google)'}
        </button>

        <p className="mt-4 text-center text-[11px] text-slate-500 dark:text-slate-400">
          Employee accounts are provisioned exclusively by the Super Admin.
        </p>

        <div className="mt-3 empty:hidden">
          <PWAInstallButton />
        </div>

        <div className="mt-5 pt-4 border-t border-slate-200 dark:border-slate-800">
          <div className="grid grid-cols-2 gap-1 rounded-lg bg-slate-100 dark:bg-slate-800 p-1">
            {THEME_OPTIONS.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onPresetChange(item.id)}
                  className={`inline-flex items-center justify-center gap-1.5 rounded-md py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    preset === item.id
                      ? 'bg-white dark:bg-slate-900 text-[#12312b] dark:text-emerald-300 shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
