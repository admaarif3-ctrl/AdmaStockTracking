import { useMemo } from 'react';
import { ArrowRight, Building2, Calendar, FileSpreadsheet, Layers, PackageX, TrendingDown } from 'lucide-react';
import { Branch, PageId, ReportCategory, SubmittedReport, UserSession } from '../types/erp';
import {
  BRANCHES,
  CATEGORIES,
  calcCartonEquivalent,
  calcLineCost,
  formatMonthName,
  formatQty,
  formatSAR,
  getReportMonth,
  summarizeItems,
} from '../utils/erpStore';

interface DashboardViewProps {
  session: UserSession;
  allReports: SubmittedReport[];
  filteredReports: SubmittedReport[];
  availableMonths: string[];
  selectedMonth: string;
  onSelectMonth: (month: string) => void;
  onNavigate: (page: PageId, branchFilter?: Branch) => void;
}

const CAT_COLORS: Record<ReportCategory, { bar: string; text: string; dot: string }> = {
  Expired: {
    bar: 'bg-rose-600 dark:bg-rose-500',
    text: 'text-rose-700 dark:text-rose-400',
    dot: 'bg-rose-600 dark:bg-rose-400',
  },
  Damaged: {
    bar: 'bg-amber-600 dark:bg-amber-500',
    text: 'text-amber-700 dark:text-amber-400',
    dot: 'bg-amber-600 dark:bg-amber-400',
  },
  'Near Expiry': {
    bar: 'bg-teal-600 dark:bg-teal-500',
    text: 'text-teal-700 dark:text-teal-400',
    dot: 'bg-teal-600 dark:bg-teal-400',
  },
};

