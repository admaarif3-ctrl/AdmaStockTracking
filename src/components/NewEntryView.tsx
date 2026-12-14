import { useEffect, useMemo, useRef, useState } from 'react';
import { Check, Plus, RotateCcw, Search, Trash2 } from 'lucide-react';
import { PRODUCTS, Product } from '../data/products';
import { Branch, DraftItem, ReportCategory, UserSession } from '../types/erp';
import {
  CATEGORIES,
  calcCartonEquivalent,
  formatQty,
  todayISO,
} from '../utils/erpStore';
import { ConfirmDialog } from './ConfirmDialog';

interface NewEntryViewProps {
  session: UserSession;
  draftItems: DraftItem[];
  onAddDraft: (item: DraftItem) => void;
  onUpdateDraft: (id: string, field: 'ctn' | 'loose' | 'expiry' | 'remarks', value: string | number) => void;
  onRemoveDraft: (id: string) => void;
  onSubmitReport: () => void;
  onNotify: (msg: string, tone?: 'success' | 'error') => void;
}

export function NewEntryView({
  session,
  draftItems,
  onAddDraft,
  onUpdateDraft,
  onRemoveDraft,
  onSubmitReport,
  onNotify,
}: NewEntryViewProps) {
  const [category, setCategory] = useState<ReportCategory>('Expired');
  const [expiryDate, setExpiryDate] = useState<string>(todayISO());
  const [preparedBy, setPreparedBy] = useState<string>(
    session.displayName || session.username
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [ctn, setCtn] = useState<string>('0');
  const [loose, setLoose] = useState<string>('0');
  const [remarks, setRemarks] = useState('');

  const [confirmRemoveId, setConfirmRemoveId] = useState<string | null>(null);
  const [confirmSubmitOpen, setConfirmSubmitOpen] = useState(false);

  const comboRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (comboRef.current && !comboRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  const searchHits = useMemo(() => {
    const tokens = searchQuery.toLowerCase().trim().split(/\s+/).filter(Boolean);
    if (!tokens.length) return PRODUCTS.slice(0, 40);
    return PRODUCTS.filter((p) => {
      const hay = `${p.code} ${p.name}`.toLowerCase();
      return tokens.every((t) => hay.includes(t));
    }).slice(0, 40);
  }, [searchQuery]);

  const pickProduct = (product: Product) => {
    setSelectedProduct(product);
    setSearchQuery(product.name);
    setDropdownOpen(false);
  };

  const resetForm = () => {
    setSearchQuery('');
    setSelectedProduct(null);
    setCtn('0');
    setLoose('0');
    setRemarks('');
  };

  const ctnNum = Math.max(0, Number(ctn) || 0);
  const looseNum = Math.max(0, Number(loose) || 0);

  const previewEq = selectedProduct
    ? calcCartonEquivalent({ ctn: ctnNum, loose: looseNum, pack: selectedProduct.pack })
    : 0;

  const handleAddItem = () => {
    if (!selectedProduct) {
      onNotify('Please select a product from the search dropdown first.', 'error');
      return;
    }
    if (ctnNum < 0 || looseNum < 0 || ctnNum + looseNum === 0) {
      onNotify('Enter a carton or loose quantity greater than zero.', 'error');
      return;
    }
    if (!expiryDate) {
      onNotify('Select an expiry date.', 'error');
      return;
    }

    const newItem: DraftItem = {
      id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
      branch: session.branch as Branch,
      category,
      productCode: selectedProduct.code,
      productName: selectedProduct.name,
      cost: selectedProduct.cost,
      pack: selectedProduct.pack,
      unit: selectedProduct.unit,
      ctn: ctnNum,
      loose: looseNum,
      expiry: expiryDate,
      remarks: remarks.trim(),
      preparedBy: preparedBy.trim() || session.displayName || session.username,
      createdByUid: session.uid,
      createdAt: new Date().toISOString(),
    };

    onAddDraft(newItem);
    resetForm();
    onNotify('Item added to draft report.', 'success');
  };

  const draftTotals = useMemo(
    () =>
      draftItems.reduce(
        (acc, item) => ({
          ctn: acc.ctn + item.ctn,
          loose: acc.loose + item.loose,
          eq: acc.eq + calcCartonEquivalent(item),
        }),
        { ctn: 0, loose: 0, eq: 0 }
      ),
    [draftItems]
  );

  return (
    <div className="space-y-6">
      {/* Entry Form Panel */}
      <div className="rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-white/88 dark:bg-slate-900/88 backdrop-blur-md p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-100 dark:border-slate-800">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
              Add Item to Draft Report
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {session.branch} Branch · Search SKU by code or English/Arabic description
            </p>
          </div>
          <span className="text-xs font-semibold text-[#12312b] dark:text-emerald-300">
            {session.branch}
          </span>
        </div>

        <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              Report Category *
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as ReportCategory)}
              className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950/70 px-3 py-2.5 text-sm text-slate-900 dark:text-slate-100 focus:border-[#12312b] dark:focus:border-emerald-500 focus:outline-none"
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              Expiry Date *
            </label>
            <input
              type="date"
              value={expiryDate}
              onChange={(e) => setExpiryDate(e.target.value)}
              className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950/70 px-3 py-2.5 text-sm text-slate-900 dark:text-slate-100 focus:border-[#12312b] dark:focus:border-emerald-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              Prepared By
            </label>
            <input
              type="text"
              value={preparedBy}
              onChange={(e) => setPreparedBy(e.target.value)}
              placeholder="Accountant or staff name"
              className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950/70 px-3 py-2.5 text-sm text-slate-900 dark:text-slate-100 focus:border-[#12312b] dark:focus:border-emerald-500 focus:outline-none"
            />
          </div>

          {/* Product Search Combobox */}
          <div className="md:col-span-3" ref={comboRef}>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              Search Product by Code or Description *
            </label>
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="text"
                autoComplete="off"
                value={searchQuery}
                onFocus={() => {
                  setDropdownOpen(true);
                  setActiveIndex(0);
                }}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setSelectedProduct(null);
                  setDropdownOpen(true);
                  setActiveIndex(0);
                }}
                onKeyDown={(e) => {
                  if (!dropdownOpen && e.key === 'ArrowDown') {
                    setDropdownOpen(true);
                    return;
                  }
                  if (e.key === 'ArrowDown') {
                    e.preventDefault();
                    setActiveIndex((i) => Math.min(searchHits.length - 1, i + 1));
                  } else if (e.key === 'ArrowUp') {
                    e.preventDefault();
                    setActiveIndex((i) => Math.max(0, i - 1));
                  } else if (e.key === 'Enter' && dropdownOpen && searchHits[activeIndex]) {
                    e.preventDefault();
                    pickProduct(searchHits[activeIndex]);
                  } else if (e.key === 'Escape') {
                    setDropdownOpen(false);
                  }
                }}
                placeholder="Type SKU code (e.g. AA0120) or keyword (e.g. BIRYANI, RICE, TEA)..."
                className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950/70 pl-10 pr-4 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:border-[#12312b] dark:focus:border-emerald-500 focus:outline-none"
              />

              {dropdownOpen && (
                <div className="absolute left-0 right-0 top-full z-30 mt-1 max-h-64 overflow-y-auto rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-xl">
                  {searchHits.length === 0 ? (
                    <div className="px-4 py-3 text-xs text-slate-500 dark:text-slate-400">
                      No matching products found.
                    </div>
                  ) : (
                    searchHits.map((p, idx) => (
                      <button
                        key={`${p.code}-${idx}`}
                        type="button"
                        onMouseDown={(e) => {
                          e.preventDefault();
                          pickProduct(p);
                        }}
                        className={`w-full text-left px-4 py-2.5 text-xs border-b border-slate-100 dark:border-slate-800 last:border-b-0 flex items-center justify-between gap-3 transition-colors ${
                          idx === activeIndex
                            ? 'bg-emerald-50 dark:bg-emerald-950/50 text-[#12312b] dark:text-emerald-200'
                            : 'text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/70'
                        }`}
                      >
                        <span className="truncate">{p.name}</span>
                        <span className="font-mono-num shrink-0 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                          {p.pack ? `${p.pack} ${p.unit}/CTN` : p.code}
                        </span>
                      </button>
                    ))
                  )}
                </div>
              )}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              Cartons (CTN)
            </label>
            <input
              type="number"
              min={0}
              step={1}
              value={ctn}
              onChange={(e) => setCtn(e.target.value)}
              className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950/70 px-3 py-2.5 text-sm font-mono-num text-slate-900 dark:text-slate-100 focus:border-[#12312b] dark:focus:border-emerald-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              Loose Packets / Bottles
            </label>
            <input
              type="number"
              min={0}
              step={1}
              value={loose}
              onChange={(e) => setLoose(e.target.value)}
              className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950/70 px-3 py-2.5 text-sm font-mono-num text-slate-900 dark:text-slate-100 focus:border-[#12312b] dark:focus:border-emerald-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              Remarks (optional)
            </label>
            <input
              type="text"
              value={remarks}
              onChange={(e) => setRemarks(e.target.value)}
              placeholder="Batch number or notes"
              className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950/70 px-3 py-2.5 text-sm text-slate-900 dark:text-slate-100 focus:border-[#12312b] dark:focus:border-emerald-500 focus:outline-none"
            />
          </div>
        </div>

        {/* Live Packing & Quantity Preview */}
        <div className="mt-5 rounded-lg border border-slate-200/80 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-950/50 p-4 text-xs">
          {!selectedProduct ? (
            <span className="text-slate-500 dark:text-slate-400">
              Type in the product search above and select an SKU to preview packing & carton quantity.
            </span>
          ) : (
            <div className="space-y-1.5">
              <div className="font-semibold text-slate-900 dark:text-slate-100">
                <span className="font-mono-num text-[#12312b] dark:text-emerald-300">
                  {selectedProduct.code}
                </span>{' '}
                · {selectedProduct.name}
              </div>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-slate-600 dark:text-slate-300 font-mono-num">
                <span>
                  Packing:{' '}
                  {selectedProduct.pack
                    ? `${selectedProduct.pack} ${selectedProduct.unit}`
                    : 'Not identified'}
                </span>
                <span>·</span>
                <span>Cartons: {ctnNum}</span>
                <span>·</span>
                <span>Loose: {looseNum}</span>
                <span>·</span>
                <span className="font-bold text-[#12312b] dark:text-emerald-300">
                  Total CTN eq.: {formatQty(previewEq)}
                </span>
              </div>
            </div>
          )}
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleAddItem}
            className="inline-flex items-center gap-2 rounded-lg bg-[#12312b] hover:bg-[#19443c] dark:bg-emerald-700 dark:hover:bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            Add to Report
          </button>
          <button
            type="button"
            onClick={resetForm}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-4 py-2.5 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" />
            Clear Form
          </button>
        </div>
      </div>

      {/* Current Draft Report Ledger */}
      <div className="rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-white/88 dark:bg-slate-900/88 backdrop-blur-md overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 border-b border-slate-200/80 dark:border-slate-800">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
              Current Draft Report
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Items remain editable until submitted · Locked to Admin-only edits after submission
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs font-mono-num font-semibold text-slate-600 dark:text-slate-300">
              {draftItems.length} {draftItems.length === 1 ? 'item' : 'items'}
            </span>
            <button
              type="button"
              disabled={draftItems.length === 0}
              onClick={() => setConfirmSubmitOpen(true)}
              className="inline-flex items-center gap-2 rounded-lg bg-[#12312b] hover:bg-[#19443c] dark:bg-emerald-700 dark:hover:bg-emerald-600 px-4 py-2 text-xs font-semibold text-white transition-colors disabled:opacity-45 disabled:cursor-not-allowed whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Check className="h-4 w-4" />
              Submit Final Report
            </button>
          </div>
        </div>

        {draftItems.length === 0 ? (
          <div className="p-10 text-center text-sm text-slate-500 dark:text-slate-400">
            No items in your draft report yet. Use the form above to add expired, damaged, or near-expiry products.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[820px] border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/50 text-slate-500 dark:text-slate-400">
                  <th className="py-3 px-4 font-semibold">Sr.</th>
                  <th className="py-3 px-4 font-semibold">Category</th>
                  <th className="py-3 px-4 font-semibold">Item Description</th>
                  <th className="py-3 px-3 font-semibold">CTN</th>
                  <th className="py-3 px-3 font-semibold">Loose</th>
                  <th className="py-3 px-4 font-semibold text-right">CTN Eq.</th>
                  <th className="py-3 px-3 font-semibold">Expiry Date</th>
                  <th className="py-3 px-3 font-semibold">Remarks</th>
                  <th className="py-3 px-4 font-semibold text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/70">
                {draftItems.map((item, idx) => (
                  <tr key={item.id} className="hover:bg-slate-50/60 dark:hover:bg-slate-800/30">
                    <td className="py-2.5 px-4 font-mono-num text-slate-500">{idx + 1}</td>
                    <td className="py-2.5 px-4 font-medium text-slate-800 dark:text-slate-200 whitespace-nowrap">
                      {item.category}
                    </td>
                    <td className="py-2.5 px-4 text-slate-800 dark:text-slate-200 max-w-xs">
                      {item.productName}
                    </td>
                    <td className="py-2.5 px-3">
                      <input
                        type="number"
                        min={0}
                        value={item.ctn}
                        onChange={(e) =>
                          onUpdateDraft(item.id, 'ctn', Math.max(0, Number(e.target.value) || 0))
                        }
                        className="w-20 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-2 py-1 text-xs font-mono-num text-slate-900 dark:text-slate-100"
                      />
                    </td>
                    <td className="py-2.5 px-3">
                      <input
                        type="number"
                        min={0}
                        value={item.loose}
                        onChange={(e) =>
                          onUpdateDraft(item.id, 'loose', Math.max(0, Number(e.target.value) || 0))
                        }
                        className="w-20 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-2 py-1 text-xs font-mono-num text-slate-900 dark:text-slate-100"
                      />
                    </td>
                    <td className="py-2.5 px-4 text-right font-mono-num font-semibold text-slate-900 dark:text-slate-100">
                      {formatQty(calcCartonEquivalent(item))}
                    </td>
                    <td className="py-2.5 px-3">
                      <input
                        type="date"
                        value={item.expiry}
                        onChange={(e) => onUpdateDraft(item.id, 'expiry', e.target.value)}
                        className="rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-2 py-1 text-xs text-slate-900 dark:text-slate-100"
                      />
                    </td>
                    <td className="py-2.5 px-3">
                      <input
                        type="text"
                        value={item.remarks}
                        onChange={(e) => onUpdateDraft(item.id, 'remarks', e.target.value)}
                        className="w-32 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-2 py-1 text-xs text-slate-900 dark:text-slate-100"
                      />
                    </td>
                    <td className="py-2.5 px-4 text-right">
                      <button
                        type="button"
                        onClick={() => setConfirmRemoveId(item.id)}
                        className="inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-medium text-red-700 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/50 transition-colors"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
                <tr className="bg-slate-50/90 dark:bg-slate-800/60 font-bold">
                  <td colSpan={3} className="py-3 px-4 text-right text-slate-700 dark:text-slate-200">
                    TOTAL QUANTITY
                  </td>
                  <td className="py-3 px-3 font-mono-num text-slate-900 dark:text-slate-100">
                    {formatQty(draftTotals.ctn)} CTN
                  </td>
                  <td className="py-3 px-3 font-mono-num text-slate-900 dark:text-slate-100">
                    {formatQty(draftTotals.loose)} pcs
                  </td>
                  <td className="py-3 px-4 text-right font-mono-num text-[#12312b] dark:text-emerald-300">
                    {formatQty(draftTotals.eq)} CTN eq.
                  </td>
                  <td colSpan={3} />
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </div>

      <ConfirmDialog
        open={confirmRemoveId !== null}
        title="Remove Draft Item"
        message="Are you sure you want to remove this item from your current draft report?"
        confirmLabel="Remove Item"
        tone="danger"
        onCancel={() => setConfirmRemoveId(null)}
        onConfirm={() => {
          if (confirmRemoveId) {
            onRemoveDraft(confirmRemoveId);
            onNotify('Item removed from draft.', 'success');
          }
          setConfirmRemoveId(null);
        }}
      />

      <ConfirmDialog
        open={confirmSubmitOpen}
        title="Submit Final Report"
        message={`Submit final report with ${draftItems.length} item(s) (${formatQty(
          draftTotals.eq
        )} CTN eq.)? After submission, the report is locked and only Admin can modify it.`}
        confirmLabel="Submit Report"
        onCancel={() => setConfirmSubmitOpen(false)}
        onConfirm={() => {
          setConfirmSubmitOpen(false);
          onSubmitReport();
        }}
      />
    </div>
  );
}
