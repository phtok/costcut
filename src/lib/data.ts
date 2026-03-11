import { Category, CostItem } from "./types";

export interface CategoryMeta {
  id: Category;
  label: string;
  emoji: string;
  description: string;
}

export const CATEGORIES: CategoryMeta[] = [
  { id: "streaming", label: "Streaming", emoji: "🎬", description: "Netflix, Spotify, Disney+" },
  { id: "software", label: "Software & Apps", emoji: "💻", description: "Adobe, Microsoft, ChatGPT" },
  { id: "mobile", label: "Mobile Plan", emoji: "📱", description: "Monthly phone contract" },
  { id: "internet", label: "Internet", emoji: "🌐", description: "Home broadband" },
  { id: "insurance", label: "Insurance", emoji: "🛡️", description: "Health, liability, car" },
  { id: "fitness", label: "Fitness & Memberships", emoji: "💪", description: "Gym, clubs, sports" },
  { id: "transport", label: "Transport", emoji: "🚗", description: "Car, transit passes, parking" },
  { id: "housing", label: "Housing", emoji: "🏠", description: "Rent, utilities, storage" },
  { id: "other", label: "Other", emoji: "📦", description: "Everything else" },
];

export const SUGGESTED_ITEMS: Omit<CostItem, "status">[] = [
  // Streaming
  { id: "netflix", name: "Netflix", category: "streaming", amount: 19, icon: "🎬" },
  { id: "spotify", name: "Spotify", category: "streaming", amount: 12, icon: "🎵" },
  { id: "disney", name: "Disney+", category: "streaming", amount: 9, icon: "🏰" },
  { id: "youtube", name: "YouTube Premium", category: "streaming", amount: 14, icon: "▶️" },
  { id: "apple-tv", name: "Apple TV+", category: "streaming", amount: 10, icon: "🍎" },
  // Software
  { id: "adobe", name: "Adobe Creative Cloud", category: "software", amount: 60, icon: "🎨" },
  { id: "microsoft365", name: "Microsoft 365", category: "software", amount: 12, icon: "📊" },
  { id: "icloud", name: "iCloud+", category: "software", amount: 3, icon: "☁️" },
  { id: "chatgpt", name: "ChatGPT Plus", category: "software", amount: 20, icon: "🤖" },
  { id: "dropbox", name: "Dropbox", category: "software", amount: 12, icon: "📁" },
  { id: "notion", name: "Notion", category: "software", amount: 10, icon: "📝" },
  { id: "lastpass", name: "Password Manager", category: "software", amount: 4, icon: "🔐" },
  // Mobile
  { id: "mobile-plan", name: "Mobile Plan", category: "mobile", amount: 35, icon: "📱" },
  // Internet
  { id: "home-internet", name: "Home Internet", category: "internet", amount: 45, icon: "🌐" },
  // Insurance
  { id: "health-insurance", name: "Health Insurance", category: "insurance", amount: 350, icon: "🏥" },
  { id: "liability-insurance", name: "Liability Insurance", category: "insurance", amount: 15, icon: "🛡️" },
  { id: "car-insurance", name: "Car Insurance", category: "insurance", amount: 80, icon: "🚗" },
  { id: "household-insurance", name: "Household Insurance", category: "insurance", amount: 20, icon: "🏠" },
  // Fitness
  { id: "gym", name: "Gym Membership", category: "fitness", amount: 60, icon: "💪" },
  { id: "fitness-app", name: "Fitness App", category: "fitness", amount: 10, icon: "🏃" },
  // Transport
  { id: "transit-pass", name: "Transit Pass", category: "transport", amount: 80, icon: "🚇" },
  { id: "parking", name: "Parking", category: "transport", amount: 120, icon: "🅿️" },
  // Housing
  { id: "rent", name: "Rent", category: "housing", amount: 1500, icon: "🏠" },
  { id: "storage", name: "Storage Unit", category: "housing", amount: 50, icon: "📦" },
  { id: "utilities", name: "Utilities", category: "housing", amount: 120, icon: "💡" },
];

export function getSuggestedItemsForCategories(
  categories: Category[]
): CostItem[] {
  return SUGGESTED_ITEMS.filter((item) => categories.includes(item.category)).map(
    (item) => ({ ...item, status: "keep" as const })
  );
}

export function formatCHF(amount: number): string {
  return new Intl.NumberFormat("de-CH", {
    style: "currency",
    currency: "CHF",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}
