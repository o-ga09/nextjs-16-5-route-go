import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="mt-24 bg-primary text-primary-text">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-4 px-4 py-12 text-center">
        <p className="text-2xl font-bold">あなたの1年を、みんなと。</p>
        <Link
          href="/new"
          className="inline-flex h-11 items-center rounded-full bg-main-body px-6 text-sm font-bold text-white transition-all duration-200 ease-out hover:bg-main-900 active:scale-95"
        >
          Recap を投稿する
        </Link>
        <p className="text-xs">© 2026 RecapShare</p>
      </div>
    </footer>
  );
}
