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
