import Link from "next/link";
import type { ComponentProps } from "react";

export function BackLink(props: Omit<ComponentProps<typeof Link>, "className">) {
  return (
    <Link
      className="mb-4 inline-flex min-h-11 items-center text-sm font-bold text-main-700 hover:text-main-body"
      {...props}
    >
      ← {props.children}
    </Link>
  );
}
