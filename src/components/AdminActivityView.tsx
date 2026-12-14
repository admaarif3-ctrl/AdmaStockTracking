import { useMemo, useState } from 'react';
import { Activity, Search } from 'lucide-react';
import { ActivityLogEntry } from '../types/erp';
import { BRANCHES } from '../utils/erpStore';

interface AdminActivityViewProps {
  logs: ActivityLogEntry[];
}

export function AdminActivityView({ logs }: AdminActivityViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [branchFilter, setBranchFilter] = useState('');
  const [roleFilter, setRoleFilter] = useState<'all' | 'employee' | 'admin'>('all');

  const filteredLogs = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return logs.filter((entry) => {
      if (branchFilter && entry.branch !== branchFilter) return false;
      if (roleFilter !== 'all' && entry.actorRole !== roleFilter) return false;
      if (q) {
        const hay = `${entry.actorUsername} ${entry.action} ${entry.target} ${entry.details} ${entry.branch}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [logs, searchQuery, branchFilter, roleFilter]);

  return (
    <div className="rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white/92 dark:bg-slate-900/92 backdrop-blur-md overflow-hidden">
      <div className="p-5 border-b border-slate-200/80 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <Activity className="h-5 w-5 text-[#12312b] dark:text-emerald-400 shrink-0" />
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
              Employee & Admin Activity Audit Trail
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Immutable Firestore audit records · Showing {filteredLogs.length} of {logs.length} events
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 w-full lg:w-auto">
          <div className="relative flex-1 sm:w-64">
            <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search user, action, or details..."
              className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950/70 pl-8 pr-3 py-1.5 text-xs text-slate-900 dark:text-slate-100 focus:border-[#12312b] dark:focus:border-emerald-500 focus:outline-none"
            />
          </div>

          <select
            value={branchFilter}
            onChange={(e) => setBranchFilter(e.target.value)}
            className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950/70 px-2.5 py-1.5 text-xs text-slate-800 dark:text-slate-200"
          >
            <option value="">All branches</option>
            <option value="All branches">Admin Console</option>
            {BRANCHES.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>

          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value as 'all' | 'employee' | 'admin')}
            className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950/70 px-2.5 py-1.5 text-xs text-slate-800 dark:text-slate-200"
          >
            <option value="all">All roles</option>
            <option value="employee">Employees only</option>
            <option value="admin">Super Admin only</option>
          </select>
        </div>
      </div>

      {filteredLogs.length === 0 ? (
        <div className="p-10 text-center text-sm text-slate-500 dark:text-slate-400">
          No recorded activity events match your filter criteria.
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[780px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200/80 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-800/50 text-slate-500 dark:text-slate-400">
                <th className="py-3 px-4 font-semibold">Timestamp</th>
                <th className="py-3 px-4 font-semibold">User</th>
                <th className="py-3 px-4 font-semibold">Branch</th>
                <th className="py-3 px-4 font-semibold">Action</th>
                <th className="py-3 px-4 font-semibold">Target</th>
                <th className="py-3 px-4 font-semibold">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/70">
              {filteredLogs.map((log) => (
                <tr
                  key={log.id}
                  className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition-colors"
                >
                  <td className="py-2.5 px-4 font-mono-num text-slate-500 dark:text-slate-400 whitespace-nowrap">
                    {log.createdAt.slice(0, 19).replace('T', ' ')}
                  </td>
                  <td className="py-2.5 px-4 whitespace-nowrap">
                    <span className="font-semibold text-slate-900 dark:text-slate-100">
                      {log.actorUsername}
                    </span>
                    <span className="ml-1.5 text-[11px] text-slate-500 dark:text-slate-400">
                      ({log.actorRole})
                    </span>
                  </td>
                  <td className="py-2.5 px-4 text-slate-700 dark:text-slate-300 whitespace-nowrap">
                    {log.branch}
                  </td>
                  <td className="py-2.5 px-4 font-mono-num font-semibold text-[#12312b] dark:text-emerald-300 whitespace-nowrap">
                    {log.action}
                  </td>
                  <td className="py-2.5 px-4 font-mono-num text-slate-700 dark:text-slate-300">
                    {log.target || '—'}
                  </td>
                  <td className="py-2.5 px-4 text-slate-600 dark:text-slate-300 max-w-md">
                    {log.details}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
