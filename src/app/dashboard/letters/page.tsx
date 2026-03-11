"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useScanStore } from "@/lib/store";
import { formatCHF } from "@/lib/data";
import { CostItem } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Copy, Check, FileText, ArrowRight, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

function generateLetter(item: CostItem): string {
  const today = new Date().toLocaleDateString("de-CH");
  return `Subject: Cancellation of Subscription — ${item.name}

Date: ${today}

To Whom It May Concern,

I am writing to formally cancel my subscription to ${item.name}, effective at the earliest possible date as per the applicable notice period.

My current subscription costs CHF ${item.amount} per month. I would appreciate a written confirmation of the cancellation, including the final billing date.

Please ensure that no further charges are applied to my payment method after the cancellation takes effect.

Thank you for your assistance.

Kind regards,

[Your Name]
[Your Email]
[Your Address]
`;
}

function LetterCard({ item }: { item: CostItem }) {
  const [expanded, setExpanded] = useState(false);
  const [copied, setCopied] = useState(false);
  const letter = generateLetter(item);

  const copy = async () => {
    await navigator.clipboard.writeText(letter);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="flex items-center gap-3 px-4 py-3 border-b border-gray-50">
        <span className="text-xl">{item.icon ?? "📦"}</span>
        <div className="flex-1">
          <div className="font-semibold text-gray-800 text-sm">{item.name}</div>
          <div className="text-xs text-red-500 font-medium">{formatCHF(item.amount)}/mo — marked for cancellation</div>
        </div>
        <button
          onClick={() => setExpanded(!expanded)}
          className="text-xs font-semibold text-emerald-600 hover:text-emerald-500 transition-colors"
        >
          {expanded ? "Hide" : "View letter"}
        </button>
      </div>

      {expanded && (
        <div className="px-4 pb-4 pt-3">
          <pre className="text-xs text-gray-600 leading-relaxed whitespace-pre-wrap font-sans bg-gray-50 rounded-xl p-4 mb-3 border border-gray-100">
            {letter}
          </pre>
          <div className="flex gap-2">
            <Button
              size="sm"
              onClick={copy}
              className={cn(
                "flex-1 h-8 text-xs font-semibold rounded-lg transition-all",
                copied
                  ? "bg-emerald-500 text-white"
                  : "bg-gray-900 hover:bg-gray-800 text-white"
              )}
            >
              {copied ? (
                <><Check className="w-3.5 h-3.5 mr-1" /> Copied!</>
              ) : (
                <><Copy className="w-3.5 h-3.5 mr-1" /> Copy to clipboard</>
              )}
            </Button>
            <Button
              size="sm"
              variant="outline"
              className="h-8 text-xs rounded-lg"
              onClick={() => {
                const blob = new Blob([letter], { type: "text/plain" });
                const url = URL.createObjectURL(blob);
                const a = document.createElement("a");
                a.href = url;
                a.download = `cancellation-${item.name.toLowerCase().replace(/\s+/g, "-")}.txt`;
                a.click();
                URL.revokeObjectURL(url);
              }}
            >
              <FileText className="w-3.5 h-3.5 mr-1" /> Download
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

export default function LettersPage() {
  const router = useRouter();
  const items = useScanStore((s) => s.items);
  const cancelItems = items.filter((i) => i.status === "cancel");
  const reviewItems = items.filter((i) => i.status === "review");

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
      <div className="mb-6">
        <h1 className="text-2xl font-extrabold text-gray-900">Cancellation Letters</h1>
        <p className="text-gray-500 text-sm mt-1">
          Ready-to-send templates for services you want to cancel. Copy and customize with your name and address.
        </p>
      </div>

      {cancelItems.length === 0 ? (
        <div className="bg-amber-50 rounded-2xl border border-amber-200 p-6 text-center">
          <div className="text-2xl mb-2">✂️</div>
          <p className="text-amber-700 font-semibold mb-1">No items marked for cancellation</p>
          <p className="text-amber-600 text-sm mb-4">Go back to the review step and mark items as "cancel" to generate letters.</p>
          <Button
            size="sm"
            onClick={() => router.push("/check")}
            className="bg-amber-500 hover:bg-amber-400 text-white"
          >
            Back to review
          </Button>
        </div>
      ) : (
        <>
          <div className="bg-emerald-50 border border-emerald-200 rounded-2xl px-4 py-3 mb-4 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-emerald-600 flex-shrink-0" />
            <span className="text-emerald-700 text-sm font-medium">
              {cancelItems.length} letter{cancelItems.length !== 1 ? "s" : ""} ready ·{" "}
              Potential savings: {formatCHF(cancelItems.reduce((s, i) => s + i.amount, 0))}/mo
            </span>
          </div>
          <div className="space-y-3 mb-6">
            {cancelItems.map((item) => (
              <LetterCard key={item.id} item={item} />
            ))}
          </div>
        </>
      )}

      {reviewItems.length > 0 && (
        <div className="mt-4">
          <h2 className="text-sm font-semibold text-gray-700 mb-3">
            Items under review — consider negotiating
          </h2>
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 space-y-2">
            {reviewItems.map((item) => (
              <div key={item.id} className="flex items-center gap-3">
                <span className="text-base">{item.icon ?? "📦"}</span>
                <span className="flex-1 text-sm text-gray-700">{item.name}</span>
                <span className="text-xs text-amber-600 font-semibold">{formatCHF(item.amount)}/mo</span>
              </div>
            ))}
          </div>
          <p className="text-xs text-gray-400 mt-2">
            Tip: Call the provider and ask for a loyalty discount — often 20–40% off.
          </p>
        </div>
      )}
    </div>
  );
}
