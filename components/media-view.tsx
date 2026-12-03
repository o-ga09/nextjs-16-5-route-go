/* R2 の配信 URL が未確定のため next/image ではなく素の img を使う */
/* oxlint-disable next/no-img-element */
import { TONE_CLASSES } from "@/lib/categories";
import type { RecapMedia } from "@/lib/types";

type Props = {
  media: RecapMedia;
  /** 一覧では動画を再生せずサムネイル表示にする */
  preview?: boolean;
  className?: string;
};

export function MediaView({ media, preview = false, className = "" }: Props) {
  const tone = TONE_CLASSES[media.placeholder.tone];

  if (media.src && media.kind === "image") {
    return (
      <img src={media.src} alt={media.alt} className={`h-full w-full object-cover ${className}`} />
    );
  }

  if (media.src && media.kind === "video" && !preview) {
    return (
      <video
        src={media.src}
        poster={media.poster}
        controls
        playsInline
        preload="metadata"
        className={`h-full w-full object-cover ${className}`}
      >
        <track kind="captions" />
      </video>
    );
  }

  return (
    <div
      className={`relative flex h-full w-full items-center justify-center bg-gradient-to-br ${tone.gradient} ${className}`}
    >
      <span className="sr-only">{media.alt}</span>
      <span className="text-6xl drop-shadow-sm" aria-hidden>
        {media.placeholder.emoji}
      </span>
      {media.kind === "video" && (
        <span className="absolute bottom-3 left-3 flex items-center gap-1 rounded-full bg-main-body/70 px-2.5 py-1 text-xs font-bold text-white backdrop-blur">
          ▶ VIDEO
        </span>
      )}
    </div>
  );
}
