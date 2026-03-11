"use client";

import { useScanStore } from "@/lib/store";
import { IntroStep } from "@/components/steps/IntroStep";
import { CategoriesStep } from "@/components/steps/CategoriesStep";
import { CostsStep } from "@/components/steps/CostsStep";
import { ReviewStep } from "@/components/steps/ReviewStep";

export default function CheckPage() {
  const checkStep = useScanStore((s) => s.checkStep);

  return (
    <>
      {checkStep === "intro" && <IntroStep />}
      {checkStep === "categories" && <CategoriesStep />}
      {checkStep === "costs" && <CostsStep />}
      {checkStep === "review" && <ReviewStep />}
    </>
  );
}
