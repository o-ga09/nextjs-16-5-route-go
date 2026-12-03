"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import type { RecapMedia } from "@/lib/types";
import { MediaView } from "./media-view";

export function MediaGallery({ media }: { media: RecapMedia[] }) {
  const [index, setIndex] = useState(0);
  const current = media[index];

  return (
    <div className="flex flex-col gap-3">
      <div className="aspect-media overflow-hidden rounded-4xl shadow-lg ring-1 ring-main-100">
        <MediaView key={current.id} media={current} />
      </div>
      {media.length > 1 && (
        <ul className="flex gap-2" aria-label="メディアの切り替え">
          {media.map((m, i) => (
            <li key={m.id} className="w-16">
              <button
                type="button"
                aria-label={`${i + 1} 枚目: ${m.alt}`}
                aria-current={i === index}
                onClick={() => setIndex(i)}
                className={cn(
                  "aspect-square w-full overflow-hidden rounded-xl transition-all duration-200 active:scale-95",
                  i === index
                    ? "ring-2 ring-main-body ring-offset-2"
                    : "opacity-60 hover:opacity-100",
                )}
              >
                <MediaView media={m} preview />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
