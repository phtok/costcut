"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useScanStore } from "@/lib/store";
import { calcSummary } from "@/lib/calculations";
import { formatCHF, CATEGORIES } from "@/lib/data";
import { CostItem, CostStatus } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowRight, Pencil, Trash2, Plus, CheckCircle2, AlertCircle, XCircle } from "lucide-react";
import { cn } from "@/lib/utils";

const STATUS_STYLE: Record<CostStatus, string> = {
  keep: "bg-emerald-100 text-emerald-700",
  review: "bg-amber-100 text-amber-700",
  cancel: "bg-red-100 text-red-700",
};

const STATUS_ICONS: Record<CostStatus, React.ElementType> = {
  keep: CheckCircle2,
  review: AlertCircle,
  cancel: XCircle,
};

function EditableRow({ item }: { item: CostItem }) {
  const { updateItemAmount, updateItemStatus, removeItem } = useScanStore();
  const [editing, setEditing] = useState(false);
  const [raw, setRaw] = useState(String(item.amount));

  const commit = () => {
    const n = parseFloat(raw);
    if (!isNaN(n) && n >= 0) updateItemAmount(item.id, n);
    setEditing(false);
  };

  const StatusIcon = STATUS_ICONS[item.status];
  const nextStatus: Record<CostStatus, CostStatus> = { keep: "review", review: "cancel", cancel: "keep" };

  return (
    <tr className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
      <td className="py-3 px-4">
        <div className="flex items-center gap-2.5">
          <span className="text-lg w-6 text-center">{item.icon ?? "📦"}</span>
          <span className="text-sm font-medium text-gray-800">{item.name}</span>
          {item.isCustom && (
            <span className="text-xs bg-gray-100 text-gray-500 px-1.5 py-0.5 rounded font-medium">custom</span>
          )}
        </div>
      </td>
      <td className="py-3 px-4">
        <span className="text-xs text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full">
          {CATEGORIES.find(c => c.id === item.category)?.label ?? item.category}
        </span>
      </td>
      <td className="py-3 px-4 text-right">
        {editing ? (
          <Input
            autoFocus
            className="w-20 h-7 text-right text-xs ml-auto"
            value={raw}
            onChange={(e) => setRaw(e.target.value)}
            onBlur={commit}
            onKeyDown={(e) => e.key === "Enter" && commit()}
          />
        ) : (
          <button
            onClick={() => { setEditing(true); setRaw(String(item.amount)); }}
            className="text-sm font-semibold text-gray-700 hover:text-emerald-600 transition-colors flex items-center gap-1 ml-auto"
          >
            {formatCHF(item.amount)}
            <Pencil className="w-3 h-3 text-gray-300" />
          </button>
        )}
      </td>
      <td className="py-3 px-4 text-right">
        <span className="text-sm text-gray-500">{formatCHF(item.amount * 12)}</span>
      </td>
      <td className="py-3 px-4">
        <button
          onClick={() => updateItemStatus(item.id, nextStatus[item.status])}
          className={cn("flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full transition-all", STATUS_STYLE[item.status])}
        >
          <StatusIcon className="w-3 h-3" />
          {item.status}
        </button>
      </td>
      <td className="py-3 px-4">
        <button onClick={() => removeItem(item.id)} className="text-gray-300 hover:text-red-400 transition-colors">
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      </td>
    </tr>
  );
}

