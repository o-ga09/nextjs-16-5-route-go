import Link from "next/link";
import type { Recap } from "@/lib/types";
import { CategoryBadge } from "./category-badge";
import { MediaView } from "./media-view";

export function RecapCard({ recap }: { recap: Recap }) {
  const cover = recap.media[0];
  return (
    <Link
      href={`/recaps/${recap.id}`}
      className="group block overflow-hidden rounded-3xl bg-white shadow-md ring-1 ring-main-100 transition-all duration-200 ease-out hover:-translate-y-1 hover:shadow-lg active:scale-95"
    >
      <div className="relative aspect-[4/5] overflow-hidden">
        <MediaView
          media={cover}
          preview
          className="transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute left-3 top-3">
          <CategoryBadge category={recap.category} />
        </div>
        {recap.media.length > 1 && (
          <span className="absolute right-3 top-3 rounded-full bg-main-body/70 px-2.5 py-1 text-xs font-bold text-white backdrop-blur">
            {recap.media.length} 枚
          </span>
        )}
      </div>
      <div className="flex flex-col gap-2 p-4">
        <p className="text-xs font-bold tracking-wider text-main-600">
          {recap.appName.toUpperCase()} · {recap.year}
        </p>
        <h3 className="line-clamp-2 text-lg font-bold leading-snug">{recap.title}</h3>
        <div className="flex items-center justify-between text-sm text-main-body-lighter">
          <span className="flex items-center gap-1.5">
            <span aria-hidden>{recap.author.emoji}</span>
            {recap.author.name}
          </span>
          <span aria-label={`いいね ${recap.likes} 件`}>♥ {recap.likes}</span>
        </div>
      </div>
    </Link>
  );
}
