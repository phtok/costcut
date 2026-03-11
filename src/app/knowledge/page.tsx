import Link from "next/link";
import { TrendingDown, ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const ARTICLES = [
  {
    slug: "budget-basics",
    emoji: "💰",
    title: "Budget basics: the 50/30/20 rule",
    category: "Budgeting",
    readTime: "3 min",
    content: `
The 50/30/20 rule is the simplest framework for personal budgeting.

**The rule:**
- **50%** of after-tax income → needs (rent, food, transport, insurance)
- **30%** of after-tax income → wants (entertainment, dining, subscriptions)
- **20%** of after-tax income → savings and debt repayment

**Why it works:** It's simple enough to actually use. You don't need to track every coffee purchase — just stay within the three buckets.

**Example (CHF 5,000 net/month):**
- Needs: CHF 2,500
- Wants: CHF 1,500 — this is where most subscriptions live
- Savings: CHF 1,000

**CostLeak tip:** Scan your recurring costs to see how much of your "wants" budget is locked into subscriptions you barely use.
    `,
  },
  {
    slug: "emergency-fund",
    emoji: "🛡️",
    title: "Emergency fund: how much do you really need?",
    category: "Savings",
    readTime: "3 min",
    content: `
An emergency fund is money set aside for unexpected expenses — job loss, medical bills, car repairs.

**The target:** 3 to 6 months of essential living expenses.

**How to calculate yours:**
1. Add up your monthly essentials: rent, food, utilities, transport, insurance
2. Multiply by 3 (minimum) or 6 (if your income is variable)

**Where to keep it:** A simple savings account with instant access. Not invested — the point is stability, not returns.

**How to build it:** Automate a fixed transfer on payday. Even CHF 200/month gets you to CHF 2,400 in a year.

**CostLeak tip:** Cancel unused subscriptions first. The money you free up is perfect for the emergency fund.
    `,
  },
  {
    slug: "etf-basics",
    emoji: "📈",
    title: "ETF investing for beginners",
    category: "Investing",
    readTime: "4 min",
    content: `
An ETF (Exchange-Traded Fund) is a basket of stocks or bonds that tracks an index. It trades on a stock exchange just like a regular share.

**Why ETFs?**
- Low fees (typically 0.05–0.20% per year)
- Instant diversification — one ETF can hold thousands of companies
- Simple — you don't need to pick individual stocks

**The simplest portfolio:** A single world ETF like MSCI World or FTSE All-World. It holds 1,500–3,500 companies globally.

**Key facts:**
- Historical average return of global equities: ~7–9% per year (before inflation)
- Best strategy: invest a fixed amount monthly — called dollar-cost averaging
- Time horizon: at least 5–10 years

**Where to start in Switzerland:**
- Brokers: Interactive Brokers, Saxo Bank, Swissquote
- ETFs to consider: VWRL (FTSE All-World), IWDA (MSCI World)

**CostLeak tip:** If you free up CHF 100/month from subscriptions and invest it for 20 years at 7%, you end up with ~CHF 52,000.
    `,
  },
  {
    slug: "recurring-costs",
    emoji: "🔁",
    title: "Why recurring costs are dangerous",
    category: "Awareness",
    readTime: "2 min",
    content: `
Recurring costs are tricky because each one seems small — but they compound.

**The hidden math:**
- Netflix CHF 19 → CHF 228/year
- Spotify CHF 12 → CHF 144/year
- Adobe CC CHF 60 → CHF 720/year
- Gym (unused) CHF 60 → CHF 720/year
- Three insurance overlaps CHF 40 → CHF 480/year

**Total in this example: CHF 2,292/year** — gone without a single large purchase.

**Why we don't notice:**
1. Individual amounts are small
2. They auto-renew without action
3. We forget we signed up
4. Credit card statements are hard to parse

**The subscription trap:** Free trials convert silently. Services you used once. Apps you forgot about.

**The fix:**
1. Scan all recurring costs (what CostLeak does)
2. Review annually — cancel what you don't use
3. Never sign up for trials with your main card
    `,
  },
  {
    slug: "insurance-basics",
    emoji: "🛡️",
    title: "Insurance: what you actually need",
    category: "Insurance",
    readTime: "4 min",
    content: `
Insurance is one of the largest recurring cost categories. Many people are over-insured or pay too much.

**Must-haves in Switzerland:**
- **Health insurance (KVG)** — mandatory. Compare via Priminfo.ch annually.
- **Liability insurance (Haftpflicht)** — CHF 10–20/month. Essential.
- **Household contents insurance** — if you rent, this protects your belongings.

**Usually worth it:**
- Supplementary health insurance (Zusatzversicherung) — evaluate based on your needs
- Travel insurance — if you travel frequently

**Often unnecessary:**
- Extended warranties on electronics
- Payment protection insurance (sold by banks)
- Separate mobile phone insurance (if covered by household)
- Legal insurance — evaluate carefully, often overlaps

**Key tip:** Compare health insurance every year in November before the December 31 deadline. Switching can save CHF 500–2,000/year for the same coverage.

**CostLeak tip:** Review all insurance entries in your scan — check for duplicates and see if you can bundle policies for a better rate.
    `,
  },
];

function ArticleCard({ article }: { article: typeof ARTICLES[0] }) {
  return (
    <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-start gap-4">
        <div className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center text-xl flex-shrink-0">
          {article.emoji}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1.5">
            <span className="text-xs font-semibold text-gray-400 uppercase tracking-wide">{article.category}</span>
            <span className="text-gray-200">·</span>
            <span className="text-xs text-gray-400">{article.readTime} read</span>
          </div>
          <h2 className="font-bold text-gray-900 mb-1">{article.title}</h2>
          <p className="text-gray-500 text-sm leading-relaxed line-clamp-2">
            {article.content.trim().split("\n")[0].replace(/\*\*/g, "")}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function KnowledgePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Nav */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-40">
        <div className="max-w-3xl mx-auto px-4 h-14 flex items-center gap-3">
          <Link href="/" className="flex items-center gap-1.5 text-sm text-gray-400 hover:text-gray-700 transition-colors">
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-emerald-500 flex items-center justify-center">
              <TrendingDown className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="font-extrabold text-sm text-gray-900">CostLeak</span>
          </div>
        </div>
      </header>

      <div className="max-w-3xl mx-auto px-4 py-10 pb-24">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-extrabold text-gray-900 mb-2">Finance Tips</h1>
          <p className="text-gray-500">Short, practical guides to help you manage your money better.</p>
        </div>

        <div className="space-y-4 mb-12">
          {ARTICLES.map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))}
        </div>

        {/* Inline article content */}
        {ARTICLES.map((article) => (
          <div key={article.slug} id={article.slug} className="mb-12 bg-white rounded-2xl border border-gray-100 shadow-sm p-8">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-semibold text-gray-400 uppercase tracking-wide">{article.category}</span>
              <span className="text-gray-200">·</span>
              <span className="text-xs text-gray-400">{article.readTime} read</span>
            </div>
            <h2 className="text-xl font-extrabold text-gray-900 mb-6">{article.emoji} {article.title}</h2>
            <div className="prose prose-sm max-w-none text-gray-600 leading-relaxed space-y-3">
              {article.content.trim().split("\n").map((line, i) => {
                if (line.startsWith("**") && line.endsWith("**")) {
                  return <p key={i} className="font-bold text-gray-800">{line.replace(/\*\*/g, "")}</p>;
                }
                if (line.startsWith("- **")) {
                  const match = line.match(/- \*\*(.*?)\*\*(.*)/);
                  if (match) {
                    return (
                      <div key={i} className="flex gap-2">
                        <span className="text-gray-300 mt-1">•</span>
                        <p><strong className="text-gray-800">{match[1]}</strong>{match[2]}</p>
                      </div>
                    );
                  }
                }
                if (line.startsWith("- ")) {
                  return (
                    <div key={i} className="flex gap-2">
                      <span className="text-gray-300 mt-1">•</span>
                      <p>{line.slice(2).replace(/\*\*(.*?)\*\*/g, "$1")}</p>
                    </div>
                  );
                }
                if (line.match(/^\d\./)) {
                  return (
                    <div key={i} className="flex gap-2">
                      <span className="text-emerald-500 font-bold flex-shrink-0">{line[0]}.</span>
                      <p>{line.slice(2).replace(/\*\*(.*?)\*\*/g, (_, t) => t)}</p>
                    </div>
                  );
                }
                if (line.trim() === "") return null;
                return <p key={i}>{line.replace(/\*\*(.*?)\*\*/g, (_, t) => t)}</p>;
              })}
            </div>
          </div>
        ))}

        {/* CTA */}
        <div className="bg-gradient-to-r from-gray-900 to-emerald-950 rounded-2xl p-8 text-center text-white">
          <h2 className="text-xl font-extrabold mb-2">Ready to find your leaks?</h2>
          <p className="text-gray-400 text-sm mb-5">Scan your recurring costs and find possible savings in 3 minutes.</p>
          <Link href="/check">
            <Button className="bg-emerald-500 hover:bg-emerald-400 text-white font-bold rounded-xl">
              Start Cost Check <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
