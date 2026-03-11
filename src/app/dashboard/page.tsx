"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useScanStore } from "@/lib/store";
import { calcSummary, getCategoryEmoji, getCategoryLabel } from "@/lib/calculations";
import { formatCHF, CATEGORIES } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend
} from "recharts";
import { PiggyBank, ArrowRight, RefreshCw, FileText } from "lucide-react";
import { cn } from "@/lib/utils";

const CHART_COLORS = [
  "#10b981", "#3b82f6", "#f59e0b", "#ef4444",
  "#8b5cf6", "#ec4899", "#14b8a6", "#f97316", "#6366f1"
];

export default function DashboardPage() {
  const router = useRouter();
  const { items, monthlyIncome, setMonthlyIncome, reset } = useScanStore();
  const summary = calcSummary(items);
  const [view, setView] = useState<"monthly" | "yearly">("monthly");
  const [rawIncome, setRawIncome] = useState(monthlyIncome ? String(monthlyIncome) : "");

  const mult = view === "yearly" ? 12 : 1;

  const commitIncome = () => {
    const n = parseFloat(rawIncome);
    setMonthlyIncome(!isNaN(n) && n > 0 ? n : null);
  };

  const freeMoney = monthlyIncome != null ? monthlyIncome - summary.totalMonthly : null;

  const catData = CATEGORIES
    .map((c) => ({
      name: c.label,
      value: items.filter((i) => i.category === c.id).reduce((s, i) => s + i.amount * mult, 0),
    }))
    .filter((d) => d.value > 0);

  const barData = [
    { name: "Keep", value: summary.keepMonthly * mult, fill: "#10b981" },
    { name: "Review", value: summary.reviewMonthly * mult, fill: "#f59e0b" },
    { name: "Cancel", value: summary.cancelMonthly * mult, fill: "#ef4444" },
  ];

  if (items.length === 0) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center">
        <p className="text-gray-500 mb-4">No scan data. Run a cost check first.</p>
        <Button onClick={() => router.push("/check")} className="bg-emerald-500 text-white">
          Start Cost Check <ArrowRight className="ml-2 w-4 h-4" />
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto px-4 py-8 pb-24">
      {/* Income input */}
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 mb-4">
        <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Monthly income (optional)</div>
        <div className="flex items-center gap-2">
          <Input
            placeholder="e.g. 5000"
            className="h-9 text-sm"
            value={rawIncome}
            onChange={(e) => setRawIncome(e.target.value)}
            onBlur={commitIncome}
            onKeyDown={(e) => e.key === "Enter" && commitIncome()}
          />
          <span className="text-xs text-gray-400 whitespace-nowrap">CHF/mo</span>
        </div>
      </div>

      {/* View toggle */}
      <div className="flex gap-2 mb-4">
        {(["monthly", "yearly"] as const).map((v) => (
          <button
            key={v}
            onClick={() => setView(v)}
            className={cn(
              "flex-1 py-2 rounded-xl text-sm font-semibold transition-all capitalize",
              view === v ? "bg-gray-900 text-white" : "bg-white text-gray-500 border border-gray-200"
            )}
          >
            {v}
          </button>
        ))}
      </div>

      {/* KPI cards */}
      <div className="grid grid-cols-2 gap-3 mb-4">
        {monthlyIncome != null && (
          <div className="col-span-2 bg-white rounded-2xl p-4 border border-gray-100 shadow-sm">
            <div className="text-xs text-gray-400 font-medium uppercase tracking-wide mb-1">Income</div>
            <div className="text-2xl font-extrabold text-gray-900">{formatCHF(monthlyIncome * mult)}</div>
          </div>
        )}
        <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm">
          <div className="text-xs text-gray-400 font-medium uppercase tracking-wide mb-1">Recurring costs</div>
          <div className="text-2xl font-extrabold text-gray-900">{formatCHF(summary.totalMonthly * mult)}</div>
          <div className="text-xs text-gray-400 mt-0.5">{summary.itemCount} items</div>
        </div>
        {freeMoney !== null ? (
          <div className={cn(
            "rounded-2xl p-4 border shadow-sm",
            freeMoney >= 0 ? "bg-emerald-50 border-emerald-200" : "bg-red-50 border-red-200"
          )}>
            <div className={cn("text-xs font-medium uppercase tracking-wide mb-1", freeMoney >= 0 ? "text-emerald-600" : "text-red-500")}>
              Free money
            </div>
            <div className={cn("text-2xl font-extrabold", freeMoney >= 0 ? "text-emerald-700" : "text-red-600")}>
              {formatCHF(freeMoney * mult)}
            </div>
          </div>
        ) : (
          <div className="bg-gray-50 rounded-2xl p-4 border border-gray-100 shadow-sm flex items-center justify-center text-xs text-gray-400 text-center">
            Add income<br />to see free money
          </div>
        )}
        {summary.savingsMonthly > 0 && (
          <div className="col-span-2 bg-blue-50 rounded-2xl p-4 border border-blue-100 shadow-sm">
            <div className="text-xs text-blue-600 font-medium uppercase tracking-wide mb-1">Possible savings</div>
            <div className="text-2xl font-extrabold text-blue-700">{formatCHF(summary.savingsMonthly * mult)}</div>
            <div className="text-xs text-blue-400 mt-0.5">if you act on flagged items</div>
          </div>
        )}
      </div>

      {/* Pie chart */}
      {catData.length > 0 && (
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 mb-4">
          <h3 className="text-sm font-semibold text-gray-700 mb-4">Spending by category</h3>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={catData} cx="50%" cy="50%" innerRadius={55} outerRadius={85} paddingAngle={3} dataKey="value">
                {catData.map((_, i) => (
                  <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(v) => formatCHF(Number(v))} />
              <Legend formatter={(value) => <span className="text-xs text-gray-600">{value}</span>} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Bar chart */}
      <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 mb-4">
        <h3 className="text-sm font-semibold text-gray-700 mb-4">Cost status breakdown</h3>
        <ResponsiveContainer width="100%" height={160}>
          <BarChart data={barData} margin={{ top: 4, right: 4, left: 4, bottom: 4 }}>
            <XAxis dataKey="name" tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `${v}`} />
            <Tooltip formatter={(v) => formatCHF(Number(v))} />
            <Bar dataKey="value" radius={[8, 8, 0, 0]}>
              {barData.map((entry, i) => (
                <Cell key={i} fill={entry.fill} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Next actions */}
      <div className="bg-gray-900 rounded-2xl p-5 text-white mb-4">
        <div className="flex items-center gap-2 mb-3">
          <PiggyBank className="w-5 h-5 text-emerald-400" />
          <h3 className="text-sm font-semibold">Your next actions</h3>
        </div>
        <ul className="space-y-2">
          {items.filter(i => i.status === "cancel").map(i => (
            <li key={i.id} className="text-sm text-gray-300 flex items-start gap-2">
              <span className="text-red-400 mt-0.5 flex-shrink-0">✕</span>
              Cancel <strong className="text-white ml-1">{i.name}</strong>
              <span className="ml-auto text-emerald-400 font-semibold">save {formatCHF(i.amount)}/mo</span>
            </li>
          ))}
          {items.filter(i => i.status === "review").map(i => (
            <li key={i.id} className="text-sm text-gray-300 flex items-start gap-2">
              <span className="text-amber-400 mt-0.5 flex-shrink-0">?</span>
              Negotiate <strong className="text-white ml-1">{i.name}</strong>
              <span className="ml-auto text-gray-500 font-semibold">{formatCHF(i.amount)}/mo</span>
            </li>
          ))}
          {!items.some(i => i.status !== "keep") && (
            <li className="text-sm text-gray-400">
              Go back to review step to mark items for cancellation.
            </li>
          )}
        </ul>
      </div>

      {/* Actions */}
      <div className="flex gap-3">
        <Button
          variant="outline"
          className="flex-1 rounded-xl font-semibold"
          onClick={() => router.push("/dashboard/letters")}
        >
          <FileText className="w-4 h-4 mr-1.5" /> Letters
        </Button>
        <Button
          variant="outline"
          className="flex-1 rounded-xl font-semibold"
          onClick={() => { reset(); router.push("/check"); }}
        >
          <RefreshCw className="w-4 h-4 mr-1.5" /> New scan
        </Button>
      </div>
    </div>
  );
}
