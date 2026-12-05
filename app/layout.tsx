import type { Metadata } from "next";
import Link from "next/link";
import { AudioLines } from "lucide-react";
import "./globals.css";

export const metadata: Metadata = {
  title: "SOP Voice Guide",
  description: "作業手順を、聞いてわかる多言語ガイドに。",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ja">
      <body className="min-h-dvh antialiased">
        <header className="border-b border-line bg-white">
          <div className="mx-auto flex h-17 max-w-5xl items-center justify-between px-4 sm:px-8">
            <Link href="/" className="inline-flex items-center gap-2.5 text-sm font-bold sm:text-base">
              <span className="rounded-xl bg-pine p-2 text-white"><AudioLines size={19} aria-hidden /></span>
              SOP Voice Guide
            </Link>
            <Link href="/guide/demo" className="rounded-lg px-2 py-2 text-sm font-semibold text-pine hover:bg-mint">
              デモを見る
            </Link>
          </div>
        </header>
        {children}
      </body>
    </html>
  );
}
