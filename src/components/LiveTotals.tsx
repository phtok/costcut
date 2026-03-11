"use client";

import { CostItem } from "@/lib/types";
import { formatCHF } from "@/lib/data";
import { calcSummary } from "@/lib/calculations";

interface Props {
  items: CostItem[];
  showSavings?: boolean;
}

export function LiveTotals({ items, showSavings = false }: Props) {
  const summary = calcSummary(items);

  return (
    <div className="flex gap-3 items-center justify-center flex-wrap">
      <div className="flex flex-col items-center bg-white border border-gray-100 rounded-xl px-5 py-3 shadow-sm min-w-[120px]">
        <span className="text-xs font-medium text-gray-400 uppercase tracking-wide">Monthly</span>
        <span className="text-2xl font-bold text-gray-900 mt-0.5">
          {formatCHF(summary.totalMonthly)}
        </span>
      </div>
      <div className="flex flex-col items-center bg-white border border-gray-100 rounded-xl px-5 py-3 shadow-sm min-w-[120px]">
        <span className="text-xs font-medium text-gray-400 uppercase tracking-wide">Yearly</span>
        <span className="text-2xl font-bold text-gray-900 mt-0.5">
          {formatCHF(summary.totalYearly)}
        </span>
      </div>
      {showSavings && summary.savingsMonthly > 0 && (
        <div className="flex flex-col items-center bg-emerald-50 border border-emerald-200 rounded-xl px-5 py-3 shadow-sm min-w-[120px]">
          <span className="text-xs font-medium text-emerald-600 uppercase tracking-wide">Possible savings</span>
          <span className="text-2xl font-bold text-emerald-600 mt-0.5">
            {formatCHF(summary.savingsMonthly)}/mo
          </span>
        </div>
      )}
    </div>
  );
}
