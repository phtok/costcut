export type Category =
  | "streaming"
  | "software"
  | "mobile"
  | "internet"
  | "insurance"
  | "fitness"
  | "transport"
  | "housing"
  | "other";

export type CostStatus = "keep" | "review" | "cancel";

export interface CostItem {
  id: string;
  name: string;
  category: Category;
  amount: number; // monthly CHF
  status: CostStatus;
  isCustom?: boolean;
  icon?: string;
}

export type CheckStep = "intro" | "categories" | "costs" | "review";

export interface ScanSummary {
  totalMonthly: number;
  totalYearly: number;
  savingsMonthly: number;
  savingsYearly: number;
  keepMonthly: number;
  reviewMonthly: number;
  cancelMonthly: number;
  itemCount: number;
  topCategory: Category | null;
}
