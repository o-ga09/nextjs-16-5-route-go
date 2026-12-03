"use client";

import { useState } from "react";
import { CATEGORIES, TONE_CLASSES } from "@/lib/categories";
import type { CategoryId, Recap } from "@/lib/types";
import { RecapCard } from "./recap-card";

export function RecapFeed({ recaps }: { recaps: Recap[] }) {
  const [category, setCategory] = useState<CategoryId | "all">("all");
  const visible = category === "all" ? recaps : recaps.filter((r) => r.category === category);

  return (
    <div className="flex flex-col gap-6">
      <fieldset className="flex flex-wrap gap-2">
        <legend className="sr-only">カテゴリで絞り込み</legend>
        <FilterChip active={category === "all"} onClick={() => setCategory("all")}>
          すべて
        </FilterChip>
        {CATEGORIES.map((c) => (
          <FilterChip
            key={c.id}
            active={category === c.id}
            activeClass={TONE_CLASSES[c.tone].badge}
            onClick={() => setCategory(c.id)}
          >
            <span aria-hidden>{c.emoji}</span> {c.label}
          </FilterChip>
        ))}
      </fieldset>

      {visible.length > 0 ? (
        <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((r) => (
            <li key={r.id} className="animate-fade-in-up">
              <RecapCard recap={r} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="rounded-3xl bg-main-50 py-16 text-center text-main-body-lighter">
          このカテゴリの Recap はまだありません。最初の1件を投稿しませんか？
        </p>
      )}
    </div>
  );
}

function FilterChip({
  active,
  activeClass = "bg-main-body text-white",
  onClick,
  children,
}: {
  active: boolean;
  activeClass?: string;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`h-10 rounded-full px-4 text-sm font-bold transition-all duration-200 ease-out active:scale-95 ${
        active ? activeClass : "bg-main-100 text-main-900 hover:bg-main-200"
      }`}
    >
      {children}
    </button>
  );
}
