"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useScanStore } from "@/lib/store";
import { calcSummary, getCategoryEmoji, getCategoryLabel, generateShareText } from "@/lib/calculations";
import { formatCHF } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  TrendingDown, Copy, CheckCircle2, AlertCircle, XCircle,
  LayoutDashboard, FileText, Sparkles, Share2, ArrowLeft,
  RefreshCw
} from "lucide-react";
import { cn } from "@/lib/utils";

function ShareCard({ savingsMonthly, savingsYearly, totalMonthly }: {
  savingsMonthly: number; savingsYearly: number; totalMonthly: number;
}) {
  const [copied, setCopied] = useState(false);
  const shareText = generateShareText(savingsMonthly, savingsYearly);
  const appUrl = typeof window !== "undefined" ? window.location.origin : "https://costleak.app";

  const copy = async () => {
    await navigator.clipboard.writeText(shareText + " → " + appUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const shareLinks = [
    {
      label: "Share on X",
      href: `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText + " → " + appUrl)}`,
    },
    {
      label: "Share on LinkedIn",
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(appUrl)}`,
    },
    {
      label: "Share on WhatsApp",
      href: `https://wa.me/?text=${encodeURIComponent(shareText + " → " + appUrl)}`,
    },
  ];

  return (
    <div className="bg-gradient-to-br from-gray-900 to-emerald-950 rounded-2xl p-6 text-white shadow-xl">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-6 h-6 rounded-md bg-emerald-500 flex items-center justify-center">
          <TrendingDown className="w-4 h-4 text-white" />
        </div>
        <span className="font-bold text-sm tracking-tight">CostLeak</span>
      </div>
      {savingsMonthly > 0 ? (
        <>
          <div className="text-4xl font-extrabold text-emerald-400 mb-0.5">
            {formatCHF(savingsMonthly)}<span className="text-xl font-semibold text-emerald-300">/mo</span>
          </div>
          <div className="text-gray-300 text-sm">potential savings found</div>
          <div className="text-gray-500 text-xs mt-0.5">{formatCHF(savingsYearly)} per year</div>
        </>
      ) : (
        <div className="text-2xl font-bold text-white">Your finances look lean! 💪</div>
      )}
      <div className="text-gray-500 text-xs border-t border-gray-700 pt-3 mt-4">
        Total recurring costs: {formatCHF(totalMonthly)}/month
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <button
          onClick={copy}
          className="flex items-center gap-1.5 text-xs text-gray-300 hover:text-white border border-gray-600 hover:border-gray-400 rounded-lg px-3 py-2 transition-all"
        >
          <Copy className="w-3.5 h-3.5" />
          {copied ? "Copied!" : "Copy text"}
        </button>
        {shareLinks.map((link) => (
          <a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs text-gray-300 hover:text-white border border-gray-600 hover:border-gray-400 rounded-lg px-3 py-2 transition-all"
          >
            <Share2 className="w-3.5 h-3.5" />
            {link.label.replace("Share on ", "")}
          </a>
        ))}
      </div>
    </div>
  );
}

export default function ResultPage() {
  const router = useRouter();
  const { items, reset } = useScanStore();
  const summary = calcSummary(items);

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="text-center">
          <p className="text-gray-500 mb-4">No scan data found.</p>
          <Button onClick={() => router.push("/check")} className="bg-emerald-500 text-white">
            Start a new scan
          </Button>
        </div>
      </div>
    );
  }

  const cancelItems = items.filter((i) => i.status === "cancel");
  const reviewItems = items.filter((i) => i.status === "review");
  const keepItems = items.filter((i) => i.status === "keep");

  const nextActions = [
    cancelItems.length > 0 && `Cancel ${cancelItems.map(i => i.name).join(", ")}`,
    reviewItems.length > 0 && `Negotiate or downgrade: ${reviewItems.map(i => i.name).join(", ")}`,
    summary.savingsYearly > 500 && `Invest your ${formatCHF(summary.savingsYearly)} yearly savings`,
  ].filter(Boolean) as string[];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top bar */}
      <div className="bg-white border-b border-gray-100 px-4 py-3 flex items-center justify-between max-w-xl mx-auto">
        <button
          onClick={() => router.back()}
          className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-800"
        >
          <ArrowLeft className="w-4 h-4" /> Back
        </button>
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-md bg-emerald-500 flex items-center justify-center">
            <TrendingDown className="w-3.5 h-3.5 text-white" />
          </div>
          <span className="font-bold text-sm text-gray-900">CostLeak</span>
        </div>
        <button
          onClick={() => { reset(); router.push("/check"); }}
          className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-gray-700"
        >
          <RefreshCw className="w-3.5 h-3.5" /> New scan
        </button>
      </div>

      <div className="max-w-xl mx-auto px-4 pt-8 pb-24">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-700 text-sm font-semibold px-4 py-2 rounded-full mb-4">
            <Sparkles className="w-4 h-4" />
            Scan complete
          </div>
          <h1 className="text-3xl font-extrabold text-gray-900 mb-1">Your cost overview</h1>
          <p className="text-gray-500 text-sm">
            Based on {summary.itemCount} recurring items
          </p>
        </div>

        {/* Big metrics */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 text-center">
            <div className="text-xs text-gray-400 font-medium uppercase tracking-wide mb-1">Monthly costs</div>
            <div className="text-3xl font-extrabold text-gray-900">{formatCHF(summary.totalMonthly)}</div>
          </div>
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 text-center">
            <div className="text-xs text-gray-400 font-medium uppercase tracking-wide mb-1">Yearly costs</div>
            <div className="text-3xl font-extrabold text-gray-900">{formatCHF(summary.totalYearly)}</div>
          </div>
          {summary.savingsMonthly > 0 && (
            <>
              <div className="bg-emerald-50 rounded-2xl p-5 shadow-sm border border-emerald-200 text-center">
                <div className="text-xs text-emerald-600 font-medium uppercase tracking-wide mb-1">Possible savings</div>
                <div className="text-3xl font-extrabold text-emerald-600">{formatCHF(summary.savingsMonthly)}/mo</div>
              </div>
              <div className="bg-emerald-50 rounded-2xl p-5 shadow-sm border border-emerald-200 text-center">
                <div className="text-xs text-emerald-600 font-medium uppercase tracking-wide mb-1">Yearly savings</div>
                <div className="text-3xl font-extrabold text-emerald-600">{formatCHF(summary.savingsYearly)}</div>
              </div>
            </>
          )}
        </div>

        {/* Stats row */}
        <div className="flex gap-3 mb-6">
          <div className="flex-1 bg-white rounded-xl px-3 py-2.5 border border-gray-100 shadow-sm text-center">
            <div className="text-xs text-gray-400">Items</div>
            <div className="text-lg font-bold text-gray-800">{summary.itemCount}</div>
          </div>
          <div className="flex-1 bg-white rounded-xl px-3 py-2.5 border border-gray-100 shadow-sm text-center">
            <div className="text-xs text-gray-400">Largest category</div>
            <div className="text-sm font-bold text-gray-800 truncate">
              {getCategoryEmoji(summary.topCategory)} {getCategoryLabel(summary.topCategory)}
            </div>
          </div>
          <div className="flex-1 bg-white rounded-xl px-3 py-2.5 border border-gray-100 shadow-sm text-center">
            <div className="text-xs text-gray-400">To cancel</div>
            <div className="text-lg font-bold text-red-500">{cancelItems.length}</div>
          </div>
        </div>

        {/* Breakdown */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 mb-4">
          <h3 className="text-sm font-semibold text-gray-700 mb-3">Breakdown by status</h3>
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                <span className="text-gray-600">Keep ({keepItems.length})</span>
              </div>
              <span className="font-semibold text-gray-800">{formatCHF(summary.keepMonthly)}/mo</span>
            </div>
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2 text-sm">
                <AlertCircle className="w-4 h-4 text-amber-500" />
                <span className="text-gray-600">Review ({reviewItems.length})</span>
              </div>
              <span className="font-semibold text-gray-800">{formatCHF(summary.reviewMonthly)}/mo</span>
            </div>
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2 text-sm">
                <XCircle className="w-4 h-4 text-red-500" />
                <span className="text-gray-600">Cancel ({cancelItems.length})</span>
              </div>
              <span className="font-semibold text-red-500">{formatCHF(summary.cancelMonthly)}/mo</span>
            </div>
          </div>
        </div>

        {/* Next actions */}
        {nextActions.length > 0 && (
          <div className="bg-blue-50 rounded-2xl border border-blue-100 p-4 mb-4">
            <h3 className="text-sm font-semibold text-blue-800 mb-2">Recommended next steps</h3>
            <ul className="space-y-1.5">
              {nextActions.map((a, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-blue-700">
                  <span className="text-blue-400 mt-0.5">→</span>
                  {a}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Share card */}
        <div className="mb-6">
          <h3 className="text-sm font-semibold text-gray-700 mb-3 text-center">Share your result</h3>
          <ShareCard
            savingsMonthly={summary.savingsMonthly}
            savingsYearly={summary.savingsYearly}
            totalMonthly={summary.totalMonthly}
          />
        </div>

        {/* CTAs */}
        <div className="space-y-3">
          <Button
            className="w-full bg-gray-900 hover:bg-gray-800 text-white text-base font-bold py-6 rounded-2xl"
            onClick={() => router.push("/dashboard")}
          >
            <LayoutDashboard className="mr-2 w-4 h-4" />
            Open mini dashboard
          </Button>
          <Button
            variant="outline"
            className="w-full text-base font-semibold py-6 rounded-2xl border-2"
            onClick={() => router.push("/dashboard/letters")}
          >
            <FileText className="mr-2 w-4 h-4" />
            Generate cancellation letters
            {cancelItems.length > 0 && (
              <Badge variant="secondary" className="ml-2 text-xs">{cancelItems.length}</Badge>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}
