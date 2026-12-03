/* blob: URL のプレビューは next/image で最適化できない */
/* oxlint-disable next/no-img-element */
import type { MediaPreview } from "@/hooks/use-media-files";

type Props = {
  previews: MediaPreview[];
  onRemove: (index: number) => void;
};

export function MediaPreviewList({ previews, onRemove }: Props) {
  return (
    <ul className="grid grid-cols-3 gap-3 sm:grid-cols-6">
      {previews.map(({ file, url, kind }, i) => (
        <li key={`${file.name}-${i}`} className="relative aspect-square">
          {kind === "video" ? (
            <video src={url} muted playsInline className="h-full w-full rounded-2xl object-cover" />
          ) : (
            <img src={url} alt={file.name} className="h-full w-full rounded-2xl object-cover" />
          )}
          {/* タップ領域は 44px、見た目は小さな丸 */}
          <button
            type="button"
            aria-label={`${file.name} を削除`}
            onClick={() => onRemove(i)}
            className="group absolute -right-3 -top-3 flex h-11 w-11 items-center justify-center"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-main-body text-sm text-white shadow-md transition-transform group-active:scale-90">
              ✕
            </span>
          </button>
        </li>
      ))}
    </ul>
  );
}
