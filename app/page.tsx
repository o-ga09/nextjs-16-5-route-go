import Link from "next/link";
import { RecapFeed } from "@/components/recap-feed";
import { listRecaps } from "@/lib/api";

export default async function Home() {
  const recaps = await listRecaps();

  return (
    <main>
      <section className="bg-[linear-gradient(135deg,#ffffff_50%,#f4fbcf_100%)]">
        <div className="mx-auto flex max-w-5xl flex-col items-start gap-5 px-4 py-16 sm:py-24">
          <p className="rounded-full bg-pink-bg px-3 py-1 text-xs font-bold tracking-wider text-pink-dark">
            YEAR RECAP 2026
          </p>
          <h1 className="text-4xl font-bold leading-tight sm:text-5xl">
            今年のRecapを、
            <br />
            みんなとシェアしよう。
          </h1>
          <p className="max-w-xl text-main-body-lighter">
            音楽、フィットネス、読書、ゲーム、旅行。各アプリが作ってくれた1年の振り返りを、画像や動画で投稿して見せ合えるサイトです。
          </p>
          <Link
            href="/new"
            className="inline-flex h-12 items-center rounded-full bg-primary px-8 font-bold text-primary-text transition-all duration-200 ease-out hover:bg-primary-dark active:scale-95 active:bg-primary-darker"
          >
            Recap を投稿する
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 pt-16" aria-labelledby="feed-title">
        <p className="text-xs font-bold tracking-wider text-pink">RECENT</p>
        <h2 id="feed-title" className="mb-8 mt-1 text-3xl font-bold">
          みんなの Recap
        </h2>
        <RecapFeed recaps={recaps} />
      </section>
    </main>
  );
}
