"use client";

import { EmptyState } from "@/components/common/empty-state";
import { PageSection } from "@/components/common/page-section";
import { Button } from "@/components/ui/button";
import { MESSAGES } from "@/lib/messages";

export default function ErrorPage({ retry }: { retry: () => void }) {
  return (
    <PageSection width="compact" spacing="empty">
      <EmptyState
        layout="page"
        icon="😢"
        title={MESSAGES.error.title}
        description={MESSAGES.error.description}
        action={<Button onClick={() => retry()}>{MESSAGES.error.retry}</Button>}
      />
    </PageSection>
  );
}
