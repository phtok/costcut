"use client";

import { useRouter } from "next/navigation";
import { useScanStore } from "@/lib/store";
import { CostItem, CostStatus } from "@/lib/types";
import { formatCHF } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { ProgressBar } from "@/components/ProgressBar";
import { LiveTotals } from "@/components/LiveTotals";
import { ArrowRight, CheckCircle2, AlertCircle, XCircle } from "lucide-react";
import { cn } from "@/lib/utils";

const STATUS_CONFIG: Record<CostStatus, { label: string; color: string; icon: React.ElementType; ring: string }> = {
  keep: {
    label: "Keep",
    color: "bg-emerald-50 text-emerald-700 border-emerald-300",
    icon: CheckCircle2,
    ring: "ring-emerald-400",
  },
  review: {
    label: "Review",
    color: "bg-amber-50 text-amber-700 border-amber-300",
    icon: AlertCircle,
    ring: "ring-amber-400",
  },
  cancel: {
    label: "Cancel",
    color: "bg-red-50 text-red-700 border-red-300",
    icon: XCircle,
    ring: "ring-red-400",
  },
};

function StatusButton({
  status,
  current,
  onSelect,
}: {
  status: CostStatus;
  current: CostStatus;
  onSelect: (s: CostStatus) => void;
}) {
  const cfg = STATUS_CONFIG[status];
  const Icon = cfg.icon;
  const active = status === current;
  return (
    <button
      onClick={() => onSelect(status)}
      className={cn(
        "flex items-center gap-1 text-xs font-semibold px-2.5 py-1.5 rounded-lg border transition-all",
        active ? cfg.color + " ring-2 " + cfg.ring : "bg-white text-gray-400 border-gray-100 hover:bg-gray-50"
      )}
    >
      <Icon className="w-3.5 h-3.5" />
      {cfg.label}
    </button>
  );
}

function ReviewRow({ item }: { item: CostItem }) {
  const updateItemStatus = useScanStore((s) => s.updateItemStatus);
  return (
    <div className="flex items-center gap-3 py-3 border-b border-gray-100 last:border-0">
      <span className="text-xl w-7 text-center">{item.icon ?? "📦"}</span>
      <div className="flex-1 min-w-0">
        <div className="text-sm font-semibold text-gray-800 truncate">{item.name}</div>
        <div className="text-xs text-gray-400">{formatCHF(item.amount)}/month</div>
      </div>
      <div className="flex gap-1.5 flex-shrink-0">
        {(["keep", "review", "cancel"] as CostStatus[]).map((s) => (
          <StatusButton
            key={s}
            status={s}
            current={item.status}
            onSelect={(st) => updateItemStatus(item.id, st)}
          />
        ))}
      </div>
    </div>
  );
}

export function ReviewStep() {
  const router = useRouter();
  const { items } = useScanStore();

  const cancelCount = items.filter((i) => i.status === "cancel").length;
  const reviewCount = items.filter((i) => i.status === "review").length;

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center px-4 pt-8 pb-24">
      <ProgressBar step="review" />

      <div className="max-w-xl w-full mt-8">
        <h2 className="text-2xl font-extrabold text-gray-900 text-center mb-1">
          What would you cut?
        </h2>
        <p className="text-gray-500 text-center text-sm mb-6">
          Mark each cost: keep, review later, or cancel. Your savings update live.
        </p>

        <div className="sticky top-4 z-10 mb-6">
          <LiveTotals items={items} showSavings />
        </div>

        {cancelCount + reviewCount > 0 && (
          <div className="bg-emerald-50 border border-emerald-200 rounded-2xl px-4 py-3 mb-4 flex items-center gap-2">
            <span className="text-emerald-600 text-sm font-medium">
              ✂️ {cancelCount} to cancel, {reviewCount} to review — nice work!
            </span>
          </div>
        )}

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 px-4 mb-6">
          {items.map((item) => (
            <ReviewRow key={item.id} item={item} />
          ))}
        </div>

        <Button
          className="w-full bg-emerald-500 hover:bg-emerald-400 text-white text-base font-bold py-6 rounded-2xl"
          onClick={() => router.push("/result")}
        >
          See my savings
          <ArrowRight className="ml-2 w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}
