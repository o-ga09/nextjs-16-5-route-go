import { Badge } from "@/components/ui/badge";
import { getCategory } from "@/lib/categories";
import type { CategoryId } from "@/lib/types";

export function CategoryBadge({ category }: { category: CategoryId }) {
  const c = getCategory(category);
  return (
    <Badge tone={c.tone}>
      <span aria-hidden>{c.emoji}</span>
      {c.label}
    </Badge>
  );
}
