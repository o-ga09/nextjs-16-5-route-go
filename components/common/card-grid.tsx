import { cva, type VariantProps } from "class-variance-authority";
import type { ReactNode } from "react";

export function CardGrid({ children }: { children: ReactNode }) {
  return <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">{children}</ul>;
}

const cardGridItemVariants = cva("", {
  variants: { animated: { true: "animate-fade-in-up" } },
});

export function CardGridItem({
  animated,
  children,
}: VariantProps<typeof cardGridItemVariants> & { children: ReactNode }) {
  return <li className={cardGridItemVariants({ animated })}>{children}</li>;
}
