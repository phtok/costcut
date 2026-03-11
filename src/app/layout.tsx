import type { Metadata } from "next";
import "./globals.css";
import { AiChat } from "@/components/AiChat";

export const metadata: Metadata = {
  title: "CostLeak — Find your money leaks",
  description:
    "Discover your recurring monthly costs and possible savings in under 3 minutes. No bank login required.",
  openGraph: {
    title: "CostLeak — Find your money leaks",
    description: "Scan your subscriptions and recurring costs. See what you could save.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
        <AiChat />
      </body>
    </html>
  );
}
