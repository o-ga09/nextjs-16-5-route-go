import { cva, type VariantProps } from "class-variance-authority";
import type { ReactNode } from "react";

const pageSectionVariants = cva("mx-auto px-4", {
  variants: {
    width: {
      wide: "max-w-5xl",
      narrow: "max-w-2xl",
      compact: "max-w-md",
    },
    spacing: {
      page: "py-10",
      form: "py-12",
      feed: "pt-16",
      empty: "py-24",
    },
  },
  defaultVariants: { width: "wide", spacing: "page" },
});

/** PageSection の中で、前の内容と間を空けて続くブロック */
export function SubSection({ labelledBy, children }: { labelledBy?: string; children: ReactNode }) {
  return (
    <section className="mt-20" aria-labelledby={labelledBy}>
      {children}
    </section>
  );
}

/** ページ内の1区画。幅と余白を揃える */
export function PageSection({
  width,
  spacing,
  labelledBy,
  children,
}: VariantProps<typeof pageSectionVariants> & { labelledBy?: string; children: ReactNode }) {
  return (
    <section className={pageSectionVariants({ width, spacing })} aria-labelledby={labelledBy}>
      {children}
    </section>
  );
}
