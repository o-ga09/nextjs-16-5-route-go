import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-10 border-b border-main-100 bg-white/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2 text-lg font-bold">
          <span
            className="flex h-9 w-9 items-center justify-center rounded-icon bg-primary text-base"
            aria-hidden
          >
            🎁
          </span>
          RecapShare
        </Link>
        <Link
          href="/new"
          className="inline-flex h-10 items-center rounded-full bg-main-body px-5 text-sm font-bold text-white transition-all duration-200 ease-out hover:bg-main-900 active:scale-95"
        >
          投稿する
        </Link>
      </div>
    </header>
  );
}