export default function CostsPage() {
  const router = useRouter();
  const { items, selectedCategories, addCustomItem } = useScanStore();
  const summary = calcSummary(items);
  const [addName, setAddName] = useState("");
  const [addAmount, setAddAmount] = useState("");
  const [addCat, setAddCat] = useState<string>("other");
  const [showAdd, setShowAdd] = useState(false);

  const addItem = () => {
    const n = parseFloat(addAmount);
    if (addName.trim() && !isNaN(n) && n > 0) {
      addCustomItem({
        id: Math.random().toString(36).slice(2, 9),
        name: addName.trim(),
        category: addCat as any,
        amount: n,
        icon: "📦",
      });
      setAddName(""); setAddAmount(""); setShowAdd(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <p className="text-gray-500 mb-4">No cost entries yet. Run a scan first.</p>
        <Button onClick={() => router.push("/check")} className="bg-emerald-500 text-white">
          Start Cost Check <ArrowRight className="ml-2 w-4 h-4" />
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 pb-24">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-extrabold text-gray-900">My Costs</h1>
          <p className="text-gray-500 text-sm mt-0.5">
            {summary.itemCount} items · {formatCHF(summary.totalMonthly)}/mo · {formatCHF(summary.totalYearly)}/yr
          </p>
        </div>
        <Button
          size="sm"
          onClick={() => setShowAdd(!showAdd)}
          className="bg-emerald-500 hover:bg-emerald-400 text-white rounded-xl"
        >
          <Plus className="w-4 h-4 mr-1" /> Add item
        </Button>
      </div>

      {/* Add form */}
      {showAdd && (
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 mb-4 flex flex-wrap gap-2 items-end">
          <div className="flex-1 min-w-[140px]">
            <label className="text-xs text-gray-500 mb-1 block">Name</label>
            <Input
              autoFocus
              placeholder="e.g. Netflix"
              className="h-8 text-sm"
              value={addName}
              onChange={(e) => setAddName(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addItem()}
            />
          </div>
          <div className="w-28">
            <label className="text-xs text-gray-500 mb-1 block">Amount (CHF/mo)</label>
            <Input
              placeholder="e.g. 20"
              className="h-8 text-sm"
              value={addAmount}
              onChange={(e) => setAddAmount(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addItem()}
            />
          </div>
          <div className="w-36">
            <label className="text-xs text-gray-500 mb-1 block">Category</label>
            <select
              value={addCat}
              onChange={(e) => setAddCat(e.target.value)}
              className="h-8 w-full rounded-md border border-gray-200 text-sm px-2 bg-white text-gray-800"
            >
              {CATEGORIES.map(c => <option key={c.id} value={c.id}>{c.label}</option>)}
            </select>
          </div>
          <Button size="sm" onClick={addItem} className="h-8 bg-emerald-500 text-white hover:bg-emerald-400">
            Add
          </Button>
          <button onClick={() => setShowAdd(false)} className="text-gray-400 hover:text-gray-700 text-sm">✕</button>
        </div>
      )}

      {/* Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="text-left text-xs font-semibold text-gray-400 uppercase tracking-wide py-3 px-4">Name</th>
                <th className="text-left text-xs font-semibold text-gray-400 uppercase tracking-wide py-3 px-4">Category</th>
                <th className="text-right text-xs font-semibold text-gray-400 uppercase tracking-wide py-3 px-4">Monthly</th>
                <th className="text-right text-xs font-semibold text-gray-400 uppercase tracking-wide py-3 px-4">Yearly</th>
                <th className="text-left text-xs font-semibold text-gray-400 uppercase tracking-wide py-3 px-4">Status</th>
                <th className="py-3 px-4"></th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <EditableRow key={item.id} item={item} />
              ))}
            </tbody>
            <tfoot>
              <tr className="border-t-2 border-gray-100 bg-gray-50">
                <td className="py-3 px-4 text-sm font-bold text-gray-800" colSpan={2}>Total</td>
                <td className="py-3 px-4 text-right text-sm font-bold text-gray-800">{formatCHF(summary.totalMonthly)}</td>
                <td className="py-3 px-4 text-right text-sm font-bold text-gray-800">{formatCHF(summary.totalYearly)}</td>
                <td colSpan={2} className="py-3 px-4">
                  {summary.savingsMonthly > 0 && (
                    <span className="text-xs text-emerald-600 font-semibold">
                      Save {formatCHF(summary.savingsMonthly)}/mo possible
                    </span>
                  )}
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </div>
  );
}
