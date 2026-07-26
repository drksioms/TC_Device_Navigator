import type { Metadata, Viewport } from "next";
import Link from "next/link";
import SectionTabs from "./section-tabs";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "TC Device Navigator",
    template: "%s | TC Device Navigator",
  },
  description: "疾患・病態から体温管理療法の算定条件と院内候補デバイスを確認するナビゲーター",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f5f8fc",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ja">
      <body>
        <div className="app-shell min-h-screen text-slate-950">
          <header className="sticky top-0 z-40 border-b border-white/70 bg-white/90 shadow-[0_1px_18px_rgba(18,50,74,0.07)] backdrop-blur-xl">
            <div className="h-1 bg-gradient-to-r from-[#1769AA] via-[#2E7D5A] to-[#D86D18]" />
            <div className="mx-auto flex min-h-16 max-w-5xl items-center justify-between gap-3 px-4">
              <Link
                href="/"
                className="group flex items-center rounded-xl py-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1769AA]"
              >
                <span className="mr-3 flex size-10 items-center justify-center rounded-xl bg-[#12324A] text-sm font-black tracking-tight text-white shadow-[0_6px_16px_rgba(18,50,74,0.22)] transition group-hover:-translate-y-0.5">
                  TC
                </span>
                <span>
                  <span className="block text-base font-black tracking-tight text-[#12324A] sm:text-lg">
                    Device Navigator
                  </span>
                  <span className="hidden text-[10px] font-bold tracking-[0.14em] text-slate-500 sm:block">
                    TEMPERATURE MANAGEMENT
                  </span>
                </span>
              </Link>
              <span className="rounded-full border border-[#B9D9ED] bg-[#EAF4FB] px-3 py-1.5 text-[10px] font-black text-[#1769AA] shadow-sm sm:text-xs">
                令和8年度
                <span className="hidden sm:inline">診療報酬準拠</span>
              </span>
            </div>
          </header>
          <SectionTabs />
          <main>{children}</main>
          <footer className="mx-auto max-w-5xl px-4 pb-10 pt-8 text-center text-xs text-slate-500">
            <div className="rounded-2xl border border-white/80 bg-white/65 px-5 py-5 shadow-sm backdrop-blur">
              <p>令和8年度診療報酬改定資料・通知に基づく院内確認用プロトタイプ</p>
              <p className="mt-1">最終的な算定可否は最新通知・院内運用をご確認ください</p>
              <p className="mt-3 font-semibold text-slate-400">Created by Kosei Omasa</p>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
