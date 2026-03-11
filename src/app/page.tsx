"use client";

import Link from "next/link";
import { useScanStore } from "@/lib/store";
import { useRouter } from "next/navigation";
import { formatCHF } from "@/lib/data";
import { Button } from "@/components/ui/button";
import {
  ArrowRight, TrendingDown, Shield, Clock, CheckCircle2,
  AlertCircle, XCircle, Layers, Scissors, ChevronRight
} from "lucide-react";

// Static example result for the preview card
const DEMO = {
  totalMonthly: 387,
  items: [
    { name: "Netflix", amount: 19, status: "keep", icon: "🎬" },
    { name: "Adobe Creative Cloud", amount: 60, status: "cancel", icon: "🎨" },
    { name: "Gym Membership", amount: 60, status: "review", icon: "💪" },
    { name: "Spotify", amount: 12, status: "keep", icon: "🎵" },
    { name: "iCloud+", amount: 3, status: "keep", icon: "☁️" },
    { name: "ChatGPT Plus", amount: 20, status: "review", icon: "🤖" },
  ],
  savingsMonthly: 90,
};

const STATUS_STYLE = {
  keep: "bg-emerald-100 text-emerald-700",
  review: "bg-amber-100 text-amber-700",
  cancel: "bg-red-100 text-red-700",
};

