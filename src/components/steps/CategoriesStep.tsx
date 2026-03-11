"use client";

import { useScanStore } from "@/lib/store";
import { CATEGORIES } from "@/lib/data";
import { Category } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { ProgressBar } from "@/components/ProgressBar";
import { cn } from "@/lib/utils";

export function CategoriesStep() {
  const { selectedCategories, toggleCategory, confirmCategories } = useScanStore();

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center px-4 pt-8 pb-16">
      <ProgressBar step="categories" />

      <div className="max-w-xl w-full mt-10">
        <h2 className="text-2xl font-extrabold text-gray-900 text-center mb-2">
          Which areas do you spend on?
        </h2>
        <p className="text-gray-500 text-center mb-8">
          Select all that apply — we'll suggest the right recurring costs.
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-8">
          {CATEGORIES.map((cat) => {
            const selected = selectedCategories.includes(cat.id);
            return (
              <button
                key={cat.id}
                onClick={() => toggleCategory(cat.id)}
                className={cn(
                  "flex flex-col items-start gap-1 rounded-2xl p-4 border-2 text-left transition-all",
                  selected
                    ? "bg-emerald-50 border-emerald-400 shadow-sm"
                    : "bg-white border-gray-100 hover:border-gray-200"
                )}
              >
                <span className="text-2xl">{cat.emoji}</span>
                <span className={cn("font-semibold text-sm", selected ? "text-emerald-800" : "text-gray-800")}>
                  {cat.label}
                </span>
                <span className="text-xs text-gray-400">{cat.description}</span>
              </button>
            );
          })}
        </div>

        <Button
          className="w-full bg-emerald-500 hover:bg-emerald-400 text-white text-base font-bold py-6 rounded-2xl disabled:opacity-50"
          disabled={selectedCategories.length === 0}
          onClick={confirmCategories}
        >
          Show my recurring costs
          <ArrowRight className="ml-2 w-4 h-4" />
        </Button>
        {selectedCategories.length === 0 && (
          <p className="text-center text-xs text-gray-400 mt-2">Select at least one category</p>
        )}
      </div>
    </div>
  );
}
