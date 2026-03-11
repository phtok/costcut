"use client";

import { useScanStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, Layers, Scissors } from "lucide-react";

const STEPS_EXPLAINER = [
  {
    icon: Layers,
    title: "Choose your categories",
    desc: "Select which areas of spending are relevant to you — takes 10 seconds.",
  },
  {
    icon: CheckCircle2,
    title: "Confirm your recurring costs",
    desc: "We suggest common subscriptions. You adjust amounts and add any we missed.",
  },
  {
    icon: Scissors,
    title: "See what you could cut",
    desc: "Mark each cost as keep, review, or cancel — and instantly see your potential savings.",
  },
];

export function IntroStep() {
  const setCheckStep = useScanStore((s) => s.setCheckStep);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-4 py-16">
      <div className="max-w-md w-full">
        <div className="text-center mb-10">
          <span className="inline-block bg-emerald-100 text-emerald-700 text-xs font-semibold px-3 py-1 rounded-full mb-4">
            ~3 minutes
          </span>
          <h2 className="text-3xl font-extrabold text-gray-900 mb-3">Here's how it works</h2>
          <p className="text-gray-500">No spreadsheets. No bank login. Just a quick scan.</p>
        </div>

        <div className="space-y-4 mb-10">
          {STEPS_EXPLAINER.map((s, i) => (
            <div
              key={i}
              className="flex gap-4 bg-white rounded-2xl p-5 shadow-sm border border-gray-100"
            >
              <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center">
                <s.icon className="w-5 h-5 text-emerald-600" />
              </div>
              <div>
                <div className="font-semibold text-gray-900">{s.title}</div>
                <div className="text-gray-500 text-sm mt-0.5">{s.desc}</div>
              </div>
            </div>
          ))}
        </div>

        <Button
          className="w-full bg-emerald-500 hover:bg-emerald-400 text-white text-base font-bold py-6 rounded-2xl"
          onClick={() => setCheckStep("categories")}
        >
          Let's go
          <ArrowRight className="ml-2 w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}
