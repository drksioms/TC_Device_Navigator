import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  displayCriterion,
  getDevicesForScenario,
  getScenario,
  scenarios,
  type Reimbursement,
} from "@/lib/data";

type PageProps = {
  params: Promise<{ id: string }>;
};

function reimbursementUnit(item: Reimbursement) {
  if (item.unit === "per_day") {
    return item.maxDays ? `1日につき・最大${item.maxDays}日` : "1日につき";
  }
  return "一連につき";
}

export function generateStaticParams() {
  return scenarios.map(({ id }) => ({ id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const scenario = getScenario(id);
  return { title: scenario?.label ?? "結果" };
}

export default async function ScenarioResultPage({ params }: PageProps) {
  const { id } = await params;
  const scenario = getScenario(id);
  if (!scenario) notFound();

  const isSevereTbi = scenario.id === "severe_tbi_ttm";
  const scenarioDevices = getDevicesForScenario(scenario).filter(
    (device) => !(isSevereTbi && device.id === "cool_line"),
  );
  const criteria = scenario.criteria.filter(
    (criterion) => criterion !== "ICP monitoring必須",
  );
  const warnings =
    scenario.id === "post_rosc" || isSevereTbi
      ? scenario.warnings.filter((warning) => !warning.includes("COOL LINE"))
      : scenario.warnings;

  return (
    <div className="mx-auto max-w-3xl px-4 py-6 sm:py-10">
      <Link
        href="/scenarios"
        className="inline-flex min-h-11 items-center text-sm font-bold text-blue-800"
      >
        <span aria-hidden="true" className="mr-2">←</span>
        疾患選択へ戻る
      </Link>

      <div className="mt-3">
        <p className="text-sm font-bold text-blue-800">確認結果</p>
        <h1 className="mt-2 text-3xl font-black leading-tight tracking-tight sm:text-4xl">
          {scenario.label}
        </h1>
      </div>

      {isSevereTbi && (
        <div
          role="alert"
          className="mt-6 rounded-2xl border-2 border-red-700 bg-red-50 px-5 py-5 text-center text-red-800 shadow-sm"
        >
          <p className="text-sm font-extrabold">L008-2 必須条件</p>
          <p className="mt-1 text-2xl font-black tracking-tight sm:text-3xl">
            ICP monitoring 必須
          </p>
          <p className="mt-2 font-bold">ICY・Medi-Therm・Arctic Sunは対象／COOL LINEは対象外</p>
        </div>
      )}

      <div className="mt-6 space-y-5">
        <section className="rounded-2xl border border-blue-200 bg-blue-50 p-5 sm:p-6">
          <p className="text-xs font-black tracking-[0.14em] text-blue-700">PROCEDURE</p>
          <h2 className="mt-1 text-xl font-black text-blue-950">診療報酬</h2>
          <div className="mt-4 space-y-3">
            {scenario.reimbursement.map((item) => (
              <div key={item.code} className="rounded-xl bg-white p-4 shadow-sm">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="rounded-md bg-blue-700 px-2.5 py-1 text-sm font-black text-white">
                    {item.code}
                  </span>
                  <span className="text-2xl font-black tabular-nums text-blue-950">
                    {item.points.toLocaleString("ja-JP")}
                    <span className="ml-1 text-base">点</span>
                  </span>
                </div>
                <p className="mt-2 text-sm font-bold text-blue-800">
                  {reimbursementUnit(item)}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
          <h2 className="text-xl font-black">算定条件</h2>
          <ul className="mt-4 space-y-3">
            {criteria.map((criterion) => (
              <li key={criterion} className="flex gap-3 leading-6">
                <span aria-hidden="true" className="mt-1 flex size-5 shrink-0 items-center justify-center rounded-full bg-red-100 text-xs font-black text-red-700">
                  !
                </span>
                <span className="font-bold">{displayCriterion(criterion)}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5 sm:p-6">
          <p className="text-xs font-black tracking-[0.14em] text-emerald-700">DEVICE</p>
          <h2 className="mt-1 text-xl font-black text-emerald-950">候補デバイス</h2>
          <p className="mt-2 text-sm leading-6 text-emerald-800">
            院内で使用可能な機器を表示しています。掲載順は医学的な優先順位を示しません。
          </p>
          <div className="mt-4 space-y-3">
            {scenarioDevices.map((device) => (
              <article key={device.id} className="rounded-xl bg-white p-4 shadow-sm">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h3 className="text-lg font-black text-emerald-950">{device.name}</h3>
                    <p className="mt-0.5 text-sm text-slate-600">
                      {device.id === "medi_therm" ? "Medi-Therm II" : device.system}
                    </p>
                  </div>
                  <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800">
                    {device.category}
                  </span>
                </div>
                {device.useDurationDays && (
                  <p className="mt-3 text-sm font-bold text-slate-700">
                    使用期間：{device.useDurationDays}日
                  </p>
                )}
                {device.reuse && (
                  <p className="mt-3 text-sm font-bold text-slate-700">再使用型</p>
                )}
              </article>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-orange-200 bg-orange-50 p-5 sm:p-6">
          <p className="text-xs font-black tracking-[0.14em] text-orange-700">MATERIAL</p>
          <h2 className="mt-1 text-xl font-black text-orange-950">材料償還</h2>
          <div className="mt-4 space-y-3">
            {scenarioDevices.map((device) => (
              <article key={device.id} className="rounded-xl bg-white p-4 shadow-sm">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="font-black text-slate-900">{device.name}</h3>
                  <p className="text-right font-black text-orange-900">
                    {device.materialReimbursementYen === null
                      ? "個別材料償還なし"
                      : `${device.materialReimbursementYen.toLocaleString("ja-JP")}円`}
                  </p>
                </div>
                {device.notes.length > 0 && (
                  <ul className="mt-3 space-y-1.5 text-sm leading-6 text-slate-700">
                    {device.notes.map((note) => (
                      <li key={note}>・{note}</li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>
        </section>

        {warnings.length > 0 && (
          <section className="rounded-2xl border-2 border-red-200 bg-red-50 p-5 sm:p-6">
            <h2 className="text-xl font-black text-red-950">注意事項</h2>
            <ul className="mt-4 space-y-3 text-red-900">
              {warnings.map((warning) => (
                <li key={warning} className="flex gap-3 font-bold leading-6">
                  <span aria-hidden="true">⚠</span>
                  <span>{warning}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className="rounded-2xl border border-slate-300 bg-slate-100 p-5 text-sm leading-6 text-slate-700">
          <h2 className="font-black text-slate-900">免責表示</h2>
          <p className="mt-2">
            本画面は院内での確認を補助するもので、診療・請求判断を代替しません。実際の算定は患者状態、治療内容、最新の通知・疑義解釈および院内ルールに基づいて確認してください。
          </p>
        </section>
      </div>
    </div>
  );
}
