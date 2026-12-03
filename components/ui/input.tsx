import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

const fieldClass =
  "w-full rounded-2xl border border-main-200 bg-white px-4 py-3 text-base outline-none transition-shadow placeholder:text-placeholder focus:border-main-400 focus:shadow-md aria-[invalid=true]:border-danger";

export function Input(props: Omit<ComponentProps<"input">, "className">) {
  return <input className={fieldClass} {...props} />;
}

export function Textarea(props: Omit<ComponentProps<"textarea">, "className">) {
  return <textarea className={cn(fieldClass, "resize-none")} {...props} />;
}
