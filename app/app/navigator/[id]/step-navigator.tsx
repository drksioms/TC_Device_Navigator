"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  displayCriterion,
  type Device,
  type Reimbursement,
  type Scenario,
} from "@/lib/data";

type Props = {
  scenario: Scenario;
  devices: Device[];
  warnings: string[];
};

const stepLabels = [
  "条件を確認",
  "使える保険",
  "院内使用状況",
  "デバイスを選択",
  "確認結果",
];

type ThermogardStatus = "available" | "unavailable" | null;
type CvcStatus = "inserted" | "not_inserted" | null;
type CoolingRoute = "intravascular" | "surface" | null;

function reimbursementUnit(item: Reimbursement) {
  if (item.unit === "per_day") {
    return item.maxDays ? `1日につき・最大${item.maxDays}日` : "1日につき";
  }
  return "一連につき";
}

function deviceCardClasses(deviceId: string, selected: boolean) {
  if (deviceId === "icy") {
    return selected
      ? "border-[#1769AA] bg-[#D9F0F7] shadow-md"
      : "border-[#8BC9DF] bg-[#EDF8FC]";
  }
  if (deviceId === "cool_line") {
    return selected
      ? "border-[#2E7D5A] bg-[#DDF2E7] shadow-md"
      : "border-[#9BCDB5] bg-[#F0F8F4]";
  }
  return selected
    ? "border-[#54636E] bg-[#EEF2F4] shadow-md"
    : "border-slate-300 bg-white";
}

function deviceCheckClasses(deviceId: string, selected: boolean) {
  if (!selected) {
    return "border-slate-400 bg-white text-transparent";
  }
  return deviceId === "icy"
    ? "border-[#1769AA] bg-[#1769AA] text-white"
    : deviceId === "cool_line"
      ? "border-[#2E7D5A] bg-[#2E7D5A] text-white"
      : "border-[#54636E] bg-[#54636E] text-white";
}

function insertionSite(deviceId: string) {
  if (deviceId === "icy") return "大腿静脈";
  if (deviceId === "cool_line") return "内頸・鎖骨下・大腿静脈";
  return null;
}

function displaySystem(device: Device) {
  return device.id === "medi_therm" ? "Medi-Therm II" : device.system;
}

