import { ACTIONS, SITE } from "@/lib/messages";
import { ButtonLink } from "../ui/button";

export function SiteFooter() {
  return (
    <footer className="mt-24 bg-primary text-primary-text">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-4 px-4 py-12 text-center">
        <p className="text-2xl font-bold">{SITE.closing}</p>
        <ButtonLink href="/new" variant="dark">
          {ACTIONS.post}
        </ButtonLink>
        <p className="text-xs">
          © {SITE.year} {SITE.name}
        </p>
      </div>
    </footer>
  );
}
