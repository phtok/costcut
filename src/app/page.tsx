"use client";

import { useScanStore } from "@/lib/store";
import { LandingStep } from "@/components/steps/LandingStep";
import { IntroStep } from "@/components/steps/IntroStep";
import { CategoriesStep } from "@/components/steps/CategoriesStep";
import { CostsStep } from "@/components/steps/CostsStep";
import { ReviewStep } from "@/components/steps/ReviewStep";
import { ResultStep } from "@/components/steps/ResultStep";
import { DashboardStep } from "@/components/steps/DashboardStep";

export default function Home() {
  const step = useScanStore((s) => s.step);

  return (
    <>
      {step === "landing" && <LandingStep />}
      {step === "intro" && <IntroStep />}
      {step === "categories" && <CategoriesStep />}
      {step === "costs" && <CostsStep />}
      {step === "review" && <ReviewStep />}
      {step === "result" && <ResultStep />}
      {step === "dashboard" && <DashboardStep />}
    </>
  );
}
