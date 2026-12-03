import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Heading, Text } from "@/components/common/typography";
import { formatRecapMeta } from "@/lib/recap";
import type { Recap } from "@/lib/types";
import { CategoryBadge } from "./category-badge";
import { MediaView } from "./media-view";

export function RecapCard({ recap }: { recap: Recap }) {
  return (
    <Link
      href={`/recaps/${recap.id}`}
      className="group block overflow-hidden rounded-3xl bg-white shadow-md ring-1 ring-main-100 transition-all duration-200 ease-out hover:-translate-y-1 hover:shadow-lg active:scale-95"
    >
      <div className="relative aspect-media overflow-hidden">
        <MediaView media={recap.media[0]} preview zoomOnHover />
        <div className="absolute left-3 top-3">
          <CategoryBadge category={recap.category} />
        </div>
        {recap.media.length > 1 && (
          <div className="absolute right-3 top-3">
            <Badge tone="overlay">{recap.media.length} 枚</Badge>
          </div>
        )}
      </div>
      <div className="flex flex-col gap-2 p-4">
        <Text tone="meta">{formatRecapMeta(recap)}</Text>
        <Heading as="h3" size="card">
          {recap.title}
        </Heading>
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
