import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-20 text-center">
      <p className="text-sm font-bold text-slate-500">404</p>
      <h1 className="mt-2 text-3xl font-black">該当する疾患・病態がありません</h1>
      <Link
        href="/scenarios"
        className="mt-8 inline-flex min-h-12 items-center rounded-xl bg-blue-700 px-6 font-bold text-white"
      >
        疾患選択へ戻る
      </Link>
    </div>
  );
}
