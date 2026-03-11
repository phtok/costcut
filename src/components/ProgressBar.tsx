"use client";

const STEPS = ["Categories", "Costs", "Review", "Results"];
const STEP_INDICES: Record<string, number> = {
  categories: 0,
  costs: 1,
  review: 2,
  result: 3,
  dashboard: 3,
};

interface Props {
  step: string;
}

export function ProgressBar({ step }: Props) {
  const currentIdx = STEP_INDICES[step] ?? 0;
  const pct = ((currentIdx) / (STEPS.length - 1)) * 100;

  return (
    <div className="w-full max-w-xl mx-auto px-4">
      <div className="flex justify-between mb-1.5">
        {STEPS.map((s, i) => (
          <span
            key={s}
            className={`text-xs font-medium ${i <= currentIdx ? "text-emerald-600" : "text-gray-300"}`}
          >
            {s}
          </span>
        ))}
      </div>
      <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
        <div
          className="h-full bg-emerald-500 rounded-full transition-all duration-500"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
