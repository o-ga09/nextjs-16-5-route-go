import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex max-w-md flex-col items-center gap-4 px-4 py-24 text-center">
      <span className="text-6xl" aria-hidden>
        🗺️
      </span>
      <h1 className="text-2xl font-bold">ページが見つかりません</h1>
      <p className="text-main-body-lighter">削除されたか、URL が間違っているかもしれません。</p>
      <Link
        href="/"
        className="inline-flex h-11 items-center rounded-full bg-primary px-6 text-sm font-bold text-primary-text transition-all duration-200 hover:bg-primary-dark active:scale-95"
      >
        一覧に戻る
      </Link>
    </main>
  );
}
