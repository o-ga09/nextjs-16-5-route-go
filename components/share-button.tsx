"use client";

import { useState } from "react";

export function ShareButton({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);

  async function share() {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // 共有のキャンセルなど。何もしない
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={share}
        className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-bold text-primary-text transition-all duration-200 ease-out hover:bg-primary-dark active:scale-95 active:bg-primary-darker"
      >
        {copied ? "✓ リンクをコピーしました" : "🔗 この Recap を共有"}
      </button>
      <output className="sr-only">{copied ? "リンクをコピーしました" : ""}</output>
    </>
  );
}
