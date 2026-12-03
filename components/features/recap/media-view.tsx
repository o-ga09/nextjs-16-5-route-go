/* R2 の配信 URL が未確定のため next/image ではなく素の img を使う */
/* oxlint-disable next/no-img-element */
import { cva } from "class-variance-authority";
import { Badge } from "@/components/ui/badge";
import { toneGradient } from "@/components/ui/tone";
import { cn } from "@/lib/utils";
import type { RecapMedia } from "@/lib/types";

const mediaClass = cva("h-full w-full object-cover", {
  variants: { zoomOnHover: { true: "transition-transform duration-300 group-hover:scale-105" } },
});

type Props = {
  media: RecapMedia;
  /** 一覧では動画を再生せずサムネイル表示にする */
  preview?: boolean;
  /** 親に `group` が付いているカード内で、ホバー時に拡大する */
  zoomOnHover?: boolean;
};

export function MediaView({ media, preview = false, zoomOnHover }: Props) {
  if (media.src && media.kind === "image") {
    return <img src={media.src} alt={media.alt} className={mediaClass({ zoomOnHover })} />;
  }

  if (media.src && media.kind === "video" && !preview) {
    return (
      <video
        src={media.src}
        poster={media.poster}
        controls
        playsInline
        preload="metadata"
        className={mediaClass({ zoomOnHover })}
      >
        <track kind="captions" />
      </video>
    );
  }

  return (
    <div
      className={cn(
        "relative flex h-full w-full items-center justify-center",
        toneGradient({ tone: media.placeholder.tone }),
      )}
    >
      <span className="sr-only">{media.alt}</span>
      <span className="text-6xl drop-shadow-sm" aria-hidden>
        {media.placeholder.emoji}
      </span>
      {media.kind === "video" && (
        <span className="absolute bottom-3 left-3">
          <Badge tone="overlay">▶ VIDEO</Badge>
        </span>
      )}
    </div>
  );
}
