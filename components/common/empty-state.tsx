import { cva, type VariantProps } from "class-variance-authority";
import type { ReactNode } from "react";
import { Heading, Text } from "./typography";

const emptyStateVariants = cva("flex flex-col items-center gap-4 text-center", {
  variants: {
    layout: {
      /** 一覧の中に置く、面付きの控えめな表示 */
      panel: "rounded-3xl bg-main-50 px-4 py-16",
      /** ページ全体を使う表示 (404 / エラー) */
      page: "",
    },
  },
  defaultVariants: { layout: "panel" },
});

export function EmptyState({
  layout,
  icon,
  title,
  description,
  action,
}: VariantProps<typeof emptyStateVariants> & {
  icon?: string;
  title?: string;
  description: string;
  action?: ReactNode;
}) {
  return (
    <div className={emptyStateVariants({ layout })}>
      {icon && (
        <span className="text-6xl" aria-hidden>
          {icon}
        </span>
      )}
      {title && <Heading size="lg">{title}</Heading>}
      <Text>{description}</Text>
      {action}
    </div>
  );
}
