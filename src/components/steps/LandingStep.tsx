"use client";

import { useScanStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { ArrowRight, TrendingDown, Clock, Zap } from "lucide-react";

export function LandingStep() {
  const setStep = useScanStore((s) => s.setStep);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-emerald-950 flex flex-col items-center justify-center px-4 py-16">
      {/* Logo */}
      <div className="mb-10 flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center">
          <TrendingDown className="w-5 h-5 text-white" />
        </div>
        <span className="text-white font-bold text-lg tracking-tight">CostLeak</span>
      </div>

      {/* Headline */}
      <div className="text-center max-w-2xl mb-8">
        <h1 className="text-5xl md:text-6xl font-extrabold text-white leading-tight mb-4">
          Find out where your<br />
          <span className="text-emerald-400">money leaks</span> every month
        </h1>
        <p className="text-gray-400 text-xl leading-relaxed">
          Scan your recurring costs in 3 minutes. See what you're paying, what you could cancel, and how much you could save.
        </p>
      </div>

      {/* CTA */}
      <Button
        size="lg"
        onClick={() => setStep("intro")}
        className="bg-emerald-500 hover:bg-emerald-400 text-white text-lg px-8 py-6 rounded-2xl font-bold shadow-lg shadow-emerald-900/50 transition-all hover:scale-105"
      >
        Start cost check
        <ArrowRight className="ml-2 w-5 h-5" />
      </Button>

      <p className="text-gray-500 text-sm mt-4">No account needed · Takes ~3 minutes</p>

      {/* Social proof hints */}
      <div className="mt-16 grid grid-cols-3 gap-6 max-w-lg text-center">
        <div>
          <div className="text-3xl font-bold text-white">CHF 200+</div>
          <div className="text-gray-500 text-sm mt-1">avg. monthly savings found</div>
        </div>
        <div>
          <div className="text-3xl font-bold text-white">3 min</div>
          <div className="text-gray-500 text-sm mt-1">to complete the scan</div>
        </div>
        <div>
          <div className="text-3xl font-bold text-white">100%</div>
          <div className="text-gray-500 text-sm mt-1">private, no bank login</div>
        </div>
      </div>
    </div>
  );
}
