import type { ReactNode } from "react";

/** 薄いグレー面でひとまとまりの情報を囲む */
export function Panel({ children }: { children: ReactNode }) {
  return <div className="flex items-center gap-3 rounded-3xl bg-main-50 p-4">{children}</div>;
}
