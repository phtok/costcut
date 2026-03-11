import { CostItem, Category, ScanSummary } from "./types";
import { CATEGORIES } from "./data";

export function calcSummary(items: CostItem[]): ScanSummary {
  const totalMonthly = items.reduce((s, i) => s + i.amount, 0);
  const cancelMonthly = items
    .filter((i) => i.status === "cancel")
    .reduce((s, i) => s + i.amount, 0);
  const reviewMonthly = items
    .filter((i) => i.status === "review")
    .reduce((s, i) => s + i.amount, 0);
  const keepMonthly = items
    .filter((i) => i.status === "keep")
    .reduce((s, i) => s + i.amount, 0);

  const savingsMonthly = cancelMonthly + reviewMonthly * 0.5;

  // top category by total spend
  const byCategory: Record<string, number> = {};
  for (const item of items) {
    byCategory[item.category] = (byCategory[item.category] || 0) + item.amount;
  }
  const topCategory =
    Object.keys(byCategory).length > 0
      ? (Object.entries(byCategory).sort((a, b) => b[1] - a[1])[0][0] as Category)
      : null;

  return {
    totalMonthly,
    totalYearly: totalMonthly * 12,
    savingsMonthly: Math.round(savingsMonthly),
    savingsYearly: Math.round(savingsMonthly * 12),
    keepMonthly: Math.round(keepMonthly),
    reviewMonthly: Math.round(reviewMonthly),
    cancelMonthly: Math.round(cancelMonthly),
    itemCount: items.length,
    topCategory,
  };
}

export function getCategoryLabel(cat: Category | null): string {
  if (!cat) return "—";
  return CATEGORIES.find((c) => c.id === cat)?.label ?? cat;
}

export function getCategoryEmoji(cat: Category | null): string {
  if (!cat) return "📦";
  return CATEGORIES.find((c) => c.id === cat)?.emoji ?? "📦";
}

export function generateShareText(
  savingsMonthly: number,
  savingsYearly: number
): string {
  if (savingsMonthly === 0) {
    return `I scanned my recurring costs with CostLeak — my finances are tight! 💪`;
  }
  return `I just discovered I could save CHF ${savingsMonthly}/month (CHF ${savingsYearly}/year) on recurring costs with CostLeak ✂️`;
}
