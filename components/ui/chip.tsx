import type { VariantProps } from "class-variance-authority";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { toneBadge } from "./tone";

type Tone = VariantProps<typeof toneBadge>["tone"];

const chipBase =
  "inline-flex h-11 items-center gap-1 rounded-full px-4 text-sm font-bold transition-all duration-200 ease-out active:scale-95";
const chipIdle = "bg-main-100 text-main-900 hover:bg-main-200";

type ChipProps = Omit<ComponentProps<"button">, "className" | "type" | "aria-pressed"> & {
  selected: boolean;
  tone?: Tone;
};

/** 絞り込みなどに使うトグル式のチップ */
export function Chip({ selected, tone, ...props }: ChipProps) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      className={cn(chipBase, selected ? toneBadge({ tone }) : chipIdle)}
      {...props}
    />
  );
}

type RadioChipProps = Omit<ComponentProps<"input">, "className" | "type" | "children"> & {
  selected: boolean;
  tone?: Tone;
  children: ReactNode;
};

/** ラジオボタンをチップ状に見せる。フォーム (react-hook-form の register) と組み合わせて使う */
export function RadioChip({ selected, tone, children, ...props }: RadioChipProps) {
  return (
    <label className="cursor-pointer">
      <input type="radio" className="peer sr-only" {...props} />
      <span
        className={cn(
          chipBase,
          "peer-focus-visible:ring-2 peer-focus-visible:ring-main-body peer-focus-visible:ring-offset-2",
          selected ? toneBadge({ tone }) : chipIdle,
        )}
      >
        {children}
      </span>
    </label>
  );
}

/** チップをまとめる fieldset。legend は視覚的に隠す */
export function ChipGroup({ legend, children }: { legend: string; children: ReactNode }) {
  return (
    <fieldset className="flex flex-wrap gap-2">
      <legend className="sr-only">{legend}</legend>
      {children}
    </fieldset>
  );
}
