import type { CategoryId, MediaKind, Recap } from "./types";

export type CategoryFilter = CategoryId | "all";

export function filterByCategory(recaps: Recap[], filter: CategoryFilter): Recap[] {
  return filter === "all" ? recaps : recaps.filter((r) => r.category === filter);
}

/** 同じカテゴリの別の Recap を最大 limit 件返す */
export function pickRelated(recaps: Recap[], current: Recap, limit = 3): Recap[] {
  return recaps
    .filter((r) => r.id !== current.id && r.category === current.category)
    .slice(0, limit);
}

/** カード・詳細に表示する「APP · YEAR」の見出し */
export function formatRecapMeta(recap: Pick<Recap, "appName" | "year">): string {
  return `${recap.appName.toUpperCase()} · ${recap.year}`;
}

export function mediaKindOf(file: { type: string }): MediaKind {
  return file.type.startsWith("video/") ? "video" : "image";
}
