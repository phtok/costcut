import Link from "next/link";
import { TrendingDown, ArrowLeft, Shield, Database, Eye, Trash2 } from "lucide-react";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Nav */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-40">
        <div className="max-w-2xl mx-auto px-4 h-14 flex items-center gap-3">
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

      <div className="max-w-2xl mx-auto px-4 py-10 pb-24">
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-emerald-50 mb-4">
            <Shield className="w-6 h-6 text-emerald-600" />
          </div>
          <h1 className="text-3xl font-extrabold text-gray-900 mb-2">Privacy & Data</h1>
          <p className="text-gray-500">We designed CostLeak with your privacy as a priority.</p>
        </div>

        {[
          {
            icon: Shield,
            title: "No bank integration",
            content:
              "CostLeak does not connect to your bank account and never will in this version. You manually enter your recurring costs — you control what we see.",
          },
          {
            icon: Eye,
            title: "No tracking or selling",
            content:
              "We do not sell your data to third parties. We do not build advertising profiles. The scan data you enter is used only to show you your results.",
          },
          {
            icon: Database,
            title: "Minimal data storage",
            content:
              "In the free version, your scan data is stored locally in your browser session only. It is cleared when you close the browser. If you create an account, your data is stored securely on our servers to enable saving and sharing.",
          },
          {
            icon: Trash2,
            title: "You can delete your data",
            content:
              "If you have an account, you can request deletion of all your data at any time by contacting us. We will process deletion requests within 30 days.",
          },
        ].map((section) => (
          <div key={section.title} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm mb-4">
            <div className="flex items-start gap-4">
              <div className="w-9 h-9 rounded-xl bg-emerald-50 flex items-center justify-center flex-shrink-0 mt-0.5">
                <section.icon className="w-4.5 h-4.5 text-emerald-600 w-5 h-5" />
              </div>
              <div>
                <h2 className="font-bold text-gray-900 mb-2">{section.title}</h2>
                <p className="text-gray-600 text-sm leading-relaxed">{section.content}</p>
              </div>
            </div>
          </div>
        ))}

        {/* Technical details */}
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm mb-6">
          <h2 className="font-bold text-gray-900 mb-4">Technical details</h2>
          <div className="space-y-3 text-sm text-gray-600">
            <div className="flex gap-3">
              <span className="text-gray-300 mt-0.5">•</span>
              <span>Scan data is stored in browser <code className="bg-gray-100 px-1.5 py-0.5 rounded text-xs">sessionStorage</code> — cleared automatically when you close the tab</span>
            </div>
            <div className="flex gap-3">
              <span className="text-gray-300 mt-0.5">•</span>
              <span>If you create an account, data is stored in Supabase (PostgreSQL) with row-level security — only you can access your data</span>
            </div>
            <div className="flex gap-3">
              <span className="text-gray-300 mt-0.5">•</span>
              <span>Share links are anonymous — they do not reveal your email or any personal information</span>
            </div>
            <div className="flex gap-3">
              <span className="text-gray-300 mt-0.5">•</span>
              <span>We use Vercel for hosting (EU region where possible) and follow GDPR-aligned practices</span>
            </div>
            <div className="flex gap-3">
              <span className="text-gray-300 mt-0.5">•</span>
              <span>The AI assistant (if used) sends only your question text to OpenAI — no cost data is included unless you explicitly paste it</span>
            </div>
          </div>
        </div>

        <div className="text-center text-xs text-gray-400">
          Questions? Contact us at{" "}
          <a href="mailto:privacy@costleak.app" className="text-gray-600 hover:text-gray-900 underline">
            privacy@costleak.app
          </a>
          . Last updated: March 2026.
        </div>
      </div>
    </div>
  );
}