function ExampleResultCard() {
  return (
    <div className="bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden max-w-sm w-full">
      {/* Header */}
      <div className="bg-gradient-to-r from-gray-900 to-emerald-950 px-5 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-md bg-emerald-500 flex items-center justify-center">
            <TrendingDown className="w-3.5 h-3.5 text-white" />
          </div>
          <span className="text-white font-bold text-sm">CostLeak</span>
        </div>
        <span className="text-emerald-400 text-xs font-medium">Example result</span>
      </div>
      {/* Stats */}
      <div className="grid grid-cols-2 gap-px bg-gray-100">
        <div className="bg-white px-4 py-3 text-center">
          <div className="text-xs text-gray-400 font-medium mb-0.5">Monthly costs</div>
          <div className="text-xl font-extrabold text-gray-900">{formatCHF(DEMO.totalMonthly)}</div>
        </div>
        <div className="bg-emerald-50 px-4 py-3 text-center">
          <div className="text-xs text-emerald-600 font-medium mb-0.5">Could save</div>
          <div className="text-xl font-extrabold text-emerald-600">{formatCHF(DEMO.savingsMonthly)}/mo</div>
        </div>
      </div>
      {/* Items */}
      <div className="px-4 py-3 space-y-2">
        {DEMO.items.map((item) => (
          <div key={item.name} className="flex items-center gap-2.5">
            <span className="text-base w-5 text-center">{item.icon}</span>
            <span className="flex-1 text-xs font-medium text-gray-700">{item.name}</span>
            <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${STATUS_STYLE[item.status as keyof typeof STATUS_STYLE]}`}>
              {item.status}
            </span>
            <span className="text-xs text-gray-500 font-medium">{formatCHF(item.amount)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function LandingPage() {
  const router = useRouter();
  const reset = useScanStore((s) => s.reset);

  const startScan = () => {
    reset();
    router.push("/check");
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Nav */}
      <nav className="border-b border-gray-100 bg-white/80 backdrop-blur sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-emerald-500 flex items-center justify-center">
              <TrendingDown className="w-4 h-4 text-white" />
            </div>
            <span className="font-extrabold text-gray-900 tracking-tight">CostLeak</span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/knowledge" className="text-sm text-gray-500 hover:text-gray-800 transition-colors hidden sm:block">
              Finance tips
            </Link>
            <Link href="/privacy" className="text-sm text-gray-500 hover:text-gray-800 transition-colors hidden sm:block">
              Privacy
            </Link>
            <Button
              size="sm"
              onClick={startScan}
              className="bg-emerald-500 hover:bg-emerald-400 text-white rounded-xl font-semibold"
            >
              Start free check
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-5xl mx-auto px-4 pt-16 pb-20 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <div className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-6">
            <Clock className="w-3.5 h-3.5" />
            Takes about 3 minutes
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight mb-5">
            Find out where your money<br />
            <span className="text-emerald-500">leaks every month</span>
          </h1>
          <p className="text-lg text-gray-500 mb-8 leading-relaxed">
            Discover recurring costs, possible savings and your yearly spending — without complicated financial software or bank login.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <Button
              size="lg"
              onClick={startScan}
              className="bg-emerald-500 hover:bg-emerald-400 text-white text-base font-bold px-8 py-6 rounded-2xl shadow-lg shadow-emerald-100 transition-all hover:scale-105"
            >
              Start Cost Check
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Link href="/knowledge">
              <Button variant="outline" size="lg" className="px-8 py-6 rounded-2xl text-base font-semibold">
                How it works
              </Button>
            </Link>
          </div>
          <div className="flex items-center gap-4 mt-6">
            <div className="flex items-center gap-1.5 text-xs text-gray-400">
              <Shield className="w-3.5 h-3.5 text-emerald-500" /> No bank login needed
            </div>
            <div className="flex items-center gap-1.5 text-xs text-gray-400">
              <Shield className="w-3.5 h-3.5 text-emerald-500" /> Fully private
            </div>
            <div className="flex items-center gap-1.5 text-xs text-gray-400">
              <Shield className="w-3.5 h-3.5 text-emerald-500" /> Free to use
            </div>
          </div>
        </div>
        <div className="flex justify-center">
          <ExampleResultCard />
        </div>
      </section>

      {/* How it works */}
      <section className="bg-gray-50 border-y border-gray-100 py-16">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-2xl font-extrabold text-gray-900 text-center mb-2">How it works</h2>
          <p className="text-gray-500 text-center mb-10">Three steps to financial clarity</p>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: Layers,
                step: "1",
                title: "Select your categories",
                desc: "Choose which areas you spend on — streaming, software, insurance, fitness and more.",
              },
              {
                icon: CheckCircle2,
                step: "2",
                title: "Confirm your costs",
                desc: "We suggest typical services and prices. Tap to confirm or edit — no memory required.",
              },
              {
                icon: Scissors,
                step: "3",
                title: "See your savings",
                desc: "Mark each cost as keep, review or cancel. Instantly see your monthly and yearly savings.",
              },
            ].map((s) => (
              <div key={s.step} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-9 h-9 rounded-xl bg-emerald-50 flex items-center justify-center">
                    <s.icon className="w-5 h-5 text-emerald-600" />
                  </div>
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-wide">Step {s.step}</span>
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{s.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 max-w-5xl mx-auto px-4">
        <div className="grid grid-cols-3 gap-6 text-center">
          <div>
            <div className="text-4xl font-extrabold text-gray-900">CHF 200+</div>
            <div className="text-gray-500 text-sm mt-1">avg. monthly savings found</div>
          </div>
          <div>
            <div className="text-4xl font-extrabold text-gray-900">3 min</div>
            <div className="text-gray-500 text-sm mt-1">to complete the scan</div>
          </div>
          <div>
            <div className="text-4xl font-extrabold text-gray-900">100%</div>
            <div className="text-gray-500 text-sm mt-1">private, no bank login</div>
          </div>
        </div>
      </section>

      {/* CTA banner */}
      <section className="bg-gradient-to-r from-gray-900 to-emerald-950 py-14 px-4">
        <div className="max-w-xl mx-auto text-center">
          <h2 className="text-3xl font-extrabold text-white mb-3">
            Ready to find your leaks?
          </h2>
          <p className="text-gray-400 mb-6">Start the free cost check. No account required.</p>
          <Button
            size="lg"
            onClick={startScan}
            className="bg-emerald-500 hover:bg-emerald-400 text-white text-base font-bold px-8 py-6 rounded-2xl"
          >
            Start Cost Check — It's Free
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-100 py-8 px-4">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-emerald-500 flex items-center justify-center">
              <TrendingDown className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="font-bold text-gray-700 text-sm">CostLeak</span>
          </div>
          <div className="flex gap-6 text-sm text-gray-400">
            <Link href="/knowledge" className="hover:text-gray-700 transition-colors">Finance tips</Link>
            <Link href="/privacy" className="hover:text-gray-700 transition-colors">Privacy</Link>
          </div>
          <p className="text-xs text-gray-400">© {new Date().getFullYear()} CostLeak. No bank access. No BS.</p>
        </div>
      </footer>
    </div>
  );
}
