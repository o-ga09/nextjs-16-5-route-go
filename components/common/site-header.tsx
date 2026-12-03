import Link from "next/link";
import { ACTIONS, SITE } from "@/lib/messages";
import { IconBox } from "../ui/icon-box";
import { ButtonLink } from "../ui/button";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-10 border-b border-main-100 bg-white/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2 text-lg font-bold">
          <IconBox size="sm">🎁</IconBox>
          {SITE.name}
        </Link>
        <ButtonLink href="/new" variant="dark">
          {ACTIONS.postShort}
        </ButtonLink>
      </div>
    </header>
  );
}
