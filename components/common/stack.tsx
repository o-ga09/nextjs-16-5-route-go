import { cva, type VariantProps } from "class-variance-authority";
import type { ReactNode } from "react";

const stackVariants = cva("flex", {
  variants: {
    direction: {
      column: "flex-col",
      row: "flex-row items-center",
    },
    gap: {
      1: "gap-1",
      2: "gap-2",
      3: "gap-3",
      4: "gap-4",
      5: "gap-5",
      6: "gap-6",
      8: "gap-8",
    },
    align: {
      stretch: "",
      center: "items-center text-center",
    },
  },
  defaultVariants: { direction: "column", gap: 4, align: "stretch" },
});

/** 子要素を縦(または横)に並べるレイアウト部品 */
export function Stack({
  direction,
  gap,
  align,
  children,
}: VariantProps<typeof stackVariants> & { children: ReactNode }) {
  return <div className={stackVariants({ direction, gap, align })}>{children}</div>;
}
