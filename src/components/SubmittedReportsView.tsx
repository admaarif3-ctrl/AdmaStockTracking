import { useMemo, useState } from 'react';
import { Download, Eye, Lock, Pencil, Search, Trash2, X } from 'lucide-react';
import { Branch, ReportCategory, SubmittedReport, UserSession } from '../types/erp';
import {
  BRANCHES,
  CATEGORIES,
  calcCartonEquivalent,
  calcLineCost,
  formatMonthName,
  formatQty,
  formatSAR,
} from '../utils/erpStore';
import { exportReportsToExcel } from '../utils/excelExport';
import { ConfirmDialog } from './ConfirmDialog';

interface SubmittedReportsViewProps {
  session: UserSession;
  reports: SubmittedReport[];
  selectedMonth: string;
  initialBranchFilter?: Branch | '';
  onUpdateReportItem: (
    reportId: string,
    itemId: string,
    field: 'ctn' | 'loose' | 'expiry' | 'remarks',
    value: string | number
  ) => void;
  onRemoveReportItem: (reportId: string, itemId: string) => void;
  onDeleteReport: (reportId: string) => void;
  onNotify: (msg: string, tone?: 'success' | 'error') => void;
}

export function SubmittedReportsView({
  session,
  reports,
  selectedMonth,
  initialBranchFilter = '',
  onUpdateReportItem,
  onRemoveReportItem,
  onDeleteReport,
  onNotify,
}: SubmittedReportsViewProps) {
  const isAdmin = session.role === 'admin';
  const [branchFilter, setBranchFilter] = useState<string>(initialBranchFilter);
  const [categoryFilter, setCategoryFilter] = useState<'ALL' | ReportCategory>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [openReportId, setOpenReportId] = useState<string | null>(null);
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);
  const [removeLineTarget, setRemoveLineTarget] = useState<{
    reportId: string;
    itemId: string;
  } | null>(null);

  const visibleReports = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return reports.filter((r) => {
      if (isAdmin && branchFilter && r.branch !== branchFilter) return false;
      if (categoryFilter !== 'ALL' && !r.items.some((i) => i.category === categoryFilter)) {
        return false;
      }
      if (q) {
        const matchHeader =
          r.id.toLowerCase().includes(q) ||
          r.branch.toLowerCase().includes(q) ||
          r.preparedBy.toLowerCase().includes(q);
        const matchItems = r.items.some(
          (i) =>
            i.productCode.toLowerCase().includes(q) ||
            i.productName.toLowerCase().includes(q)
        );
        if (!matchHeader && !matchItems) return false;
      }
      return true;
    });
  }, [reports, isAdmin, branchFilter, categoryFilter, searchQuery]);

  const activeReport = useMemo(
    () => (openReportId ? reports.find((r) => r.id === openReportId) || null : null),
    [openReportId, reports]
  );

  const handleDownloadSingle = async (report: SubmittedReport) => {
    const res = await exportReportsToExcel([report], report.submittedAt.slice(0, 10), {
      includeCost: isAdmin,
    });
    if (res.success) {
      onNotify(`Downloaded ${res.filename}`, 'success');
    } else {
      onNotify(res.error || 'Excel export failed.', 'error');
    }
  };

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-white/88 dark:bg-slate-900/88 backdrop-blur-md overflow-hidden">
        {/* Header & Filter Bar */}
        <div className="px-5 py-4 border-b border-slate-200/80 dark:border-slate-800 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
                {isAdmin ? 'Submitted Reports (All Branches)' : 'My Submitted Reports'}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {formatMonthName(selectedMonth)} · {visibleReports.length}{' '}
                {visibleReports.length === 1 ? 'report' : 'reports'}
              </p>
            </div>

            <div className="flex items-center gap-1 rounded-lg bg-slate-100 dark:bg-slate-800 p-1">
              {(['ALL', ...CATEGORIES] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategoryFilter(cat)}
                  className={`rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    categoryFilter === cat
                      ? 'bg-white dark:bg-slate-900 text-[#12312b] dark:text-emerald-300 shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                  }`}
                >
                  {cat === 'ALL' ? 'All Categories' : cat}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="relative flex-1 min-w-[220px]">
              <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by Report ID, staff name, SKU code or product..."
                className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950/70 pl-9 pr-3 py-2 text-xs text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:border-[#12312b] dark:focus:border-emerald-500 focus:outline-none"
              />
            </div>

            {isAdmin && (
              <select
                value={branchFilter}
                onChange={(e) => setBranchFilter(e.target.value)}
                className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950/70 px-3 py-2 text-xs font-medium text-slate-800 dark:text-slate-200 focus:border-[#12312b] dark:focus:border-emerald-500 focus:outline-none"
              >
                <option value="">All branches</option>
                {BRANCHES.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            )}

            {(branchFilter || categoryFilter !== 'ALL' || searchQuery) && (
              <button
                type="button"
                onClick={() => {
                  setBranchFilter('');
                  setCategoryFilter('ALL');
                  setSearchQuery('');
                }}
                className="rounded-lg border border-slate-200 dark:border-slate-700 px-3 py-2 text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
              >
                Reset filters
              </button>
            )}
          </div>
        </div>

        {/* Reports Table */}
        {visibleReports.length === 0 ? (
          <div className="p-10 text-center text-sm text-slate-500 dark:text-slate-400">
            No submitted reports match your current filters.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[820px] border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/50 text-slate-500 dark:text-slate-400">
                  <th className="py-3 px-4 font-semibold">Report ID</th>
                  <th className="py-3 px-4 font-semibold">Categories</th>
                  <th className="py-3 px-4 font-semibold">Submitted</th>
                  <th className="py-3 px-4 font-semibold">Branch</th>
                  <th className="py-3 px-4 font-semibold">Prepared By</th>
                  <th className="py-3 px-4 font-semibold text-right">Items</th>
                  <th className="py-3 px-4 font-semibold text-right">
                    {isAdmin ? 'Total Cost' : 'Total Qty'}
                  </th>
                  <th className="py-3 px-4 font-semibold">Status</th>
                  <th className="py-3 px-4 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/70">
                {visibleReports.map((r) => {
                  const totalCost = r.items.reduce((s, i) => s + calcLineCost(i), 0);
                  const totalCtn = r.items.reduce((s, i) => s + calcCartonEquivalent(i), 0);
                  const catSummary = CATEGORIES.map((c) => {
                    const count = r.items.filter((i) => i.category === c).length;
                    return count > 0 ? `${c} (${count})` : null;
                  })
                    .filter(Boolean)
                    .join(' · ');

                  return (
                    <tr
                      key={r.id}
                      className={`transition-colors ${
                        openReportId === r.id
                          ? 'bg-emerald-50/70 dark:bg-emerald-950/30'
                          : 'hover:bg-slate-50/70 dark:hover:bg-slate-800/40'
                      }`}
                    >
                      <td className="py-3 px-4 font-mono-num font-bold text-slate-900 dark:text-slate-100">
                        {r.id}
                      </td>
                      <td className="py-3 px-4 text-slate-600 dark:text-slate-300">
                        {catSummary || '—'}
                      </td>
                      <td className="py-3 px-4 font-mono-num text-slate-600 dark:text-slate-300">
                        {r.submittedAt.slice(0, 10)}
                      </td>
                      <td className="py-3 px-4 font-medium text-slate-900 dark:text-slate-100">
                        {r.branch}
                      </td>
                      <td className="py-3 px-4 text-slate-700 dark:text-slate-300">
                        {r.preparedBy || '—'}
                      </td>
                      <td className="py-3 px-4 text-right font-mono-num text-slate-700 dark:text-slate-300">
                        {r.items.length}
                      </td>
                      <td className="py-3 px-4 text-right font-mono-num font-semibold text-[#12312b] dark:text-emerald-300">
                        {isAdmin ? `${formatSAR(totalCost)} SAR` : `${formatQty(totalCtn)} CTN`}
                      </td>
                      <td className="py-3 px-4 text-emerald-700 dark:text-emerald-400 font-medium whitespace-nowrap">
                        <span className="inline-flex items-center gap-1">
                          <Lock className="h-3 w-3" />
                          Submitted{r.editedAt ? ' · edited' : ''}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() =>
                              setOpenReportId((cur) => (cur === r.id ? null : r.id))
                            }
                            className="inline-flex items-center gap-1 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-2.5 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
                          >
                            {isAdmin ? (
                              <>
                                <Pencil className="h-3 w-3" />
                                View / Edit
                              </>
                            ) : (
                              <>
                                <Eye className="h-3 w-3" />
                                View
                              </>
                            )}
                          </button>
                          {(isAdmin || session.permissions.exportExcel) && (
                            <button
                              type="button"
                              onClick={() => handleDownloadSingle(r)}
                              className="inline-flex items-center gap-1 rounded-md bg-emerald-50 dark:bg-emerald-950/60 px-2.5 py-1.5 text-xs font-semibold text-emerald-800 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-900/60 transition-colors"
                            >
                              <Download className="h-3 w-3" />
                              Excel
                            </button>
                          )}
                          {isAdmin && (
                            <button
                              type="button"
                              onClick={() => setDeleteTargetId(r.id)}
                              className="inline-flex items-center gap-1 rounded-md px-2 py-1.5 text-xs font-medium text-red-700 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/50 transition-colors"
                              aria-label={`Delete report ${r.id}`}
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          )}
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

      {/* Report Detail Inspection / Admin Edit Panel */}
      {activeReport && (
        <div className="rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-white/92 dark:bg-slate-900/92 backdrop-blur-md overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 border-b border-slate-200/80 dark:border-slate-800">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                Report {activeReport.id} · {activeReport.branch}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {isAdmin
                  ? 'Admin edit mode active · Changes save automatically to database'
                  : 'Locked submission · Only Admin can edit quantities or dates'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpenReportId(null)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
            >
              <X className="h-3.5 w-3.5" />
              Close
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[820px] border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/50 text-slate-500 dark:text-slate-400">
                  <th className="py-3 px-4 font-semibold">Sr.</th>
                  <th className="py-3 px-4 font-semibold">Category</th>
                  <th className="py-3 px-4 font-semibold">Item Description</th>
                  <th className="py-3 px-3 font-semibold">CTN</th>
                  <th className="py-3 px-3 font-semibold">Loose</th>
                  {isAdmin ? (
                    <>
                      <th className="py-3 px-4 font-semibold text-right">Unit Cost</th>
                      <th className="py-3 px-4 font-semibold text-right">Total Cost</th>
                    </>
                  ) : (
                    <th className="py-3 px-4 font-semibold text-right">CTN Eq.</th>
                  )}
                  <th className="py-3 px-3 font-semibold">Expiry Date</th>
                  <th className="py-3 px-3 font-semibold">Remarks</th>
                  {isAdmin && <th className="py-3 px-4 font-semibold text-right">Action</th>}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/70">
                {activeReport.items.map((item, idx) => (
                  <tr key={item.id} className="hover:bg-slate-50/60 dark:hover:bg-slate-800/30">
                    <td className="py-2.5 px-4 font-mono-num text-slate-500">{idx + 1}</td>
                    <td className="py-2.5 px-4 font-medium text-slate-800 dark:text-slate-200 whitespace-nowrap">
                      {item.category}
                    </td>
                    <td className="py-2.5 px-4 text-slate-800 dark:text-slate-200 max-w-xs">
                      {item.productName}
                    </td>
                    <td className="py-2.5 px-3 font-mono-num">
                      {isAdmin ? (
                        <input
                          type="number"
                          min={0}
                          value={item.ctn}
                          onChange={(e) =>
                            onUpdateReportItem(
                              activeReport.id,
                              item.id,
                              'ctn',
                              Math.max(0, Number(e.target.value) || 0)
                            )
                          }
                          className="w-20 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-2 py-1 text-xs text-slate-900 dark:text-slate-100"
                        />
                      ) : (
                        item.ctn
                      )}
                    </td>
                    <td className="py-2.5 px-3 font-mono-num">
                      {isAdmin ? (
                        <input
                          type="number"
                          min={0}
                          value={item.loose}
                          onChange={(e) =>
                            onUpdateReportItem(
                              activeReport.id,
                              item.id,
                              'loose',
                              Math.max(0, Number(e.target.value) || 0)
                            )
                          }
                          className="w-20 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-2 py-1 text-xs text-slate-900 dark:text-slate-100"
                        />
                      ) : (
                        item.loose
                      )}
                    </td>
                    {isAdmin ? (
                      <>
                        <td className="py-2.5 px-4 text-right font-mono-num text-slate-700 dark:text-slate-300">
                          {formatSAR(item.cost)}
                        </td>
                        <td className="py-2.5 px-4 text-right font-mono-num font-semibold text-slate-900 dark:text-slate-100">
                          {formatSAR(calcLineCost(item))}
                        </td>
                      </>
                    ) : (
                      <td className="py-2.5 px-4 text-right font-mono-num font-semibold text-slate-900 dark:text-slate-100">
                        {formatQty(calcCartonEquivalent(item))}
                      </td>
                    )}
                    <td className="py-2.5 px-3 font-mono-num">
                      {isAdmin ? (
                        <input
                          type="date"
                          value={item.expiry}
                          onChange={(e) =>
                            onUpdateReportItem(activeReport.id, item.id, 'expiry', e.target.value)
                          }
                          className="rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-2 py-1 text-xs text-slate-900 dark:text-slate-100"
                        />
                      ) : (
                        item.expiry
                      )}
                    </td>
                    <td className="py-2.5 px-3">
                      {isAdmin ? (
                        <input
                          type="text"
                          value={item.remarks}
                          onChange={(e) =>
                            onUpdateReportItem(activeReport.id, item.id, 'remarks', e.target.value)
                          }
                          className="w-32 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-2 py-1 text-xs text-slate-900 dark:text-slate-100"
                        />
                      ) : (
                        item.remarks || '—'
                      )}
                    </td>
                    {isAdmin && (
                      <td className="py-2.5 px-4 text-right">
                        <button
                          type="button"
                          onClick={() => {
                            if (activeReport.items.length <= 1) {
                              onNotify(
                                'A report must have at least 1 item. Use Delete Report instead.',
                                'error'
                              );
                              return;
                            }
                            setRemoveLineTarget({ reportId: activeReport.id, itemId: item.id });
                          }}
                          className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-red-700 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/50 cursor-pointer"
                        >
                          Remove
                        </button>
                      </td>
                    )}
                  </tr>
                ))}
                {isAdmin ? (
                  <tr className="bg-slate-50/90 dark:bg-slate-800/60 font-bold">
                    <td colSpan={6} className="py-3 px-4 text-right text-slate-700 dark:text-slate-200">
                      TOTAL
                    </td>
                    <td className="py-3 px-4 text-right font-mono-num text-[#12312b] dark:text-emerald-300">
                      {formatSAR(activeReport.items.reduce((s, i) => s + calcLineCost(i), 0))} SAR
                    </td>
                    <td colSpan={3} />
                  </tr>
                ) : (
                  <tr className="bg-slate-50/90 dark:bg-slate-800/60 font-bold">
                    <td colSpan={3} className="py-3 px-4 text-right text-slate-700 dark:text-slate-200">
                      TOTAL QUANTITY
                    </td>
                    <td className="py-3 px-3 font-mono-num text-slate-900 dark:text-slate-100">
                      {formatQty(activeReport.items.reduce((s, i) => s + i.ctn, 0))} CTN
                    </td>
                    <td className="py-3 px-3 font-mono-num text-slate-900 dark:text-slate-100">
                      {formatQty(activeReport.items.reduce((s, i) => s + i.loose, 0))} pcs
                    </td>
                    <td className="py-3 px-4 text-right font-mono-num text-[#12312b] dark:text-emerald-300">
                      {formatQty(
                        activeReport.items.reduce((s, i) => s + calcCartonEquivalent(i), 0)
                      )}{' '}
                      CTN eq.
                    </td>
                    <td colSpan={2} />
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={deleteTargetId !== null}
        title="Delete Submitted Report"
        message={`Permanently delete report ${deleteTargetId} from the database?`}
        confirmLabel="Delete Report"
        tone="danger"
        onCancel={() => setDeleteTargetId(null)}
        onConfirm={() => {
          if (deleteTargetId) {
            onDeleteReport(deleteTargetId);
            if (openReportId === deleteTargetId) setOpenReportId(null);
            onNotify('Report permanently deleted.', 'success');
          }
          setDeleteTargetId(null);
        }}
      />

      <ConfirmDialog
        open={removeLineTarget !== null}
        title="Remove Report Line Item"
        message="Remove this line item from the submitted report?"
        confirmLabel="Remove Line"
        tone="danger"
        onCancel={() => setRemoveLineTarget(null)}
        onConfirm={() => {
          if (removeLineTarget) {
            onRemoveReportItem(removeLineTarget.reportId, removeLineTarget.itemId);
            onNotify('Line item removed.', 'success');
          }
          setRemoveLineTarget(null);
        }}
      />
    </div>
  );
}
