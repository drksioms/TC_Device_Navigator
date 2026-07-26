import Link from "next/link";

export default function HomePage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:py-16">
      <section className="overflow-hidden rounded-3xl bg-slate-950 px-6 py-9 text-white shadow-xl sm:px-10 sm:py-12">
        <p className="text-sm font-bold tracking-[0.16em] text-sky-300">
          体温管理療法 院内確認用
        </p>
        <h1 className="mt-4 text-4xl font-black leading-tight tracking-tight sm:text-5xl">
          病態から、
          <br />
          算定とデバイスを確認
        </h1>
        <p className="mt-5 max-w-xl text-base leading-7 text-slate-300">
          疾患・病態を選ぶと、診療報酬の算定条件、院内の候補デバイス、材料償還と注意事項をまとめて確認できます。
        </p>
        <div className="mt-8 grid gap-3 sm:max-w-md">
          <Link
            href="/navigator"
            className="flex min-h-14 w-full items-center justify-center rounded-2xl bg-sky-400 px-6 text-lg font-extrabold text-slate-950 shadow-lg transition hover:bg-sky-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white active:scale-[0.99]"
          >
            ステップ形式で確認する
            <span aria-hidden="true" className="ml-3">→</span>
          </Link>
          <Link
            href="/scenarios"
            className="flex min-h-12 w-full items-center justify-center rounded-2xl border border-slate-600 px-6 font-bold text-white transition hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            従来の一覧形式で確認する
          </Link>
        </div>
      </section>

      <section className="mt-8 grid gap-3 sm:grid-cols-2" aria-label="表示内容">
        {[
          ["診療報酬", "算定コード・点数・算定上限", "border-blue-200 bg-blue-50 text-blue-950"],
          ["候補デバイス", "院内で使用可能な機器", "border-emerald-200 bg-emerald-50 text-emerald-950"],
          ["材料償還", "材料価格を処置料と分けて表示", "border-orange-200 bg-orange-50 text-orange-950"],
          ["必須条件・注意", "重要条件と未確定情報を強調", "border-red-200 bg-red-50 text-red-950"],
        ].map(([title, description, colors]) => (
          <article key={title} className={`rounded-2xl border p-5 ${colors}`}>
            <h2 className="font-extrabold">{title}</h2>
            <p className="mt-1 text-sm leading-6 opacity-80">{description}</p>
          </article>
        ))}
      </section>
    </div>
  );
}
