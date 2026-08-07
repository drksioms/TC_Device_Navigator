import type { Metadata } from "next";
import { devices } from "@/lib/data";

export const metadata: Metadata = {
  title: "体温管理デバイス早見表",
};

const referenceByDevice = {
  icy: {
    displaySystem: "Thermogard",
    color: "border-[#1769AA] bg-[#EDF8FC]",
    insertionSite: "大腿静脈",
    reimbursements: ["L008-2", "L008-3①"],
    indications: [
      "心停止・心拍再開後",
      "重症頭部外傷（体温維持）",
      "偶発性低体温症",
    ],
    caution: "L008-3での材料算定要件は最新通知・院内運用を確認",
  },
  cool_line: {
    displaySystem: "Thermogard",
    color: "border-[#2E7D5A] bg-[#F0F8F4]",
    insertionSite: "内頸・鎖骨下・大腿静脈",
    reimbursements: ["L008-3①"],
    indications: [
      "SAH／頭部外傷の発熱管理",
      "重症熱中症",
    ],
    caution: "重症頭部外傷のL008-2はCOOL LINEでは算定不可",
  },
  arctic_sun: {
    displaySystem: "Arctic Sun 5000",
    color: "border-[#54636E] bg-[#EEF2F4]",
    insertionSite: "体表面",
    reimbursements: ["L008-2", "L008-3②"],
    indications: [
      "心停止・心拍再開後",
      "重症頭部外傷（体温維持）",
      "重症熱中症",
      "偶発性低体温症",
    ],
    caution: "重症頭部外傷のL008-2はICP monitoringが必要。ジェルパッドは単回使用、個別材料償還なし",
  },
  medi_therm: {
    displaySystem: "Medi-Therm II",
    color: "border-[#54636E] bg-white",
    insertionSite: "体表面",
    reimbursements: ["L008-2", "L008-3②"],
    indications: [
      "心停止・心拍再開後",
      "重症頭部外傷（体温維持）",
      "重症熱中症",
      "偶発性低体温症",
    ],
    caution: "重症頭部外傷のL008-2はICP monitoringが必要。東部病院では再使用型、個別材料償還なし",
  },
} as const;

const reimbursementDetails = [
  {
    code: "L008-2",
    name: "体温維持療法",
    points: "12,200点／日",
    limit: "開始日から最大3日",
    deviceRule: "重症頭部外傷ではICP monitoring必須。COOL LINEは対象外",
    targets: [
      "心停止・心拍再開後：目標体温36℃以下を24時間以上維持",
      "重症頭部外傷：GCS 8以下かつ脳浮腫または頭蓋内血腫",
    ],
    mandatory: "重症頭部外傷ではICP monitoring必須",
    status: "required",
    billing:
      "血管内デバイス使用時、G005-2中心静脈注射用カテーテル挿入は所定点数に含まれ、別算定不可",
    color: "border-[#1769AA] bg-[#EAF4FB]",
  },
  {
    code: "L008-3①",
    name: "体温調節療法｜血管内",
    points: "5,000点／一連",
    limit: "一連につき1回",
    deviceRule: "中心静脈留置型経皮的体温調節装置",
    targets: [
      "SAH／頭部外傷：急性重症脳障害を伴う発熱",
      "重症熱中症：深部体温40℃以上かつGCS 8以下",
      "偶発性低体温症：深部体温32℃以下",
    ],
    mandatory: "重症熱中症・偶発性低体温症の施設基準を満たしています",
    status: "satisfied",
    billing:
      "特定保険医療材料および中心静脈注射用カテーテル挿入費用は別途算定可能",
    color: "border-[#2E7D5A] bg-[#EAF6EF]",
  },
  {
    code: "L008-3②",
    name: "体温調節療法｜ウォーターパッド",
    points: "11,000点／一連",
    limit: "一連につき1回",
    deviceRule: "ウォーターパッド特定加温装置",
    targets: [
      "重症熱中症：深部体温40℃以上かつGCS 8以下",
      "偶発性低体温症：深部体温32℃以下",
    ],
    mandatory: "対象病態に対する施設基準を満たしています",
    status: "satisfied",
    billing: "体表面機器は個別材料償還なし",
    color: "border-[#D86D18] bg-[#FFF1E5]",
  },
] as const;

