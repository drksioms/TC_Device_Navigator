"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const tabs = [
  { href: "/navigator", label: "ナビゲーター" },
  { href: "/quick-reference", label: "早見表" },
];

export default function SectionTabs() {
  const pathname = usePathname();

  if (pathname === "/") return null;

  return (
    <nav className="sticky top-[68px] z-30 border-b border-slate-200/80 bg-[#F7F9FB]/90 backdrop-blur-xl" aria-label="主要機能">
      <div className="mx-auto grid max-w-5xl grid-cols-2 gap-2 px-4 py-2.5">
        {tabs.map((tab) => {
          const active = pathname.startsWith(tab.href);
          return (
            <Link
              key={tab.href}
              href={tab.href}
              aria-current={active ? "page" : undefined}
              className={`flex min-h-11 items-center justify-center rounded-xl border px-4 text-sm font-black transition ${
                active
                  ? "border-[#12324A] bg-[#12324A] text-white shadow-[0_5px_14px_rgba(18,50,74,0.18)]"
                  : "border-white bg-white/75 text-slate-600 shadow-sm hover:border-slate-200 hover:bg-white"
              }`}
            >
              {tab.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
