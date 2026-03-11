"use client";

import { useState } from "react";
import { useScanStore } from "@/lib/store";
import { CATEGORIES, formatCHF } from "@/lib/data";
import { Category } from "@/lib/types";
import type { CostItem } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ProgressBar } from "@/components/ProgressBar";
import { LiveTotals } from "@/components/LiveTotals";
import { ArrowRight, Plus, Trash2, ChevronDown, ChevronUp } from "lucide-react";
import { cn } from "@/lib/utils";

function nanoid_simple() {
  return Math.random().toString(36).slice(2, 9);
}

function CostRow({ item }: { item: CostItem }) {
  const { updateItemAmount, removeItem } = useScanStore();
  const [editing, setEditing] = useState(false);
  const [raw, setRaw] = useState(String(item.amount));

  const commit = () => {
    const n = parseFloat(raw);
    if (!isNaN(n) && n >= 0) updateItemAmount(item.id, n);
    setEditing(false);
  };

  return (
    <div className="flex items-center gap-3 py-3 border-b border-gray-100 last:border-0">
      <span className="text-xl w-7 text-center">{item.icon ?? "📦"}</span>
      <span className="flex-1 text-sm font-medium text-gray-800">{item.name}</span>
      <div className="flex items-center gap-1">
        {editing ? (
          <Input
            autoFocus
            className="w-24 h-8 text-right text-sm"
            value={raw}
            onChange={(e) => setRaw(e.target.value)}
            onBlur={commit}
            onKeyDown={(e) => e.key === "Enter" && commit()}
          />
        ) : (
          <button
            onClick={() => { setEditing(true); setRaw(String(item.amount)); }}
            className="text-sm font-semibold text-gray-700 hover:text-emerald-600 border border-dashed border-gray-200 hover:border-emerald-400 rounded-lg px-2 py-1 transition-colors"
          >
            {formatCHF(item.amount)}
          </button>
        )}
        <span className="text-xs text-gray-400">/mo</span>
      </div>
      <button
        onClick={() => removeItem(item.id)}
        className="text-gray-300 hover:text-red-400 transition-colors p-1"
      >
        <Trash2 className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}

function AddCustomItem({ category }: { category: Category }) {
  const addCustomItem = useScanStore((s) => s.addCustomItem);
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");

  const add = () => {
    const n = parseFloat(amount);
    if (name.trim() && !isNaN(n) && n > 0) {
      addCustomItem({ id: nanoid_simple(), name: name.trim(), category, amount: n, icon: "📦" });
      setName("");
      setAmount("");
      setOpen(false);
    }
  };

  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        className="flex items-center gap-1.5 text-xs text-emerald-600 hover:text-emerald-500 font-medium mt-2 py-1"
      >
        <Plus className="w-3.5 h-3.5" /> Add custom item
      </button>
    );
  }

  return (
    <div className="flex gap-2 mt-2 items-center">
      <Input
        autoFocus
        placeholder="Name"
        className="h-8 text-sm flex-1"
        value={name}
        onChange={(e) => setName(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && add()}
      />
      <Input
        placeholder="CHF/mo"
        className="h-8 text-sm w-24"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && add()}
      />
      <Button size="sm" className="h-8 bg-emerald-500 hover:bg-emerald-400 text-white px-3" onClick={add}>
        Add
      </Button>
      <button onClick={() => setOpen(false)} className="text-gray-400 hover:text-gray-600">✕</button>
    </div>
  );
}

export function CostsStep() {
  const { items, selectedCategories, setCheckStep } = useScanStore();
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({});

  const byCategory = selectedCategories.map((cat) => ({
    cat,
    items: items.filter((i) => i.category === cat),
    meta: CATEGORIES.find((c) => c.id === cat)!,
  }));

  const toggle = (cat: string) =>
    setCollapsed((prev) => ({ ...prev, [cat]: !prev[cat] }));

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center px-4 pt-8 pb-24">
      <ProgressBar step="costs" />

      <div className="max-w-xl w-full mt-8">
        <h2 className="text-2xl font-extrabold text-gray-900 text-center mb-1">
          Your recurring costs
        </h2>
        <p className="text-gray-500 text-center text-sm mb-6">
          We pre-filled common amounts — tap any to edit.
        </p>

        {/* Live totals sticky */}
        <div className="sticky top-4 z-10 mb-6">
          <LiveTotals items={items} />
        </div>

        <div className="space-y-3 mb-8">
          {byCategory.map(({ cat, items: catItems, meta }) => (
            <div key={cat} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <button
                onClick={() => toggle(cat)}
                className="w-full flex items-center justify-between px-4 py-3 hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center gap-2">
                  <span className="text-lg">{meta.emoji}</span>
                  <span className="font-semibold text-gray-800">{meta.label}</span>
                  <span className="text-xs text-gray-400 ml-1">
                    ({catItems.length} item{catItems.length !== 1 ? "s" : ""})
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-gray-500">
                    {formatCHF(catItems.reduce((s, i) => s + i.amount, 0))}/mo
                  </span>
                  {collapsed[cat] ? <ChevronDown className="w-4 h-4 text-gray-400" /> : <ChevronUp className="w-4 h-4 text-gray-400" />}
                </div>
              </button>

              {!collapsed[cat] && (
                <div className="px-4 pb-3">
                  {catItems.map((item) => (
                    <CostRow key={item.id} item={item} />
                  ))}
                  <AddCustomItem category={cat} />
                </div>
              )}
            </div>
          ))}
        </div>

        <Button
          className="w-full bg-emerald-500 hover:bg-emerald-400 text-white text-base font-bold py-6 rounded-2xl"
          disabled={items.length === 0}
          onClick={() => setCheckStep("review")}
        >
          Review my costs
          <ArrowRight className="ml-2 w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}
