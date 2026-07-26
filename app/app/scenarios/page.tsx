import type { Metadata } from "next";
import Link from "next/link";
import { scenarios } from "@/lib/data";

export const metadata: Metadata = {
  title: "疾患・病態を選択",
};

export default function ScenarioSelectionPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:py-12">
      <Link href="/" className="inline-flex min-h-11 items-center text-sm font-bold text-blue-800">
        <span aria-hidden="true" className="mr-2">←</span>
        トップへ
      </Link>
      <div className="mt-4">
        <p className="text-sm font-bold text-blue-800">STEP 1</p>
        <h1 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">
          疾患・病態を選択
        </h1>
        <p className="mt-3 leading-7 text-slate-600">
          確認したい患者の疾患・病態を1つ選んでください。
        </p>
      </div>

      <div className="mt-7 grid gap-3">
        {scenarios.map((scenario, index) => (
          <Link
            key={scenario.id}
            href={`/scenarios/${scenario.id}`}
            className="group flex min-h-20 items-center justify-between rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-sm transition hover:border-blue-400 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 active:bg-blue-50"
          >
            <span className="flex items-center">
              <span className="mr-4 flex size-9 shrink-0 items-center justify-center rounded-full bg-slate-100 text-sm font-extrabold text-slate-600 group-hover:bg-blue-100 group-hover:text-blue-900">
                {index + 1}
              </span>
              <span className="text-base font-extrabold leading-6 sm:text-lg">
                {scenario.label}
              </span>
            </span>
            <span aria-hidden="true" className="ml-3 text-2xl text-slate-400">›</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
