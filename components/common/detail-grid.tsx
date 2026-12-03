import type { ReactNode } from "react";

/** 左にメディア、右に情報を置く詳細レイアウト。狭い幅では縦積みにする */
export function DetailGrid({ children }: { children: ReactNode }) {
  return <article className="grid gap-10 md:grid-cols-detail">{children}</article>;
}

/** 読み込み中用。DetailGrid と同じ骨格を保つ (article ではなく div) */
export function DetailGridPlaceholder({ children }: { children: ReactNode }) {
  return <div className="grid gap-10 md:grid-cols-detail">{children}</div>;
}
