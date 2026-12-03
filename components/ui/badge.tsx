import type { VariantProps } from "class-variance-authority";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { toneBadge } from "./tone";

type Props = VariantProps<typeof toneBadge> & { children: ReactNode };

export function Badge({ tone, children }: Props) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-bold tracking-wider",
        toneBadge({ tone }),
      )}
    >
      {children}
    </span>
  );
}
