import type { Metadata } from "next";
import Link from "next/link";
import { scenarios } from "@/lib/data";

export const metadata: Metadata = {
  title: "ステップ型ナビゲーター",
};

const flow = [
  "疾患",
  "条件",
  "診療報酬",
  "院内使用状況",
  "デバイス",
  "結果",
];

const scenarioThemes = [
  {
    card: "border-[#1769AA] bg-[#EAF4FB] text-[#12324A]",
    marker: "bg-[#1769AA] text-white",
  },
  {
    card: "border-[#C62828] bg-[#FDECEC] text-[#18242D]",
    marker: "bg-[#C62828] text-white",
  },
  {
    card: "border-[#2E7D5A] bg-[#EAF6EF] text-[#18242D]",
    marker: "bg-[#2E7D5A] text-white",
  },
  {
    card: "border-[#D86D18] bg-[#FFF1E5] text-[#18242D]",
    marker: "bg-[#D86D18] text-white",
  },
  {
    card: "border-[#54636E] bg-[#EEF2F4] text-[#18242D]",
    marker: "bg-[#12324A] text-white",
  },
];

export default function NavigatorSelectionPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:py-12">
      <Link href="/" className="inline-flex min-h-11 items-center text-sm font-bold text-blue-800">
        <span aria-hidden="true" className="mr-2">←</span>
        トップへ
      </Link>

      <div className="mt-4">
        <p className="text-sm font-bold text-blue-800">STEP NAVIGATOR</p>
        <h1 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">
          順番に確認する
        </h1>
        <p className="mt-3 leading-7 text-slate-600">
          疾患・病態を選び、条件を確認しながら結論まで進みます。
        </p>
      </div>

      <ol className="mt-6 flex flex-wrap gap-2" aria-label="確認の流れ">
        {flow.map((label, index) => (
          <li
            key={label}
            className="flex items-center rounded-full bg-slate-200 px-3 py-1.5 text-xs font-bold text-slate-700"
          >
            <span className="mr-1.5 text-blue-700">{index + 1}</span>
            {label}
          </li>
        ))}
      </ol>

      <section className="mt-8">
        <p className="text-sm font-black text-blue-800">STEP 1 / 6</p>
        <h2 className="mt-1 text-2xl font-black">疾患・病態を選択</h2>
        <div className="mt-5 grid gap-3">
          {scenarios.map((scenario, index) => {
            const theme = scenarioThemes[index % scenarioThemes.length];
            return (
            <Link
              key={scenario.id}
              href={`/navigator/${scenario.id}`}
              className={`flex min-h-20 items-center justify-between rounded-2xl border-2 px-5 py-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1769AA] ${theme.card}`}
            >
              <span className="flex items-center">
                <span className={`mr-4 flex size-9 shrink-0 items-center justify-center rounded-full text-sm font-black ${theme.marker}`}>
                  {index + 1}
                </span>
                <span className="font-extrabold leading-6 sm:text-lg">{scenario.label}</span>
              </span>
              <span aria-hidden="true" className="ml-4 text-2xl">›</span>
            </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
