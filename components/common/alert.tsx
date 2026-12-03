import type { ReactNode } from "react";

export function Alert({ children }: { children: ReactNode }) {
  return (
    <p role="alert" className="rounded-2xl bg-danger-bg px-4 py-3 text-sm text-danger">
      {children}
    </p>
  );
}
