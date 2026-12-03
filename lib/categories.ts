import type { CategoryId, Tone } from "./types";

export const CATEGORIES: { id: CategoryId; label: string; emoji: string; tone: Tone }[] = [
  { id: "music", label: "音楽", emoji: "🎧", tone: "pink" },
  { id: "fitness", label: "フィットネス", emoji: "🏃", tone: "teal" },
  { id: "reading", label: "読書", emoji: "📚", tone: "lavender" },
  { id: "game", label: "ゲーム", emoji: "🎮", tone: "blue" },
  { id: "travel", label: "旅行", emoji: "✈️", tone: "lime" },
  { id: "other", label: "その他", emoji: "✨", tone: "orange" },
];

export function getCategory(id: CategoryId) {
  return CATEGORIES.find((c) => c.id === id) ?? CATEGORIES[CATEGORIES.length - 1];
}

/** Tailwind は動的クラス名を検出できないため、完全な文字列で列挙する */
export const TONE_CLASSES: Record<
  Tone,
  { gradient: string; badge: string; soft: string; solid: string }
> = {
  lime: {
    gradient: "from-primary-bg to-primary-bg-darker",
    badge: "bg-primary text-primary-text",
    soft: "bg-primary-bg text-primary-text",
    solid: "bg-primary",
  },
  pink: {
    gradient: "from-pink-bg to-pink/40",
    badge: "bg-pink text-white",
    soft: "bg-pink-bg text-pink-dark",
    solid: "bg-pink",
  },
  teal: {
    gradient: "from-teal-bg to-teal/40",
    badge: "bg-teal text-main-body",
    soft: "bg-teal-bg text-teal-dark",
    solid: "bg-teal",
  },
  lavender: {
    gradient: "from-lavender-bg to-lavender/50",
    badge: "bg-lavender text-main-body",
    soft: "bg-lavender-bg text-lavender-dark",
    solid: "bg-lavender",
  },
  blue: {
    gradient: "from-blue-bg to-blue/40",
    badge: "bg-blue text-white",
    soft: "bg-blue-bg text-link-text",
    solid: "bg-blue",
  },
  orange: {
    gradient: "from-orange-bg to-orange/40",
    badge: "bg-orange text-main-body",
    soft: "bg-orange-bg text-orange",
    solid: "bg-orange",
  },
};
