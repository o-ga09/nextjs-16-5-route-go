"use client";

import { useEffect, useMemo, useState } from "react";
import { mediaKindOf } from "@/lib/recap";
import type { MediaKind } from "@/lib/types";
import { addMediaFiles } from "@/lib/validations/media";

export type MediaPreview = { file: File; url: string; kind: MediaKind };

/** 投稿用に選択した画像・動画の状態とプレビュー URL を管理する */
export function useMediaFiles() {
  const [files, setFiles] = useState<File[]>([]);
  const [error, setError] = useState<string | null>(null);

  const previews = useMemo<MediaPreview[]>(
    () => files.map((file) => ({ file, url: URL.createObjectURL(file), kind: mediaKindOf(file) })),
    [files],
  );
  useEffect(() => () => previews.forEach((p) => URL.revokeObjectURL(p.url)), [previews]);

  function add(list: FileList | null) {
    if (!list) return;
    const result = addMediaFiles(files, Array.from(list));
    setFiles(result.files);
    setError(result.error);
  }

  function remove(index: number) {
    setFiles((prev) => prev.filter((_, i) => i !== index));
    setError(null);
  }

  return { files, previews, error, setError, add, remove };
}
