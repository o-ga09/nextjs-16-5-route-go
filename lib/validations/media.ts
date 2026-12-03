import { MESSAGES } from "../messages";

export const MEDIA_LIMITS = { maxFiles: 6, maxImageMB: 10, maxVideoMB: 200 } as const;

type MediaFileLike = { name: string; type: string; size: number };

const MB = 1024 * 1024;

/** 追加できないファイルなら理由を返し、問題なければ null を返す */
export function validateMediaFile(file: MediaFileLike): string | null {
  const isImage = file.type.startsWith("image/");
  const isVideo = file.type.startsWith("video/");
  if (!isImage && !isVideo) return MESSAGES.media.unsupported(file.name);

  const limitMB = isVideo ? MEDIA_LIMITS.maxVideoMB : MEDIA_LIMITS.maxImageMB;
  if (file.size > limitMB * MB) {
    return MESSAGES.media.tooLarge(file.name, isVideo ? "動画" : "画像", limitMB);
  }
  return null;
}

/** 選択済みのファイルに新しいファイルを足す。上限・形式・サイズを満たすものだけを残す */
export function addMediaFiles<T extends MediaFileLike>(
  current: T[],
  incoming: T[],
): { files: T[]; error: string | null } {
  let error: string | null = null;
  const accepted: T[] = [];

  for (const file of incoming) {
    const reason = validateMediaFile(file);
    if (reason) {
      error ??= reason;
      continue;
    }
    accepted.push(file);
  }

  const merged = [...current, ...accepted];
  if (merged.length > MEDIA_LIMITS.maxFiles) {
    error ??= MESSAGES.media.tooMany(MEDIA_LIMITS.maxFiles);
  }
  return { files: merged.slice(0, MEDIA_LIMITS.maxFiles), error };
}
