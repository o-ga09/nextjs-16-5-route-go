import { cva, type VariantProps } from "class-variance-authority";
import type { ReactNode } from "react";

const iconBoxVariants = cva("flex shrink-0 items-center justify-center rounded-icon bg-primary", {
  variants: {
    size: {
      sm: "h-9 w-9 text-base",
      md: "h-11 w-11 text-xl",
    },
  },
  defaultVariants: { size: "md" },
});

/** ライムの squircle に絵文字を載せる、ブランドのアイコンコンテナ */
export function IconBox({
  size,
  children,
}: VariantProps<typeof iconBoxVariants> & { children: ReactNode }) {
  return (
    <span className={iconBoxVariants({ size })} aria-hidden>
      {children}
    </span>
  );
}
