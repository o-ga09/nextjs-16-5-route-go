"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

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
      <Button onClick={share}>
        {copied ? "✓ リンクをコピーしました" : "🔗 この Recap を共有"}
      </Button>
      <output className="sr-only">{copied ? "リンクをコピーしました" : ""}</output>
    </>
  );
}