export function DashboardView({
  session,
  allReports,
  filteredReports,
  availableMonths,
  selectedMonth,
  onSelectMonth,
  onNavigate,
}: DashboardViewProps) {
  const isAdmin = session.role === 'admin';
  const visibleBranches: Branch[] = isAdmin ? BRANCHES : [session.branch as Branch];

  const flatItems = useMemo(
    () =>
      filteredReports.flatMap((r) =>
        r.items.map((item) => ({
          ...item,
          branch: r.branch,
          date: r.submittedAt.slice(0, 10),
        }))
      ),
    [filteredReports]
  );

  const periodStats = useMemo(() => {
    const totalCost = flatItems.reduce((acc, i) => acc + calcLineCost(i), 0);
    const totalCtn = flatItems.reduce((acc, i) => acc + calcCartonEquivalent(i), 0);
    const byCat: Record<
      ReportCategory,
      { cost: number; ctn: number; ctnRaw: number; loose: number; lines: number }
    > = {
      Expired: { cost: 0, ctn: 0, ctnRaw: 0, loose: 0, lines: 0 },
      Damaged: { cost: 0, ctn: 0, ctnRaw: 0, loose: 0, lines: 0 },
      'Near Expiry': { cost: 0, ctn: 0, ctnRaw: 0, loose: 0, lines: 0 },
    };

    for (const item of flatItems) {
      byCat[item.category].cost += calcLineCost(item);
      byCat[item.category].ctn += calcCartonEquivalent(item);
      byCat[item.category].ctnRaw += item.ctn;
      byCat[item.category].loose += item.loose;
      byCat[item.category].lines += 1;
    }

    const sortedCats = [...CATEGORIES].sort((a, b) => byCat[b].cost - byCat[a].cost);
    const topCategory = totalCost > 0 ? sortedCats[0] : null;
    const activeBranches = new Set(filteredReports.map((r) => r.branch)).size;

    return {
      totalCost,
      totalCtn,
      reportCount: filteredReports.length,
      lineCount: flatItems.length,
      byCat,
      topCategory,
      activeBranches,
    };
  }, [flatItems, filteredReports]);

  const branchCards = useMemo(() => {
    return visibleBranches.map((branch) => {
      const bReports = filteredReports.filter((r) => r.branch === branch);
      const bItems = flatItems.filter((i) => i.branch === branch);
      const sum = summarizeItems(bItems);
      const catCost: Record<ReportCategory, number> = {
        Expired: 0,
        Damaged: 0,
        'Near Expiry': 0,
      };
      for (const item of bItems) {
        catCost[item.category] += calcLineCost(item);
      }
      return {
        branch,
        reportCount: bReports.length,
        lastDate: bReports.length > 0 ? bReports[0].submittedAt.slice(0, 10) : null,
        summary: sum,
        catCost,
      };
    });
  }, [visibleBranches, filteredReports, flatItems]);

  const monthlyMatrix = useMemo(() => {
    return availableMonths.map((month) => {
      const monthReps = allReports.filter((r) => getReportMonth(r) === month);
      const totalCost = monthReps.reduce(
        (acc, r) => acc + r.items.reduce((s, i) => s + calcLineCost(i), 0),
        0
      );
      const totalCtn = monthReps.reduce(
        (acc, r) => acc + r.items.reduce((s, i) => s + calcCartonEquivalent(i), 0),
        0
      );
      const perBranch = visibleBranches.map((branch) => {
        const br = monthReps.filter((r) => r.branch === branch);
        const cost = br.reduce(
          (acc, r) => acc + r.items.reduce((s, i) => s + calcLineCost(i), 0),
          0
        );
        const ctn = br.reduce(
          (acc, r) => acc + r.items.reduce((s, i) => s + calcCartonEquivalent(i), 0),
          0
        );
        return { branch, count: br.length, cost, ctn };
      });
      return {
        month,
        reportCount: monthReps.length,
        totalCost,
        totalCtn,
        perBranch,
      };
    });
  }, [availableMonths, allReports, visibleBranches]);

  const maxBranchCost = Math.max(1, ...branchCards.map((b) => b.summary.cost));
  const avgLossPerCtn =
    periodStats.totalCtn > 0 ? periodStats.totalCost / periodStats.totalCtn : 0;

  return (
    <div className="space-y-6">
      {/* Executive KPI Strip */}
      {isAdmin ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 dark:divide-slate-800 rounded-lg border border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md overflow-hidden">
          <div className="p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
                <span>Total Stock Loss</span>
                <TrendingDown className="h-4 w-4 text-slate-400 dark:text-slate-500" />
              </div>
              <div className="mt-2.5 flex items-baseline gap-2">
                <span className="font-mono-num text-2xl sm:text-[28px] font-bold tracking-tight text-[#12312b] dark:text-emerald-200">
                  {formatSAR(periodStats.totalCost)}
                </span>
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  SAR
                </span>
              </div>
            </div>
            <div className="mt-3.5 pt-3 border-t border-slate-100 dark:border-slate-800/80 space-y-2">
              <div className="h-1.5 w-full overflow-hidden rounded-xs bg-slate-100 dark:bg-slate-800 flex">
                {periodStats.totalCost > 0 &&
                  CATEGORIES.map((cat) => {
                    const pct = (periodStats.byCat[cat].cost / periodStats.totalCost) * 100;
                    return (
                      <div
                        key={cat}
                        style={{ width: `${pct}%` }}
                        className={`h-full ${CAT_COLORS[cat].bar}`}
                      />
                    );
                  })}
              </div>
              <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                <span>{formatMonthName(selectedMonth)}</span>
                <span className="font-mono-num font-medium text-slate-700 dark:text-slate-300">
                  {periodStats.lineCount} line items
                </span>
              </div>
            </div>
          </div>

          <div className="p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
                <span>Total Volume Affected</span>
                <Layers className="h-4 w-4 text-slate-400 dark:text-slate-500" />
              </div>
              <div className="mt-2.5 flex items-baseline gap-2">
                <span className="font-mono-num text-2xl sm:text-[28px] font-bold tracking-tight text-slate-900 dark:text-slate-100">
                  {formatQty(periodStats.totalCtn)}
                </span>
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  CTN eq.
                </span>
              </div>
            </div>
            <div className="mt-3.5 pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
              <span>Avg. unit impact</span>
              <span className="font-mono-num font-medium text-slate-700 dark:text-slate-300">
                {formatSAR(avgLossPerCtn)} SAR / CTN
              </span>
            </div>
          </div>

          <div className="p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
                <span>Submitted Reports</span>
                <Building2 className="h-4 w-4 text-slate-400 dark:text-slate-500" />
              </div>
              <div className="mt-2.5 flex items-baseline gap-2">
                <span className="font-mono-num text-2xl sm:text-[28px] font-bold tracking-tight text-slate-900 dark:text-slate-100">
                  {periodStats.reportCount}
                </span>
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  {periodStats.reportCount === 1 ? 'report' : 'reports'}
                </span>
              </div>
            </div>
            <div className="mt-3.5 pt-3 border-t border-slate-100 dark:border-slate-800/80 space-y-2">
              <div className="h-1.5 w-full overflow-hidden rounded-xs bg-slate-100 dark:bg-slate-800">
                <div
                  style={{
                    width: `${Math.round((periodStats.activeBranches / BRANCHES.length) * 100)}%`,
                  }}
                  className="h-full bg-[#12312b] dark:bg-emerald-500"
                />
              </div>
              <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                <span>Branch coverage</span>
                <span className="font-mono-num font-medium text-slate-700 dark:text-slate-300">
                  {periodStats.activeBranches} / {BRANCHES.length} branches
                </span>
              </div>
            </div>
          </div>

          <div className="p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
                <span>Primary Loss Category</span>
                <PackageX className="h-4 w-4 text-slate-400 dark:text-slate-500" />
              </div>
              <div className="mt-2.5 flex items-baseline gap-2">
                <span
                  className={`text-2xl sm:text-[28px] font-bold tracking-tight ${
                    periodStats.topCategory
                      ? CAT_COLORS[periodStats.topCategory].text
                      : 'text-slate-400 dark:text-slate-500'
                  }`}
                >
                  {periodStats.topCategory || 'No data'}
                </span>
              </div>
            </div>
            <div className="mt-3.5 pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
              {periodStats.topCategory ? (
                <>
                  <span className="font-mono-num">
                    {formatSAR(periodStats.byCat[periodStats.topCategory].cost)} SAR
                  </span>
                  <span className="font-mono-num font-semibold text-slate-700 dark:text-slate-300">
                    {Math.round(
                      (periodStats.byCat[periodStats.topCategory].cost /
                        Math.max(1, periodStats.totalCost)) *
                        100
                    )}
                    % share
                  </span>
                </>
              ) : (
                <span>No submissions in selected period</span>
              )}
            </div>
          </div>
        </div>
      ) : (
        /* Branch KPI Strip — Quantity Only (Expired / Damaged / Near Expiry) */
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 dark:divide-slate-800 rounded-lg border border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md overflow-hidden">
          <div className="p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
                <span>Total Stock Qty</span>
                <Layers className="h-4 w-4 text-slate-400 dark:text-slate-500" />
              </div>
              <div className="mt-2.5 flex items-baseline gap-2">
                <span className="font-mono-num text-2xl sm:text-[28px] font-bold tracking-tight text-[#12312b] dark:text-emerald-200">
                  {formatQty(periodStats.totalCtn)}
                </span>
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  CTN eq.
                </span>
              </div>
            </div>
            <div className="mt-3.5 pt-3 border-t border-slate-100 dark:border-slate-800/80 space-y-2">
              <div className="h-1.5 w-full overflow-hidden rounded-xs bg-slate-100 dark:bg-slate-800 flex">
                {periodStats.totalCtn > 0 &&
                  CATEGORIES.map((cat) => {
                    const pct = (periodStats.byCat[cat].ctn / periodStats.totalCtn) * 100;
                    return (
                      <div
                        key={cat}
                        style={{ width: `${pct}%` }}
                        className={`h-full ${CAT_COLORS[cat].bar}`}
                      />
                    );
                  })}
              </div>
              <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                <span>{periodStats.reportCount} reports</span>
                <span className="font-mono-num font-medium text-slate-700 dark:text-slate-300">
                  {periodStats.lineCount} line items
                </span>
              </div>
            </div>
          </div>

          {CATEGORIES.map((cat) => {
            const info = periodStats.byCat[cat];
            const sharePct =
              periodStats.totalCtn > 0
                ? Math.round((info.ctn / periodStats.totalCtn) * 100)
                : 0;
            return (
              <div key={cat} className="p-5 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
                    <span className="inline-flex items-center gap-2">
                      <span className={`h-2 w-2 rounded-full ${CAT_COLORS[cat].dot}`} />
                      {cat} Qty
                    </span>
                    <PackageX className="h-4 w-4 text-slate-400 dark:text-slate-500" />
                  </div>
                  <div className="mt-2.5 flex items-baseline gap-2">
                    <span className={`font-mono-num text-2xl sm:text-[28px] font-bold tracking-tight ${CAT_COLORS[cat].text}`}>
                      {formatQty(info.ctn)}
                    </span>
                    <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      CTN eq.
                    </span>
                  </div>
                </div>
                <div className="mt-3.5 pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 font-mono-num">
                  <span>
                    {info.ctnRaw} CTN · {info.loose} loose
                  </span>
                  <span className="font-semibold text-slate-700 dark:text-slate-300">
                    {info.lines} items ({sharePct}%)
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Section Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
            Branch Operations Overview
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {formatMonthName(selectedMonth)} · Select a branch ledger to inspect submitted reports
          </p>
        </div>
        <div className="flex items-center gap-2">
          {(isAdmin || session.permissions.viewReports) && (
            <button
              type="button"
              onClick={() => onNavigate('entries')}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white/95 dark:bg-slate-800/95 px-3.5 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              View all reports
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          )}
          {(isAdmin || session.permissions.exportExcel) && (
            <button
              type="button"
              onClick={() => onNavigate('exports')}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#12312b] hover:bg-[#19443c] dark:bg-emerald-700 dark:hover:bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <FileSpreadsheet className="h-3.5 w-3.5" />
              Export Excel
            </button>
          )}
        </div>
      </div>

      {/* Branch Cards Grid */}
      <div
        className={`grid gap-4 ${
          isAdmin ? 'grid-cols-1 sm:grid-cols-2 xl:grid-cols-4' : 'grid-cols-1 max-w-2xl'
        }`}
      >
        {branchCards.map((card) => {
          const canOpenReports = isAdmin || session.permissions.viewReports;
          const total = isAdmin ? card.summary.cost || 0 : card.summary.totalCtn || 0;
          const expPct =
            total > 0
              ? ((isAdmin ? card.catCost.Expired : card.summary.Expired) / total) * 100
              : 0;
          const dmgPct =
            total > 0
              ? ((isAdmin ? card.catCost.Damaged : card.summary.Damaged) / total) * 100
              : 0;
          const nearPct =
            total > 0
              ? ((isAdmin ? card.catCost['Near Expiry'] : card.summary['Near Expiry']) / total) *
                100
              : 0;

          return (
            <div
              key={card.branch}
              onClick={() => {
                if (canOpenReports) onNavigate('entries', card.branch);
              }}
              role={canOpenReports ? 'button' : undefined}
              tabIndex={canOpenReports ? 0 : undefined}
              onKeyDown={(e) => {
                if (canOpenReports && (e.key === 'Enter' || e.key === ' ')) {
                  e.preventDefault();
                  onNavigate('entries', card.branch);
                }
              }}
              className={`group rounded-lg border border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md overflow-hidden transition-colors ${
                canOpenReports
                  ? 'cursor-pointer hover:border-[#12312b]/50 dark:hover:border-emerald-500/50'
                  : ''
              }`}
            >
              <div className="flex items-center justify-between gap-2 px-4 py-3 border-b border-slate-100 dark:border-slate-800 bg-slate-50/75 dark:bg-slate-800/40">
                <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 group-hover:text-[#12312b] dark:group-hover:text-emerald-300 transition-colors">
                  {card.branch}
                </h3>
                <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400 font-mono-num">
                  {card.reportCount} {card.reportCount === 1 ? 'report' : 'reports'}
                </span>
              </div>

              <div className="p-4">
                <div>
                  <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    {isAdmin ? 'Reported Cost' : 'Total Stock Affected'}
                  </span>
                  <div className="mt-0.5 flex items-baseline gap-1.5">
                    <span className="font-mono-num text-xl font-bold text-[#12312b] dark:text-emerald-200">
                      {isAdmin ? formatSAR(card.summary.cost) : formatQty(card.summary.totalCtn)}
                    </span>
                    <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                      {isAdmin ? 'SAR' : 'CTN eq.'}
                    </span>
                  </div>
                </div>

                {/* Stacked category bar */}
                <div className="mt-3 h-1.5 w-full overflow-hidden rounded-xs bg-slate-100 dark:bg-slate-800 flex">
                  {total > 0 && (
                    <>
                      <div
                        style={{ width: `${expPct}%` }}
                        className="h-full bg-rose-600 dark:bg-rose-500"
                        title={
                          isAdmin
                            ? `Expired: ${formatSAR(card.catCost.Expired)} SAR`
                            : `Expired: ${formatQty(card.summary.Expired)} CTN`
                        }
                      />
                      <div
                        style={{ width: `${dmgPct}%` }}
                        className="h-full bg-amber-500 dark:bg-amber-400"
                        title={
                          isAdmin
                            ? `Damaged: ${formatSAR(card.catCost.Damaged)} SAR`
                            : `Damaged: ${formatQty(card.summary.Damaged)} CTN`
                        }
                      />
                      <div
                        style={{ width: `${nearPct}%` }}
                        className="h-full bg-teal-600 dark:bg-teal-400"
                        title={
                          isAdmin
                            ? `Near Expiry: ${formatSAR(card.catCost['Near Expiry'])} SAR`
                            : `Near Expiry: ${formatQty(card.summary['Near Expiry'])} CTN`
                        }
                      />
                    </>
                  )}
                </div>

                <div className="mt-3.5 space-y-1.5 border-t border-slate-100 dark:border-slate-800 pt-3 text-xs">
                  {CATEGORIES.map((cat) => (
                    <div key={cat} className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-2 text-slate-600 dark:text-slate-300">
                        <span className={`h-1.5 w-1.5 rounded-full ${CAT_COLORS[cat].dot}`} />
                        {cat}
                      </span>
                      <span className="font-mono-num font-semibold text-slate-900 dark:text-slate-100">
                        {formatQty(card.summary[cat])}{' '}
                        <span className="text-[10px] font-normal text-slate-400">CTN</span>
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-3 border-t border-slate-100 dark:border-slate-800 pt-2.5 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                  <span>Last submission</span>
                  <span className="font-mono-num">{card.lastDate || '—'}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Category & Branch Analytics Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md overflow-hidden">
          <div className="px-5 py-3.5 border-b border-slate-100 dark:border-slate-800 bg-slate-50/75 dark:bg-slate-800/40">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              {isAdmin ? 'Loss Breakdown by Category' : 'Stock Quantity by Category'}
            </h3>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              {isAdmin
                ? 'Share of total financial loss across reporting categories'
                : 'Share of total carton volume across reporting categories'}
            </p>
          </div>

          <div className="p-5 space-y-4">
            {CATEGORIES.map((cat) => {
              const info = periodStats.byCat[cat];
              const pct = isAdmin
                ? periodStats.totalCost > 0
                  ? Math.round((info.cost / periodStats.totalCost) * 100)
                  : 0
                : periodStats.totalCtn > 0
                ? Math.round((info.ctn / periodStats.totalCtn) * 100)
                : 0;
              return (
                <div key={cat} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="inline-flex items-center gap-2 font-semibold text-slate-700 dark:text-slate-200">
                      <span className={`h-2 w-2 rounded-full ${CAT_COLORS[cat].dot}`} />
                      {cat}
                    </span>
                    <span className="font-mono-num text-slate-600 dark:text-slate-300">
                      {isAdmin
                        ? `${formatSAR(info.cost)} SAR · ${formatQty(info.ctn)} CTN (${pct}%)`
                        : `${formatQty(info.ctn)} CTN · ${info.lines} items (${pct}%)`}
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-xs bg-slate-100 dark:bg-slate-800">
                    <div
                      className={`h-full rounded-xs transition-all duration-300 ${CAT_COLORS[cat].bar}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-7 rounded-lg border border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md overflow-hidden">
          {isAdmin ? (
            <>
              <div className="px-5 py-3.5 border-b border-slate-100 dark:border-slate-800 bg-slate-50/75 dark:bg-slate-800/40">
                <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                  Branch Exposure Comparison
                </h3>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  Relative SAR loss volume for {formatMonthName(selectedMonth)}
                </p>
              </div>

              <div className="p-5 space-y-4">
                {branchCards.map((card) => {
                  const widthPct =
                    card.summary.cost > 0
                      ? Math.max(3, Math.round((card.summary.cost / maxBranchCost) * 100))
                      : 0;
                  const sharePct =
                    periodStats.totalCost > 0
                      ? Math.round((card.summary.cost / periodStats.totalCost) * 100)
                      : 0;
                  return (
                    <div key={card.branch} className="grid grid-cols-12 items-center gap-3 text-xs">
                      <div className="col-span-3 sm:col-span-2 font-semibold text-slate-700 dark:text-slate-200 truncate">
                        {card.branch}
                      </div>
                      <div className="col-span-5 sm:col-span-6">
                        <div className="h-2.5 w-full overflow-hidden rounded-xs bg-slate-100 dark:bg-slate-800">
                          <div
                            className="h-full rounded-xs bg-[#12312b] dark:bg-emerald-500 transition-all duration-300"
                            style={{ width: `${widthPct}%` }}
                          />
                        </div>
                      </div>
                      <div className="col-span-4 sm:col-span-4 text-right font-mono-num">
                        <span className="font-semibold text-slate-900 dark:text-slate-100">
                          {formatSAR(card.summary.cost)} SAR
                        </span>
                        <span className="ml-1.5 text-[11px] text-slate-400 dark:text-slate-500">
                          ({sharePct}%)
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          ) : (
            <>
              <div className="px-5 py-3.5 border-b border-slate-100 dark:border-slate-800 bg-slate-50/75 dark:bg-slate-800/40">
                <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                  Submitted Reports Quantity Summary
                </h3>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  Recent submissions for {session.branch} · {formatMonthName(selectedMonth)}
                </p>
              </div>

              {filteredReports.length === 0 ? (
                <div className="p-8 text-center text-xs text-slate-500 dark:text-slate-400">
                  No submitted reports in {formatMonthName(selectedMonth)}.
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse text-left text-xs">
                    <thead>
                      <tr className="border-b border-slate-100 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40 text-slate-500 dark:text-slate-400">
                        <th className="py-2.5 px-4 font-semibold">Report</th>
                        <th className="py-2.5 px-3 font-semibold text-right">Expired</th>
                        <th className="py-2.5 px-3 font-semibold text-right">Damaged</th>
                        <th className="py-2.5 px-3 font-semibold text-right">Near Exp.</th>
                        <th className="py-2.5 px-4 font-semibold text-right">Total CTN</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800/70">
                      {filteredReports.slice(0, 5).map((r) => {
                        const s = summarizeItems(r.items);
                        return (
                          <tr
                            key={r.id}
                            onClick={() => onNavigate('entries', r.branch)}
                            className="cursor-pointer hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors"
                          >
                            <td className="py-2.5 px-4">
                              <div className="font-mono-num font-semibold text-slate-900 dark:text-slate-100">
                                {r.id}
                              </div>
                              <div className="font-mono-num text-[11px] text-slate-500 dark:text-slate-400">
                                {r.submittedAt.slice(0, 10)} · {r.items.length} items
                              </div>
                            </td>
                            <td className="py-2.5 px-3 text-right font-mono-num text-rose-700 dark:text-rose-400">
                              {formatQty(s.Expired)}
                            </td>
                            <td className="py-2.5 px-3 text-right font-mono-num text-amber-700 dark:text-amber-400">
                              {formatQty(s.Damaged)}
                            </td>
                            <td className="py-2.5 px-3 text-right font-mono-num text-teal-700 dark:text-teal-400">
                              {formatQty(s['Near Expiry'])}
                            </td>
                            <td className="py-2.5 px-4 text-right font-mono-num font-bold text-[#12312b] dark:text-emerald-300">
                              {formatQty(s.totalCtn)}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Monthly Summary Matrix Table */}
      <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 border-b border-slate-200 dark:border-slate-800 bg-slate-50/75 dark:bg-slate-800/40">
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              Monthly Summary Ledger
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {isAdmin
                ? 'Reports and total SAR cost by branch and month · Click a row to filter dashboard'
                : 'Reports and total stock quantity (CTN eq.) by month · Click a row to filter dashboard'}
            </p>
          </div>
          {selectedMonth !== '' && (
            <button
              type="button"
              onClick={() => onSelectMonth('')}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <Calendar className="h-3.5 w-3.5" />
              Show all months
            </button>
          )}
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-800/60 text-slate-500 dark:text-slate-400">
                <th className="py-2.5 px-5 font-semibold">Month</th>
                {visibleBranches.map((b) => (
                  <th key={b} className="py-2.5 px-4 font-semibold text-right">
                    {b}
                  </th>
                ))}
                <th className="py-2.5 px-5 font-semibold text-right">
                  {isAdmin ? 'Total (SAR)' : 'Total (CTN eq.)'}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/70">
              {monthlyMatrix.map((row) => {
                const isSelected = row.month === selectedMonth;
                return (
                  <tr
                    key={row.month}
                    onClick={() => onSelectMonth(row.month)}
                    className={`cursor-pointer transition-colors ${
                      isSelected
                        ? 'bg-emerald-50/80 dark:bg-emerald-950/35'
                        : 'hover:bg-slate-50/80 dark:hover:bg-slate-800/40'
                    }`}
                  >
                    <td className="py-3 px-5 font-semibold text-slate-900 dark:text-slate-100">
                      {formatMonthName(row.month)}
                      {isSelected && (
                        <span className="ml-2 text-[11px] font-medium text-[#12312b] dark:text-emerald-400">
                          · Active
                        </span>
                      )}
                    </td>
                    {row.perBranch.map((cell) => (
                      <td key={cell.branch} className="py-3 px-4 text-right font-mono-num">
                        {cell.count > 0 ? (
                          <div>
                            <div className="font-semibold text-slate-900 dark:text-slate-100">
                              {isAdmin ? formatSAR(cell.cost) : `${formatQty(cell.ctn)} CTN`}
                            </div>
                            <div className="text-[11px] text-slate-500 dark:text-slate-400">
                              {cell.count} {cell.count === 1 ? 'report' : 'reports'}
                            </div>
                          </div>
                        ) : (
                          <span className="text-slate-400 dark:text-slate-600">—</span>
                        )}
                      </td>
                    ))}
                    <td className="py-3 px-5 text-right font-mono-num">
                      <div className="font-bold text-[#12312b] dark:text-emerald-300">
                        {isAdmin ? formatSAR(row.totalCost) : `${formatQty(row.totalCtn)} CTN`}
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400">
                        {row.reportCount} {row.reportCount === 1 ? 'report' : 'reports'}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