export default function QuickReferencePage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:py-12">
      <header>
        <p className="text-sm font-black tracking-[0.12em] text-[#1769AA]">
          QUICK REFERENCE
        </p>
        <h1 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">
          体温管理デバイス早見表
        </h1>
        <p className="mt-3 max-w-3xl leading-7 text-slate-600">
          保険、対象病態、挿入部位、使用可能日数、材料償還を一画面で確認できます。
        </p>
      </header>

      <section className="mt-8">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-black tracking-[0.14em] text-[#1769AA]">
              PROCEDURE REIMBURSEMENT
            </p>
            <h2 className="mt-1 text-2xl font-black">診療報酬の詳細</h2>
          </div>
          <p className="text-xs font-bold text-slate-500">
            青系ブロック＝処置料
          </p>
        </div>

        <div className="mt-4 grid gap-4 lg:grid-cols-3">
          {reimbursementDetails.map((item) => (
            <article
              key={item.code}
              className={`rounded-2xl border-2 p-5 shadow-sm ${item.color}`}
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <span className="inline-flex rounded-lg bg-[#12324A] px-3 py-1 text-sm font-black text-white">
                    {item.code}
                  </span>
                  <h3 className="mt-3 text-lg font-black text-[#12324A]">
                    {item.name}
                  </h3>
                </div>
                <p className="text-right text-xl font-black text-[#1769AA]">
                  {item.points}
                </p>
              </div>

              <dl className="mt-4 space-y-4 text-sm">
                <div className="grid grid-cols-[5.5rem_1fr] gap-2">
                  <dt className="font-black text-slate-500">算定上限</dt>
                  <dd className="font-bold">{item.limit}</dd>
                </div>
                <div className="grid grid-cols-[5.5rem_1fr] gap-2">
                  <dt className="font-black text-slate-500">機器区分</dt>
                  <dd className="font-bold leading-6">{item.deviceRule}</dd>
                </div>
              </dl>

              <div className="mt-4 border-t border-slate-300 pt-4">
                <p className="text-xs font-black text-slate-500">対象・条件</p>
                <ul className="mt-2 space-y-2 text-sm font-bold leading-6">
                  {item.targets.map((target) => (
                    <li key={target}>・{target}</li>
                  ))}
                </ul>
              </div>

              <p
                className={`mt-4 rounded-xl border p-3 text-sm font-black leading-6 ${
                  item.status === "satisfied"
                    ? "border-emerald-300 bg-emerald-50 text-emerald-900"
                    : "border-red-200 bg-red-50 text-red-900"
                }`}
              >
                {item.status === "satisfied" && (
                  <span aria-hidden="true" className="mr-2">✓</span>
                )}
                {item.mandatory}
              </p>
              <p className="mt-3 text-xs font-bold leading-5 text-slate-700">
                {item.billing}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-10">
        <div>
          <p className="text-xs font-black tracking-[0.14em] text-[#2E7D5A]">
            DEVICE COMPARISON
          </p>
          <h2 className="mt-1 text-2xl font-black">デバイス別早見表</h2>
        </div>

      <div className="mt-5 space-y-4 lg:hidden">
        {devices.map((device) => {
          const reference = referenceByDevice[device.id as keyof typeof referenceByDevice];
          if (!reference) return null;
          return (
            <article key={device.id} className={`rounded-2xl border-2 p-5 ${reference.color}`}>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="text-2xl font-black text-[#12324A]">{device.name}</h2>
                  <p className="mt-1 text-sm font-bold text-slate-600">
                    {reference.displaySystem}
                  </p>
                </div>
                <span className="rounded-full bg-white px-3 py-1 text-xs font-black text-slate-700">
                  {device.category}
                </span>
              </div>

              <dl className="mt-5 grid gap-4">
                <div>
                  <dt className="text-xs font-black text-blue-700">診療報酬</dt>
                  <dd className="mt-1 font-black text-blue-950">
                    {reference.reimbursements.join(" ／ ")}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-black text-slate-500">対象病態</dt>
                  <dd className="mt-1 text-sm font-bold leading-6">
                    {reference.indications.join("／")}
                  </dd>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <dt className="text-xs font-black text-slate-500">挿入・使用部位</dt>
                    <dd className="mt-1 font-black">{reference.insertionSite}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-black text-slate-500">使用可能日数</dt>
                    <dd className="mt-1 font-black">
                      {device.useDurationDays ? `${device.useDurationDays}日` : "院内運用確認"}
                    </dd>
                  </div>
                </div>
                <div>
                  <dt className="text-xs font-black text-orange-700">材料償還</dt>
                  <dd className="mt-1 text-lg font-black text-orange-950">
                    {device.materialReimbursementYen === null
                      ? "個別材料償還なし"
                      : `${device.materialReimbursementYen.toLocaleString("ja-JP")}円`}
                  </dd>
                </div>
              </dl>
              <p className="mt-4 border-t border-slate-300 pt-3 text-sm font-bold leading-6 text-red-800">
                {reference.caution}
              </p>
            </article>
          );
        })}
      </div>

      <div className="mt-7 hidden overflow-x-auto rounded-2xl border border-slate-300 bg-white shadow-sm lg:block">
        <table className="min-w-full border-collapse text-left text-sm">
          <thead className="bg-[#12324A] text-white">
            <tr>
              {["デバイス", "診療報酬", "対象病態", "挿入・使用部位", "日数", "材料償還", "注意"].map(
                (heading) => (
                  <th key={heading} scope="col" className="px-4 py-4 font-black">
                    {heading}
                  </th>
                ),
              )}
            </tr>
          </thead>
          <tbody>
            {devices.map((device) => {
              const reference =
                referenceByDevice[device.id as keyof typeof referenceByDevice];
              if (!reference) return null;
              return (
                <tr key={device.id} className="border-t border-slate-200 align-top">
                  <th scope="row" className="px-4 py-4">
                    <span className="block text-lg font-black text-[#12324A]">
                      {device.name}
                    </span>
                    <span className="mt-1 block text-xs text-slate-500">
                      {reference.displaySystem}
                    </span>
                  </th>
                  <td className="px-4 py-4 font-black text-blue-800">
                    {reference.reimbursements.join("／")}
                  </td>
                  <td className="max-w-64 px-4 py-4 leading-6">
                    {reference.indications.join("／")}
                  </td>
                  <td className="px-4 py-4 font-bold">{reference.insertionSite}</td>
                  <td className="px-4 py-4 font-bold">
                    {device.useDurationDays ? `${device.useDurationDays}日` : "要確認"}
                  </td>
                  <td className="px-4 py-4 font-black text-orange-800">
                    {device.materialReimbursementYen === null
                      ? "個別材料償還なし"
                      : `${device.materialReimbursementYen.toLocaleString("ja-JP")}円`}
                  </td>
                  <td className="max-w-60 px-4 py-4 text-xs font-bold leading-5 text-red-800">
                    {reference.caution}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      </section>

      <section className="mt-7 rounded-2xl border-2 border-orange-200 bg-orange-50 p-5">
        <h2 className="text-lg font-black text-orange-950">算定時の区別</h2>
        <ul className="mt-3 space-y-2 text-sm font-bold leading-6 text-orange-950">
          <li>・診療報酬（処置料）と材料償還は別に確認します。</li>
          <li>
            ・L008-2で血管内デバイスを使用する場合、中心静脈注射用カテーテル挿入は所定点数に含まれ、別算定できません。
          </li>
          <li>
            ・L008-3①では、特定保険医療材料と中心静脈注射用カテーテル挿入費用を別途算定可能です。
          </li>
        </ul>
      </section>

      <p className="mt-5 text-xs leading-5 text-slate-500">
        令和8年度診療報酬改定資料・通知および院内共通データに基づく早見表です。今後の疑義解釈・通知改定により変更される可能性があります。
      </p>
    </div>
  );
}