export default function StepNavigator({ scenario, devices, warnings }: Props) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Array<boolean | null>>(
    () => scenario.criteria.map(() => null),
  );
  const [selectedDeviceId, setSelectedDeviceId] = useState<string | null>(null);
  const [thermogardStatus, setThermogardStatus] =
    useState<ThermogardStatus>(null);
  const [cvcStatus, setCvcStatus] = useState<CvcStatus>(null);
  const [coolingRoute, setCoolingRoute] = useState<CoolingRoute>(null);

  const allAnswered = answers.every((answer) => answer !== null);
  const allCriteriaMet = answers.every((answer) => answer === true);
  const unmetCriteria = useMemo(
    () =>
      scenario.criteria.filter((_, index) => answers[index] === false),
    [answers, scenario.criteria],
  );
  const selectedDevice = devices.find(
    (device) => device.id === selectedDeviceId,
  );
  const isSevereTbi = scenario.id === "severe_tbi_ttm";
  const severeTbiL0082Eligible =
    isSevereTbi &&
    allCriteriaMet &&
    Boolean(selectedDevice) &&
    selectedDevice?.id !== "cool_line";
  const availableDevices = devices.filter((device) => {
    if (thermogardStatus === "unavailable" || coolingRoute === "surface") {
      return device.system !== "Thermogard";
    }
    if (coolingRoute === "intravascular") {
      return device.system === "Thermogard";
    }
    return true;
  });
  const visibleWarnings = warnings.filter(
    (warning) => !warning.includes("COOL LINE"),
  );
  const isSevereHeatstroke = scenario.id === "severe_heatstroke";
  const shouldChooseCoolingRoute =
    cvcStatus === "inserted" ||
    (isSevereHeatstroke && cvcStatus === "not_inserted");

  function selectThermogardStatus(status: Exclude<ThermogardStatus, null>) {
    setThermogardStatus(status);
    if (status === "unavailable") {
      setCvcStatus(null);
      setCoolingRoute(null);
      if (selectedDevice?.system === "Thermogard") {
        setSelectedDeviceId(null);
      }
    }
  }

  function answerCriterion(index: number, value: boolean) {
    setAnswers((current) =>
      current.map((answer, answerIndex) =>
        answerIndex === index ? value : answer,
      ),
    );
  }

  function goNext() {
    setStep((current) => Math.min(current + 1, stepLabels.length - 1));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function goBack() {
    setStep((current) => Math.max(current - 1, 0));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-6 sm:py-10">
      <Link
        href="/navigator"
        className="inline-flex min-h-11 items-center text-sm font-bold text-blue-800"
      >
        <span aria-hidden="true" className="mr-2">←</span>
        疾患選択へ戻る
      </Link>

      <header className="mt-3">
        <p className="text-sm font-bold text-blue-800">ステップ型ナビゲーター</p>
        <h1 className="mt-1 text-2xl font-black leading-tight sm:text-3xl">
          {scenario.label}
        </h1>
      </header>

      <div className="mt-6">
        <div className="flex items-center justify-between text-xs font-bold text-slate-600">
          <span>STEP {step + 2} / 6</span>
          <span>{stepLabels[step]}</span>
        </div>
        <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-200">
          <div
            className="h-full rounded-full bg-blue-700 transition-all"
            style={{ width: `${((step + 2) / 6) * 100}%` }}
          />
        </div>
      </div>

      <div className="mt-6">
        {step === 0 && (
          <section>
            <h2 className="text-2xl font-black">算定条件を確認</h2>
            <p className="mt-2 leading-6 text-slate-600">
              各条件について、現在の患者・治療内容が該当するか選択してください。
            </p>
            <div className="mt-5 space-y-4">
              {scenario.criteria.map((criterion, index) => {
                const isIcp = criterion === "ICP monitoring必須";
                return (
                  <fieldset
                    key={criterion}
                    className={`rounded-2xl border-2 p-4 ${
                      isIcp
                        ? "border-red-600 bg-red-50"
                        : "border-slate-200 bg-white"
                    }`}
                  >
                    <legend className="sr-only">{displayCriterion(criterion)}</legend>
                    <p
                      className={`font-black leading-6 ${
                        isIcp ? "text-xl text-red-800" : "text-slate-950"
                      }`}
                    >
                      {isIcp ? "ICP monitoring 必須" : displayCriterion(criterion)}
                    </p>
                    <div className="mt-4 grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        aria-pressed={answers[index] === true}
                        onClick={() => answerCriterion(index, true)}
                        className={`min-h-12 rounded-xl border-2 font-extrabold ${
                          answers[index] === true
                            ? "border-blue-700 bg-blue-700 text-white"
                            : "border-slate-300 bg-white text-slate-800"
                        }`}
                      >
                        該当する
                      </button>
                      <button
                        type="button"
                        aria-pressed={answers[index] === false}
                        onClick={() => answerCriterion(index, false)}
                        className={`min-h-12 rounded-xl border-2 font-extrabold ${
                          answers[index] === false
                            ? "border-red-700 bg-red-700 text-white"
                            : "border-slate-300 bg-white text-slate-800"
                        }`}
                      >
                        該当しない
                      </button>
                    </div>
                  </fieldset>
                );
              })}
            </div>
          </section>
        )}

        {step === 1 && (
          <section>
            <p className="text-xs font-black tracking-[0.14em] text-blue-700">PROCEDURE</p>
            <h2 className="mt-1 text-2xl font-black">使える保険</h2>
            {allCriteriaMet ? (
              <div className="mt-5 rounded-2xl border-2 border-blue-600 bg-blue-50 p-5">
                <p className="font-black text-blue-950">
                  {isSevereTbi
                    ? "患者・治療条件を満たしています。COOL LINE以外の対象デバイス選択後にL008-2が確定します"
                    : "入力上、表示された算定条件をすべて満たしています"}
                </p>
                <div className="mt-4 space-y-3">
                  {scenario.reimbursement.map((item) => (
                    <div key={item.code} className="rounded-xl bg-white p-4 shadow-sm">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <span className="rounded-md bg-blue-700 px-3 py-1 font-black text-white">
                          {item.code}
                        </span>
                        <span className="text-2xl font-black text-blue-950">
                          {item.points.toLocaleString("ja-JP")}点
                        </span>
                      </div>
                      <p className="mt-2 text-sm font-bold text-blue-800">
                        {reimbursementUnit(item)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div role="alert" className="mt-5 rounded-2xl border-2 border-red-600 bg-red-50 p-5">
                <p className="text-xl font-black text-red-900">
                  入力上、算定条件を満たしていません
                </p>
                <p className="mt-2 text-sm leading-6 text-red-800">
                  以下の条件が「該当しない」と入力されています。
                </p>
                <ul className="mt-3 space-y-2 font-bold text-red-900">
                  {unmetCriteria.map((criterion) => (
                    <li key={criterion}>・{displayCriterion(criterion)}</li>
                  ))}
                </ul>
              </div>
            )}
            <p className="mt-4 text-sm leading-6 text-slate-600">
              {isSevereTbi
                ? "重症頭部外傷のL008-2は、この患者・治療条件に加えてICP monitoringが必要です。ICY・Medi-Therm・Arctic Sunは対象、COOL LINEは対象外です。"
                : "処置料は患者・治療条件に基づいて確認します。"}
            </p>
          </section>
        )}

        {step === 2 && (
          <section>
            <p className="text-xs font-black tracking-[0.14em] text-violet-700">AVAILABILITY</p>
            <h2 className="mt-1 text-2xl font-black">院内使用状況を確認</h2>
            <p className="mt-2 leading-6 text-slate-600">
              Thermogard本体が、他患者で使用中でないか確認してください。
            </p>

            {isSevereHeatstroke && (
              <div role="alert" className="mt-5 rounded-2xl border-2 border-red-600 bg-red-50 p-5">
                <p className="text-xl font-black text-red-900">迅速な冷却を優先して確認</p>
                <p className="mt-2 font-bold leading-6 text-red-900">
                  重症熱中症では、CVC挿入状況にかかわらず血管内冷却を積極的に検討してください。
                </p>
              </div>
            )}

            <fieldset className="mt-5 rounded-2xl border-2 border-violet-200 bg-violet-50 p-5">
              <legend className="font-black text-violet-950">
                Thermogardは使用可能ですか？
              </legend>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  aria-pressed={thermogardStatus === "available"}
                  onClick={() => selectThermogardStatus("available")}
                  className={`min-h-14 rounded-xl border-2 px-4 font-extrabold ${
                    thermogardStatus === "available"
                      ? "border-violet-700 bg-violet-700 text-white"
                      : "border-violet-300 bg-white text-violet-950"
                  }`}
                >
                  使用可能
                  <span className="mt-1 block text-xs font-semibold">
                    相談の上、使用可能を含む
                  </span>
                </button>
                <button
                  type="button"
                  aria-pressed={thermogardStatus === "unavailable"}
                  onClick={() => selectThermogardStatus("unavailable")}
                  className={`min-h-14 rounded-xl border-2 px-4 font-extrabold ${
                    thermogardStatus === "unavailable"
                      ? "border-slate-800 bg-slate-800 text-white"
                      : "border-slate-300 bg-white text-slate-900"
                  }`}
                >
                  使用不可
                  <span className="mt-1 block text-xs font-semibold">
                    他患者で使用中など
                  </span>
                </button>
              </div>
            </fieldset>

            {thermogardStatus === "unavailable" && (
              <div className="mt-4 rounded-2xl border-2 border-emerald-300 bg-emerald-50 p-5">
                <p className="text-lg font-black text-emerald-950">
                  体表冷却デバイスへ進みます
                </p>
                <p className="mt-2 text-sm leading-6 text-emerald-900">
                  Thermogardを検討する場合は、現在の使用患者からの移行が可能か院内で相談してください。相談後に使用可能となった場合は、上の回答を「使用可能」へ変更できます。
                </p>
              </div>
            )}

            {thermogardStatus === "available" && (
              <fieldset className="mt-4 rounded-2xl border-2 border-slate-200 bg-white p-5">
                <legend className="font-black">CVCは挿入されていますか？</legend>
                <div className="mt-4 grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    aria-pressed={cvcStatus === "inserted"}
                    onClick={() => {
                      setCvcStatus("inserted");
                      setCoolingRoute(null);
                      setSelectedDeviceId(null);
                    }}
                    className={`min-h-12 rounded-xl border-2 font-extrabold ${
                      cvcStatus === "inserted"
                        ? "border-blue-700 bg-blue-700 text-white"
                        : "border-slate-300 bg-white text-slate-800"
                    }`}
                  >
                    挿入あり
                  </button>
                  <button
                    type="button"
                    aria-pressed={cvcStatus === "not_inserted"}
                    onClick={() => {
                      setCvcStatus("not_inserted");
                      setCoolingRoute(null);
                      setSelectedDeviceId(null);
                    }}
                    className={`min-h-12 rounded-xl border-2 font-extrabold ${
                      cvcStatus === "not_inserted"
                        ? "border-blue-700 bg-blue-700 text-white"
                        : "border-slate-300 bg-white text-slate-800"
                    }`}
                  >
                    挿入なし
                  </button>
                </div>
              </fieldset>
            )}

            {thermogardStatus === "available" && shouldChooseCoolingRoute && (
              <fieldset className="mt-4 rounded-2xl border-2 border-blue-200 bg-blue-50 p-5">
                <legend className="font-black text-blue-950">
                  冷却方法を選択
                </legend>
                <p className="mt-2 text-sm leading-6 text-blue-900">
                  必要性、CVC挿入状況、院内運用に基づいて冷却方法を選択します。
                </p>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <button
                    type="button"
                    aria-pressed={coolingRoute === "intravascular"}
                    onClick={() => {
                      setCoolingRoute("intravascular");
                      setSelectedDeviceId(null);
                    }}
                    className={`min-h-16 rounded-xl border-2 px-4 font-extrabold ${
                      coolingRoute === "intravascular"
                        ? "border-blue-700 bg-blue-700 text-white"
                        : isSevereHeatstroke
                          ? "border-red-500 bg-red-50 text-red-950 shadow-sm"
                          : "border-blue-300 bg-white text-blue-950"
                    }`}
                  >
                    {isSevereHeatstroke ? "血管内冷却を積極的に検討" : "血管内冷却を検討"}
                    <span className="mt-1 block text-xs font-semibold">
                      {isSevereHeatstroke ? "迅速な冷却｜カテーテル選択へ" : "カテーテル選択へ"}
                    </span>
                  </button>
                  <button
                    type="button"
                    aria-pressed={coolingRoute === "surface"}
                    onClick={() => {
                      setCoolingRoute("surface");
                      setSelectedDeviceId(null);
                    }}
                    className={`min-h-16 rounded-xl border-2 px-4 font-extrabold ${
                      coolingRoute === "surface"
                        ? "border-emerald-700 bg-emerald-700 text-white"
                        : "border-emerald-300 bg-white text-emerald-950"
                    }`}
                  >
                    体表冷却を選択
                    <span className="mt-1 block text-xs font-semibold">
                      体表冷却デバイス選択へ
                    </span>
                  </button>
                </div>
                <div className="mt-4 rounded-xl border border-orange-200 bg-orange-50 p-4 text-sm leading-6 text-orange-950">
                  <p className="font-black">コスト・償還の確認</p>
                  <p className="mt-1">
                    既存CVCを含む院内コストと材料償還は分けて比較してください。CVC挿入済みであることだけでは、材料償還の可否は確定しません。
                  </p>
                </div>
              </fieldset>
            )}
          </section>
        )}

        {step === 3 && (
          <section>
            <p className="text-xs font-black tracking-[0.14em] text-emerald-700">DEVICE</p>
            <h2 className="mt-1 text-2xl font-black text-emerald-950">使うデバイスを選択</h2>
            <p className="mt-2 text-sm leading-6 text-emerald-800">
              院内で使用可能な候補から確認対象を1つ選んでください。掲載順は医学的な優先順位を示しません。
            </p>
            {!allCriteriaMet && (
              <p className="mt-4 rounded-xl border border-red-300 bg-red-50 p-4 text-sm font-bold leading-6 text-red-900">
                診療報酬の条件不成立と、機器の使用可否は別に確認してください。
              </p>
            )}
            {scenario.id === "severe_tbi_ttm" &&
              availableDevices.some((device) => device.id === "icy") && (
                <div className="mt-4 rounded-2xl border-2 border-red-600 bg-red-50 p-5">
                  <p className="text-lg font-black text-red-900">L008-2はICP monitoring必須</p>
                  <p className="mt-1 font-bold leading-6 text-red-800">
                    ICY・Medi-Therm・Arctic Sunは算定対象です。COOL LINEでは算定できません。
                  </p>
                </div>
              )}
            {scenario.id === "accidental_hypothermia" && (
              <div className="mt-4 rounded-2xl border-2 border-orange-400 bg-orange-50 p-5">
                <p className="font-black text-orange-950">偶発性低体温症の算定確認</p>
                <p className="mt-2 text-sm leading-6 text-orange-950">
                  L008-3①で血管内デバイスを使用する場合、特定保険医療材料と中心静脈注射用カテーテル挿入費用は別途算定可能です。材料償還の算定要件は最新通知・院内運用で確認してください。
                </p>
              </div>
            )}
            {availableDevices.length === 0 && (
              <div role="alert" className="mt-5 rounded-2xl border-2 border-red-500 bg-red-50 p-5">
                <p className="text-xl font-black text-red-900">
                  現在の選択条件では候補デバイスがありません
                </p>
                {scenario.id === "sah_tbi_fever" ? (
                  <>
                    <p className="mt-2 font-bold leading-6 text-red-900">
                      この病態のL008-3①候補はCOOL LINEです。Thermogardが使用不可の場合、L008-3①として表示できる院内候補はありません。
                    </p>
                    <p className="mt-2 text-sm leading-6 text-red-800">
                      Thermogardの使用患者からの移行可否を相談するか、体表冷却については本算定とは分けて院内運用を確認してください。
                    </p>
                  </>
                ) : (
                  <p className="mt-2 font-bold leading-6 text-red-900">
                    「戻る」からThermogardの使用状況または冷却方法を変更してください。
                  </p>
                )}
              </div>
            )}
            <div className="mt-5 space-y-3">
              {availableDevices.map((device) => (
                <button
                  key={device.id}
                  type="button"
                  aria-pressed={selectedDeviceId === device.id}
                  onClick={() => setSelectedDeviceId(device.id)}
                  className={`w-full rounded-2xl border-2 p-5 text-left transition ${deviceCardClasses(
                    device.id,
                    selectedDeviceId === device.id,
                  )}`}
                >
                  <span className="flex items-start justify-between gap-3">
                    <span>
                      {isSevereTbi && device.id === "icy" && (
                        <span className="mb-3 inline-flex rounded-full bg-[#1769AA] px-3 py-1 text-xs font-black tracking-wide text-white shadow-sm">
                          このフローの第一選択
                        </span>
                      )}
                      <span className="block text-xl font-black text-emerald-950">
                        {device.name}
                      </span>
                      <span className="mt-1 block text-sm text-emerald-800">
                        {displaySystem(device)}
                      </span>
                      <span className="mt-3 block font-bold text-slate-700">
                        {device.category}
                      </span>
                      {insertionSite(device.id) && (
                        <span className="mt-2 block text-sm font-black text-[#12324A]">
                          挿入部位：{insertionSite(device.id)}
                        </span>
                      )}
                      {isSevereTbi && (
                        <span className={`mt-2 block text-sm font-black ${
                          device.id === "cool_line" ? "text-red-800" : "text-blue-800"
                        }`}>
                          {device.id === "cool_line"
                            ? "L008-2算定対象外"
                            : "ICP monitoring実施時：L008-2算定対象"}
                        </span>
                      )}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`flex size-7 shrink-0 items-center justify-center rounded-full border-2 ${deviceCheckClasses(
                        device.id,
                        selectedDeviceId === device.id,
                      )}`}
                    >
                      ✓
                    </span>
                  </span>
                </button>
              ))}
            </div>
          </section>
        )}

        {step === 4 && (
          <section>
            <p className="text-xs font-black tracking-[0.14em] text-blue-700">RESULT</p>
            <h2 className="mt-1 text-2xl font-black">確認結果</h2>

            <div className="mt-5 rounded-2xl border border-blue-200 bg-blue-50 p-5">
              <p className="text-sm font-bold text-blue-800">診療報酬</p>
              {isSevereTbi ? (
                severeTbiL0082Eligible ? (
                  <div className="mt-3 flex flex-wrap items-baseline justify-between gap-2">
                    <span className="font-black text-blue-950">L008-2</span>
                    <span className="font-black text-blue-950">12,200点</span>
                  </div>
                ) : (
                  <div role="alert" className="mt-3 rounded-xl border border-red-300 bg-red-50 p-4 text-red-900">
                    <p className="font-black">L008-2は算定対象外</p>
                    <p className="mt-1 text-sm font-bold leading-6">
                      ICP monitoringが必要です。ICY・Medi-Therm・Arctic Sunは対象、COOL LINEは対象外です。
                    </p>
                  </div>
                )
              ) : allCriteriaMet ? (
                <div className="mt-3 space-y-2">
                  {scenario.reimbursement.map((item) => (
                    <div key={item.code} className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="font-black text-blue-950">{item.code}</span>
                      <span className="font-black text-blue-950">
                        {item.points.toLocaleString("ja-JP")}点
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="mt-2 font-black text-red-800">
                  入力上、算定条件を満たしていません
                </p>
              )}
            </div>

            {selectedDevice && (
              <>
                <article
                  className={`mt-4 rounded-2xl border-2 p-5 ${deviceCardClasses(
                    selectedDevice.id,
                    true,
                  )}`}
                >
                  <p className="text-sm font-bold text-slate-700">選択したデバイス</p>
                  <h3 className="mt-1 text-2xl font-black text-[#12324A]">
                    {selectedDevice.name}
                  </h3>
                  <p className="mt-1 text-sm text-slate-700">{displaySystem(selectedDevice)}</p>
                  {insertionSite(selectedDevice.id) && (
                    <p className="mt-2 text-sm font-black text-[#12324A]">
                      挿入部位：{insertionSite(selectedDevice.id)}
                    </p>
                  )}
                </article>

                {thermogardStatus === "available" && (
                  <div className="mt-4 rounded-2xl border border-violet-200 bg-violet-50 p-5">
                    <p className="text-sm font-bold text-violet-800">CVC状況による確認</p>
                    {cvcStatus === "inserted" ? (
                      <>
                        <p className="mt-2 text-lg font-black text-violet-950">
                          CVC挿入あり
                        </p>
                        <p className="mt-3 font-bold leading-6 text-violet-950">
                          {coolingRoute === "intravascular"
                            ? "血管内冷却を選択し、Thermogardカテーテル候補を表示"
                            : "体表冷却を選択し、体表冷却デバイス候補を表示"}
                        </p>
                      </>
                    ) : (
                      <>
                        <p className="mt-2 text-lg font-black text-violet-950">
                          CVC未挿入
                        </p>
                        <p className="mt-3 text-lg font-black leading-7 text-violet-950">
                          血管内デバイスの挿入を積極的に検討
                        </p>
                        <p className="mt-2 text-sm leading-6 text-violet-900">
                          新規CVCに関連する院内コストも含め、適応・安全性・院内運用を担当チームで確認してください。
                        </p>
                      </>
                    )}
                  </div>
                )}

                {thermogardStatus === "unavailable" && (
                  <div className="mt-4 rounded-2xl border border-slate-300 bg-white p-5">
                    <p className="font-black text-slate-950">
                      Thermogardは使用不可のため、体表冷却デバイスを表示しています
                    </p>
                    <p className="mt-2 text-sm leading-6 text-slate-600">
                      必要に応じて、使用患者からの移行可否を院内で相談してください。
                    </p>
                  </div>
                )}

                <article className="mt-4 rounded-2xl border border-orange-200 bg-orange-50 p-5">
                  <p className="text-sm font-bold text-orange-800">材料償還</p>
                  <div className="flex flex-wrap items-baseline justify-between gap-3">
                    <h3 className="mt-1 font-black">{selectedDevice.name}</h3>
                    <p className="text-lg font-black text-orange-950">
                      {selectedDevice.materialReimbursementYen === null
                        ? "個別材料償還なし"
                        : `${selectedDevice.materialReimbursementYen.toLocaleString("ja-JP")}円`}
                    </p>
                  </div>
                  {selectedDevice.notes.length > 0 && (
                    <ul className="mt-3 space-y-1 text-sm leading-6 text-orange-950">
                      {selectedDevice.notes.map((note) => (
                        <li key={note}>・{note}</li>
                      ))}
                    </ul>
                  )}
                </article>

                {visibleWarnings.length > 0 && (
                  <details className="mt-4 rounded-2xl border border-red-200 bg-red-50 p-4">
                    <summary className="cursor-pointer font-black text-red-900">
                      注意点を確認
                    </summary>
                    <ul className="mt-3 space-y-2 text-sm font-bold leading-6 text-red-900">
                      {visibleWarnings.map((warning) => (
                        <li key={warning}>・{warning}</li>
                      ))}
                    </ul>
                  </details>
                )}
              </>
            )}

            <div className="mt-5 rounded-2xl border border-slate-300 bg-slate-100 p-5 text-sm leading-6 text-slate-700">
              <h3 className="font-black text-slate-950">最終確認</h3>
              <p className="mt-2">
                本結果は院内確認を補助するものです。最終的な診療・請求判断は、患者状態、治療内容、最新通知・疑義解釈および院内ルールに基づいて確認してください。
              </p>
            </div>
            <Link
              href="/navigator"
              className="mt-6 flex min-h-12 items-center justify-center rounded-xl border-2 border-blue-700 bg-white px-5 font-black text-blue-800"
            >
              別の疾患を確認する
            </Link>
          </section>
        )}
      </div>

      <nav className="sticky bottom-0 mt-8 border-t border-slate-200 bg-slate-50/95 py-4 backdrop-blur" aria-label="ステップ移動">
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={goBack}
            disabled={step === 0}
            className="min-h-12 rounded-xl border-2 border-slate-300 bg-white font-extrabold text-slate-800 disabled:cursor-not-allowed disabled:opacity-40"
          >
            戻る
          </button>
          {step < stepLabels.length - 1 ? (
            <button
              type="button"
              onClick={goNext}
              disabled={
                (step === 0 && !allAnswered) ||
                (step === 2 &&
                  (thermogardStatus === null ||
                    (thermogardStatus === "available" && cvcStatus === null) ||
                    (shouldChooseCoolingRoute && coolingRoute === null))) ||
                (step === 3 && !selectedDeviceId)
              }
              className="min-h-12 rounded-xl bg-blue-700 px-4 font-extrabold text-white disabled:cursor-not-allowed disabled:bg-slate-300"
            >
              {step === 0 && !allAnswered
                ? "全条件を選択"
                : step === 2 && thermogardStatus === null
                  ? "使用状況を選択"
                  : step === 2 &&
                      thermogardStatus === "available" &&
                      cvcStatus === null
                    ? "CVC状況を選択"
                    : step === 2 &&
                        shouldChooseCoolingRoute &&
                        coolingRoute === null
                      ? "冷却方法を選択"
                    : step === 3 && !selectedDeviceId
                  ? "デバイスを選択"
                  : "次へ"}
            </button>
          ) : (
            <Link
              href="/"
              className="flex min-h-12 items-center justify-center rounded-xl bg-slate-950 px-4 font-extrabold text-white"
            >
              トップへ
            </Link>
          )}
        </div>
      </nav>
    </div>
  );
}
