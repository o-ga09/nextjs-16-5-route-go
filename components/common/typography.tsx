import { cva, type VariantProps } from "class-variance-authority";
import type { ReactNode } from "react";

const headingVariants = cva("font-bold", {
  variants: {
    size: {
      display: "text-4xl leading-tight sm:text-5xl",
      xl: "text-3xl leading-tight",
      lg: "text-2xl",
      card: "line-clamp-2 text-lg leading-snug",
    },
  },
  defaultVariants: { size: "xl" },
});

export function Heading({
  as: Tag = "h2",
  size,
  id,
  children,
}: VariantProps<typeof headingVariants> & {
  as?: "h1" | "h2" | "h3";
  id?: string;
  children: ReactNode;
}) {
  return (
    <Tag id={id} className={headingVariants({ size })}>
      {children}
    </Tag>
  );
}

const textVariants = cva("", {
  variants: {
    tone: {
      /** 「APP · 2026」のような小さな見出しラベル */
      meta: "text-xs font-bold tracking-wider text-main-600",
      /** 画面見出し上の英字ラベル */
      eyebrow: "text-xs font-bold tracking-wider text-pink",
      lead: "leading-relaxed text-main-body-lighter",
      muted: "text-main-body-lighter",
      caption: "text-xs text-main-600",
      strong: "font-bold",
    },
  },
  defaultVariants: { tone: "muted" },
});

export function Text({
  as: Tag = "p",
  tone,
  children,
}: VariantProps<typeof textVariants> & { as?: "p" | "span" | "div"; children: ReactNode }) {
  return <Tag className={textVariants({ tone })}>{children}</Tag>;
}
