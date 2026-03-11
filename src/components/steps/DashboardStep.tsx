"use client";

import { useState } from "react";
import { useScanStore } from "@/lib/store";
import { calcSummary, getCategoryEmoji, getCategoryLabel } from "@/lib/calculations";
import { formatCHF, CATEGORIES } from "@/lib/data";
import { Category } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend
} from "recharts";
import { TrendingDown, RefreshCw, PiggyBank, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";

const CHART_COLORS = [
  "#10b981", "#3b82f6", "#f59e0b", "#ef4444",
  "#8b5cf6", "#ec4899", "#14b8a6", "#f97316", "#6366f1"
];

function IncomeInput({ value, onChange }: { value: number | null; onChange: (v: number | null) => void }) {
  const [raw, setRaw] = useState(value ? String(value) : "");
  const commit = () => {
    const n = parseFloat(raw);
    onChange(!isNaN(n) && n > 0 ? n : null);
  };
  return (
    <div className="flex items-center gap-2">
      <Input
        placeholder="Monthly income (optional)"
        className="h-9 text-sm"
        value={raw}
        onChange={(e) => setRaw(e.target.value)}
        onBlur={commit}
        onKeyDown={(e) => e.key === "Enter" && commit()}
      />
      <span className="text-xs text-gray-400 whitespace-nowrap">CHF/mo</span>
    </div>
  );
}

export function DashboardStep() {
  const { items, monthlyIncome, setMonthlyIncome, setStep, reset } = useScanStore();
  const summary = calcSummary(items);
  const [view, setView] = useState<"monthly" | "yearly">("monthly");

  const mult = view === "yearly" ? 12 : 1;

  // Pie chart data by category
  const catData = CATEGORIES
    .map((c) => ({
      name: c.label,
      value: items.filter((i) => i.category === c.id).reduce((s, i) => s + i.amount * mult, 0),
      emoji: c.emoji,
    }))
    .filter((d) => d.value > 0);

  // Bar chart: keep vs possible savings
  const barData = [
    { name: "Keep", value: summary.keepMonthly * mult, fill: "#10b981" },
    { name: "Review", value: summary.reviewMonthly * mult, fill: "#f59e0b" },
    { name: "Cancel", value: summary.cancelMonthly * mult, fill: "#ef4444" },
  ];

  const freeMoney = monthlyIncome != null ? monthlyIncome - summary.totalMonthly : null;

  return (
    <div className="min-h-screen bg-gray-50 px-4 pt-8 pb-24">
      <div className="max-w-xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-gray-900 flex items-center justify-center">
              <TrendingDown className="w-4 h-4 text-emerald-400" />
            </div>
            <span className="text-lg font-extrabold text-gray-900">CostLeak Dashboard</span>
          </div>
          <button
            onClick={() => { reset(); setStep("landing"); }}
            className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-gray-700 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" /> New scan
          </button>
        </div>

        {/* Income input */}
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 mb-4">
          <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Monthly income</div>
          <IncomeInput value={monthlyIncome} onChange={setMonthlyIncome} />
        </div>

        {/* View toggle */}
        <div className="flex gap-2 mb-4">
          <button
            onClick={() => setView("monthly")}
            className={cn("flex-1 py-2 rounded-xl text-sm font-semibold transition-all", view === "monthly" ? "bg-gray-900 text-white" : "bg-white text-gray-500 border border-gray-200")}
          >
            Monthly
          </button>
          <button
            onClick={() => setView("yearly")}
            className={cn("flex-1 py-2 rounded-xl text-sm font-semibold transition-all", view === "yearly" ? "bg-gray-900 text-white" : "bg-white text-gray-500 border border-gray-200")}
          >
            Yearly
          </button>
        </div>

        {/* KPI cards */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          {monthlyIncome != null && (
            <div className="col-span-2 bg-white rounded-2xl p-4 border border-gray-100 shadow-sm">
              <div className="text-xs text-gray-400 font-medium uppercase tracking-wide mb-1">Income</div>
              <div className="text-2xl font-extrabold text-gray-900">{formatCHF((monthlyIncome ?? 0) * mult)}</div>
            </div>
          )}
          <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm">
            <div className="text-xs text-gray-400 font-medium uppercase tracking-wide mb-1">Recurring costs</div>
            <div className="text-2xl font-extrabold text-gray-900">{formatCHF(summary.totalMonthly * mult)}</div>
          </div>
          {freeMoney !== null && (
            <div className={cn("rounded-2xl p-4 border shadow-sm", freeMoney >= 0 ? "bg-emerald-50 border-emerald-200" : "bg-red-50 border-red-200")}>
              <div className={cn("text-xs font-medium uppercase tracking-wide mb-1", freeMoney >= 0 ? "text-emerald-600" : "text-red-500")}>Free money</div>
              <div className={cn("text-2xl font-extrabold", freeMoney >= 0 ? "text-emerald-700" : "text-red-600")}>{formatCHF(freeMoney * mult)}</div>
            </div>
          )}
          {summary.savingsMonthly > 0 && (
            <div className="bg-blue-50 rounded-2xl p-4 border border-blue-100 shadow-sm col-span-2">
              <div className="text-xs text-blue-600 font-medium uppercase tracking-wide mb-1">Possible savings</div>
              <div className="text-2xl font-extrabold text-blue-700">{formatCHF(summary.savingsMonthly * mult)}</div>
              <div className="text-xs text-blue-400 mt-0.5">if you cancel/negotiate {summary.cancelMonthly + summary.reviewMonthly > 0 ? "flagged items" : ""}</div>
            </div>
          )}
        </div>

        {/* Category breakdown pie */}
        {catData.length > 0 && (
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 mb-4">
            <h3 className="text-sm font-semibold text-gray-700 mb-4">Spending by category</h3>
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie
                  data={catData}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={85}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {catData.map((_, i) => (
                    <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(v) => formatCHF(Number(v))} />
                <Legend
                  formatter={(value) => <span className="text-xs text-gray-600">{value}</span>}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        )}

        {/* Keep/Review/Cancel bar */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 mb-4">
          <h3 className="text-sm font-semibold text-gray-700 mb-4">Cost status</h3>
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

        {/* Items list */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 mb-6">
          <h3 className="text-sm font-semibold text-gray-700 mb-3">All recurring items</h3>
          <div className="space-y-0">
            {items.map((item) => (
              <div key={item.id} className="flex items-center gap-3 py-2.5 border-b border-gray-50 last:border-0">
                <span className="text-lg w-6 text-center">{item.icon ?? "📦"}</span>
                <span className="flex-1 text-sm text-gray-700">{item.name}</span>
                <span className={cn("text-xs font-semibold px-2 py-0.5 rounded-full", {
                  "bg-emerald-100 text-emerald-700": item.status === "keep",
                  "bg-amber-100 text-amber-700": item.status === "review",
                  "bg-red-100 text-red-700": item.status === "cancel",
                })}>
                  {item.status}
                </span>
                <span className="text-sm font-semibold text-gray-600">{formatCHF(item.amount * mult)}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Next actions */}
        <div className="bg-gray-900 rounded-2xl p-5 text-white">
          <div className="flex items-center gap-2 mb-3">
            <PiggyBank className="w-5 h-5 text-emerald-400" />
            <h3 className="text-sm font-semibold">Your next actions</h3>
          </div>
          <ul className="space-y-2">
            {items.filter(i => i.status === "cancel").map(i => (
              <li key={i.id} className="text-sm text-gray-300 flex items-start gap-2">
                <span className="text-red-400 mt-0.5">✕</span>
                Cancel <strong className="text-white">{i.name}</strong> → save {formatCHF(i.amount)}/mo
              </li>
            ))}
            {items.filter(i => i.status === "review").map(i => (
              <li key={i.id} className="text-sm text-gray-300 flex items-start gap-2">
                <span className="text-amber-400 mt-0.5">?</span>
                Negotiate <strong className="text-white">{i.name}</strong> ({formatCHF(i.amount)}/mo)
              </li>
            ))}
            {items.filter(i => i.status !== "cancel" && i.status !== "review").length === items.length && (
              <li className="text-sm text-gray-400">No items marked for cancellation yet. Go back to review step.</li>
            )}
          </ul>
        </div>
      </div>
    </div>
  );
}
