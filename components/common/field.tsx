import type { ReactNode } from "react";

const labelClass = "text-sm font-bold tracking-wider text-main-700";

/** ラベル付きの入力欄。ヒントとエラー表示を持つ */
export function Field({
  label,
  hint,
  error,
  children,
}: {
  label: string;
  hint?: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <label className="flex flex-col gap-2">
      <span className={labelClass}>
        {label}
        {hint && <span className="font-normal"> · {hint}</span>}
      </span>
      {children}
      {error && (
        <span role="alert" className="text-sm text-danger">
          {error}
        </span>
      )}
    </label>
  );
}

/** ラジオなど複数の入力をまとめる欄 */
export function FieldGroup({ legend, children }: { legend: string; children: ReactNode }) {
  return (
    <fieldset className="flex flex-col gap-3">
      <legend className={`mb-1 ${labelClass}`}>{legend}</legend>
      <div className="flex flex-wrap gap-2">{children}</div>
    </fieldset>
  );
}

/** 入力欄に付ける見出しだけが必要なとき (内部に独自のコントロールを持つ欄) */
export function FieldLabel({
  id,
  hint,
  children,
}: {
  id: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <h2 id={id} className={labelClass}>
      {children}
      {hint && <span className="font-normal"> · {hint}</span>}
    </h2>
  );
}
