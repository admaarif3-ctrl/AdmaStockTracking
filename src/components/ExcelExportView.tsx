import { useMemo, useState } from 'react';
import { Download, FileSpreadsheet, Info } from 'lucide-react';
import { ReportCategory, SubmittedReport, UserSession } from '../types/erp';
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

interface ExcelExportViewProps {
  session: UserSession;
  reports: SubmittedReport[];
  selectedMonth: string;
  onNotify: (msg: string, tone?: 'success' | 'error') => void;
}

export function ExcelExportView({
  session,
  reports,
  selectedMonth,
  onNotify,
}: ExcelExportViewProps) {
  const isAdmin = session.role === 'admin';
  const [branchFilter, setBranchFilter] = useState<string>('');
  const [categoryFilter, setCategoryFilter] = useState<'' | ReportCategory>('');
  const [exporting, setExporting] = useState(false);

  const mergedPreview = useMemo(() => {
    let list = reports;
    if (isAdmin && branchFilter) list = list.filter((r) => r.branch === branchFilter);
    if (categoryFilter) {
      list = list
        .map((r) => ({ ...r, items: r.items.filter((i) => i.category === categoryFilter) }))
        .filter((r) => r.items.length > 0);
    }

    const grouped: Record<
      string,
      {
        branch: SubmittedReport['branch'];
        pb: string[];
        submittedAt: string;
        items: SubmittedReport['items'];
      }
    > = {};

    list.forEach((r) => {
      if (!grouped[r.branch]) {
        grouped[r.branch] = {
          branch: r.branch,
          pb: [],
          submittedAt: r.submittedAt,
          items: [],
        };
      }
      const g = grouped[r.branch];
      if (r.preparedBy && !g.pb.includes(r.preparedBy)) g.pb.push(r.preparedBy);
      if (r.submittedAt > g.submittedAt) g.submittedAt = r.submittedAt;
      g.items.push(...r.items);
    });

    const consolidatedReports: SubmittedReport[] = Object.values(grouped).map((g) => ({
      id: g.branch,
      branch: g.branch,
      submittedAt: g.submittedAt,
      status: 'Submitted',
      items: g.items,
      preparedBy: g.pb.join(', '),
    }));

    const lineCount = consolidatedReports.reduce((acc, r) => acc + r.items.length, 0);
    const totalCost = consolidatedReports.reduce(
      (acc, r) => acc + r.items.reduce((s, i) => s + calcLineCost(i), 0),
      0
    );
    const totalCtn = consolidatedReports.reduce(
      (acc, r) => acc + r.items.reduce((s, i) => s + calcCartonEquivalent(i), 0),
      0
    );

    return {
      sourceCount: list.length,
      consolidatedReports,
      lineCount,
      totalCost,
      totalCtn,
    };
  }, [reports, isAdmin, branchFilter, categoryFilter]);

  const handleDownload = async () => {
    if (!mergedPreview.consolidatedReports.length) {
      onNotify('No submitted reports match the selected filters.', 'error');
      return;
    }
    setExporting(true);
    const res = await exportReportsToExcel(
      mergedPreview.consolidatedReports,
      selectedMonth || 'All_months',
      { includeCost: isAdmin }
    );
    setExporting(false);
    if (res.success) {
      onNotify(`Excel workbook downloaded (${res.filename}).`, 'success');
    } else {
      onNotify(res.error || 'Failed to export Excel workbook.', 'error');
    }
  };

  return (
    <div className="max-w-3xl rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-white/88 dark:bg-slate-900/88 backdrop-blur-md p-6 space-y-6">
      <div className="flex items-start justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-4">
        <div>
          <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
            Export Official Excel Report (.xlsx)
          </h2>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            Period: {formatMonthName(selectedMonth)} · Adma Shamran Template Layout
          </p>
        </div>
        <FileSpreadsheet className="h-5 w-5 text-[#12312b] dark:text-emerald-400 shrink-0" />
      </div>

      <div className="flex items-start gap-3 rounded-lg border border-amber-200/80 dark:border-amber-900/50 bg-amber-50/70 dark:bg-amber-950/30 p-4 text-xs leading-relaxed text-amber-900 dark:text-amber-200">
        <Info className="h-4 w-4 shrink-0 mt-0.5" />
        <span>
          {isAdmin
            ? 'Exports submitted reports for the period selected in the top header. Multiple submissions from the same branch are merged into one sheet per category, plus a multi-branch Consolidated comparison worksheet with embedded Excel formulas.'
            : `Exports quantity-only stock control worksheets for ${session.branch} branch for the selected period.`}
        </span>
      </div>

      <div className={`grid grid-cols-1 ${isAdmin ? 'sm:grid-cols-2' : ''} gap-4`}>
        {isAdmin && (
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              Branch Scope
            </label>
            <select
              value={branchFilter}
              onChange={(e) => setBranchFilter(e.target.value)}
              className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950/70 px-3 py-2.5 text-sm text-slate-900 dark:text-slate-100 focus:border-[#12312b] dark:focus:border-emerald-500 focus:outline-none"
            >
              <option value="">All branches</option>
              {BRANCHES.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
          </div>
        )}

        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
            Category Scope
          </label>
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value as '' | ReportCategory)}
            className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950/70 px-3 py-2.5 text-sm text-slate-900 dark:text-slate-100 focus:border-[#12312b] dark:focus:border-emerald-500 focus:outline-none"
          >
            <option value="">All categories</option>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="rounded-lg border border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 p-4 grid grid-cols-3 gap-4 text-xs">
        <div>
          <span className="text-slate-500 dark:text-slate-400">Matching Reports</span>
          <div className="mt-1 font-mono-num text-base font-bold text-slate-900 dark:text-slate-100">
            {mergedPreview.sourceCount}
          </div>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400">Line Items</span>
          <div className="mt-1 font-mono-num text-base font-bold text-slate-900 dark:text-slate-100">
            {mergedPreview.lineCount}
          </div>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400">
            {isAdmin ? 'Export Value' : 'Total Stock Qty'}
          </span>
          <div className="mt-1 font-mono-num text-base font-bold text-[#12312b] dark:text-emerald-300">
            {isAdmin
              ? `${formatSAR(mergedPreview.totalCost)} SAR`
              : `${formatQty(mergedPreview.totalCtn)} CTN eq.`}
          </div>
        </div>
      </div>

      <button
        type="button"
        disabled={exporting || mergedPreview.consolidatedReports.length === 0}
        onClick={handleDownload}
        className="inline-flex items-center gap-2 rounded-lg bg-[#12312b] hover:bg-[#19443c] dark:bg-emerald-700 dark:hover:bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors disabled:opacity-45 disabled:cursor-not-allowed whitespace-nowrap shrink-0 cursor-pointer"
      >
        <Download className="h-4 w-4" />
        {exporting ? 'Generating Workbook...' : 'Download Excel (.xlsx)'}
      </button>
    </div>
  );
}
