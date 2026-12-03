import { TONE_CLASSES, getCategory } from "@/lib/categories";
import type { CategoryId } from "@/lib/types";

export function CategoryBadge({ category }: { category: CategoryId }) {
  const c = getCategory(category);
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-bold tracking-wider ${TONE_CLASSES[c.tone].badge}`}
    >
      <span aria-hidden>{c.emoji}</span>
      {c.label}
    </span>
  );
}
