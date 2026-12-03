import { EmptyState } from "@/components/common/empty-state";
import { PageSection } from "@/components/common/page-section";
import { ButtonLink } from "@/components/ui/button";
import { ACTIONS, MESSAGES } from "@/lib/messages";

export default function NotFound() {
  return (
    <PageSection width="compact" spacing="empty">
      <EmptyState
        layout="page"
        icon="🗺️"
        title={MESSAGES.notFound.title}
        description={MESSAGES.notFound.description}
        action={<ButtonLink href="/">{ACTIONS.backToList}</ButtonLink>}
      />
    </PageSection>
  );
}
