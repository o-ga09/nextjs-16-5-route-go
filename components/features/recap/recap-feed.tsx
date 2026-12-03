"use client";

import { useState } from "react";
import { CardGrid, CardGridItem } from "@/components/common/card-grid";
import { EmptyState } from "@/components/common/empty-state";
import { Stack } from "@/components/common/stack";
import { Chip, ChipGroup } from "@/components/ui/chip";
import { CATEGORIES } from "@/lib/categories";
import { MESSAGES } from "@/lib/messages";
import { filterByCategory, type CategoryFilter } from "@/lib/recap";
import type { Recap } from "@/lib/types";
import { RecapCard } from "./recap-card";

export function RecapFeed({ recaps }: { recaps: Recap[] }) {
  const [filter, setFilter] = useState<CategoryFilter>("all");
  const visible = filterByCategory(recaps, filter);

  return (
    <Stack gap={6}>
      <ChipGroup legend="カテゴリで絞り込み">
        <Chip selected={filter === "all"} onClick={() => setFilter("all")}>
          すべて
        </Chip>
        {CATEGORIES.map((c) => (
          <Chip key={c.id} selected={filter === c.id} tone={c.tone} onClick={() => setFilter(c.id)}>
            <span aria-hidden>{c.emoji}</span> {c.label}
          </Chip>
        ))}
      </ChipGroup>

      {visible.length > 0 ? (
        <CardGrid>
          {visible.map((r) => (
            <CardGridItem key={r.id} animated>
              <RecapCard recap={r} />
            </CardGridItem>
          ))}
        </CardGrid>
      ) : (
        <EmptyState description={MESSAGES.empty.feed} />
      )}
    </Stack>
  );
}
