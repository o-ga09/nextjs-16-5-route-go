import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CategoryBadge } from "@/components/category-badge";
import { MediaGallery } from "@/components/media-gallery";
import { RecapCard } from "@/components/recap-card";
import { ShareButton } from "@/components/share-button";
import { getRecap, listRecaps } from "@/lib/api";

export async function generateStaticParams() {
  const recaps = await listRecaps();
  return recaps.map((r) => ({ id: r.id }));
}

export async function generateMetadata(props: PageProps<"/recaps/[id]">): Promise<Metadata> {
  const { id } = await props.params;
  const recap = await getRecap(id);
  if (!recap) return {};
  return { title: `${recap.title} | RecapShare`, description: recap.description };
}

export default function RecapPage(props: PageProps<"/recaps/[id]">) {
  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <Link
        href="/"
        className="mb-6 inline-block text-sm font-bold text-main-700 hover:text-main-body"
      >
        ← 一覧に戻る
      </Link>
      {/* params は実行時データなので Suspense で包み、静的シェルを即時表示する */}
      <Suspense fallback={<RecapSkeleton />}>
        <RecapContent params={props.params} />
      </Suspense>
    </main>
  );
}

function RecapSkeleton() {
  return (
    <div className="grid animate-pulse gap-10 md:grid-cols-[minmax(0,26rem)_1fr]" aria-hidden>
      <div className="aspect-[4/5] rounded-4xl bg-main-100" />
      <div className="flex flex-col gap-4">
        <div className="h-6 w-20 rounded-full bg-main-100" />
        <div className="h-9 w-3/4 rounded-xl bg-main-100" />
        <div className="h-20 rounded-xl bg-main-100" />
      </div>
    </div>
  );
}

async function RecapContent({ params }: { params: PageProps<"/recaps/[id]">["params"] }) {
  const { id } = await params;
  const recap = await getRecap(id);
  if (!recap) notFound();

  const related = (await listRecaps())
    .filter((r) => r.id !== recap.id && r.category === recap.category)
    .slice(0, 3);

  return (
    <>
      <article className="grid gap-10 md:grid-cols-[minmax(0,26rem)_1fr]">
        <MediaGallery media={recap.media} />

        <div className="flex flex-col gap-5">
          <div>
            <CategoryBadge category={recap.category} />
          </div>
          <p className="text-xs font-bold tracking-wider text-main-600">
            {recap.appName.toUpperCase()} · {recap.year}
          </p>
          <h1 className="text-3xl font-bold leading-tight">{recap.title}</h1>
          <p className="leading-relaxed text-main-body-lighter">{recap.description}</p>

          <div className="flex items-center gap-3 rounded-3xl bg-main-50 p-4">
            <span
              className="flex h-11 w-11 items-center justify-center rounded-icon bg-primary text-xl"
              aria-hidden
            >
              {recap.author.emoji}
            </span>
            <div>
              <p className="font-bold">{recap.author.name}</p>
              <p className="text-xs text-main-600">{recap.createdAt} に投稿</p>
            </div>
            <span className="ml-auto text-sm text-main-body-lighter">♥ {recap.likes}</span>
          </div>

          <div>
            <ShareButton title={recap.title} />
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section className="mt-20" aria-labelledby="related-title">
          <h2 id="related-title" className="mb-6 text-2xl font-bold">
            同じカテゴリの Recap
          </h2>
          <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r) => (
              <li key={r.id}>
                <RecapCard recap={r} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
