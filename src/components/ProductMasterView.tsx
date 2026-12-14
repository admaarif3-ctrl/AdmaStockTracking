import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { formatSAR } from '../utils/erpStore';

type ProductFilterMode = 'all' | 'priced' | 'zero-cost' | 'missing-pack';

export function ProductMasterView() {
  const [query, setQuery] = useState('');
  const [mode, setMode] = useState<ProductFilterMode>('all');

  const filtered = useMemo(() => {
    const tokens = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
    return PRODUCTS.filter((p) => {
      if (mode === 'priced' && p.cost <= 0) return false;
      if (mode === 'zero-cost' && p.cost !== 0) return false;
      if (mode === 'missing-pack' && p.pack !== null) return false;
      if (tokens.length > 0) {
        const hay = `${p.code} ${p.name}`.toLowerCase();
        return tokens.every((t) => hay.includes(t));
      }
      return true;
    });
  }, [query, mode]);

  const displayed = filtered.slice(0, 300);

  return (
    <div className="rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-white/88 dark:bg-slate-900/88 backdrop-blur-md overflow-hidden">
      <div className="px-5 py-4 border-b border-slate-200/80 dark:border-slate-800 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
              Imported Product Master Catalog
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-mono-num">
              {PRODUCTS.length} total SKUs · showing {displayed.length} of {filtered.length} matching
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 dark:bg-slate-800 p-1">
            {(
              [
                ['all', 'All SKUs'],
                ['priced', 'Priced Only'],
                ['zero-cost', 'Zero Cost'],
                ['missing-pack', 'Unverified Pack'],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setMode(id)}
                className={`rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  mode === id
                    ? 'bg-white dark:bg-slate-900 text-[#12312b] dark:text-emerald-300 shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search SKU code, English product name, or Arabic description..."
            className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950/70 pl-9 pr-4 py-2 text-xs text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:border-[#12312b] dark:focus:border-emerald-500 focus:outline-none"
          />
        </div>
      </div>

      {displayed.length === 0 ? (
        <div className="p-10 text-center text-sm text-slate-500 dark:text-slate-400">
          No products match your search criteria.
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/50 text-slate-500 dark:text-slate-400">
                <th className="py-3 px-5 font-semibold">SKU Code</th>
                <th className="py-3 px-4 font-semibold">Product Description (EN / AR)</th>
                <th className="py-3 px-4 font-semibold text-right">Cost / CTN</th>
                <th className="py-3 px-5 font-semibold text-right">Pack / CTN</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/70">
              {displayed.map((p, idx) => (
                <tr
                  key={`${p.code}-${idx}`}
                  className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40"
                >
                  <td className="py-2.5 px-5 font-mono-num font-bold text-[#12312b] dark:text-emerald-300 whitespace-nowrap">
                    {p.code}
                  </td>
                  <td className="py-2.5 px-4 text-slate-800 dark:text-slate-200">{p.name}</td>
                  <td className="py-2.5 px-4 text-right font-mono-num whitespace-nowrap">
                    {p.cost === 0 ? (
                      <span className="text-slate-400 dark:text-slate-500">0.00 SAR</span>
                    ) : (
                      <span className="font-semibold text-slate-900 dark:text-slate-100">
                        {formatSAR(p.cost)} SAR
                      </span>
                    )}
                  </td>
                  <td className="py-2.5 px-5 text-right font-mono-num whitespace-nowrap">
                    {p.pack ? (
                      <span className="text-slate-700 dark:text-slate-300">
                        {p.pack} {p.unit}
                      </span>
                    ) : (
                      <span className="text-amber-700 dark:text-amber-400">Needs verification</span>
                    )}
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
