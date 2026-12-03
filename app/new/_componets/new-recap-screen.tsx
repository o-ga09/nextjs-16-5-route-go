import { PageSection } from "@/components/common/page-section";
import { SectionHeading } from "@/components/common/section-heading";
import { UploadForm } from "@/components/features/recap/upload-form";
import { ACTIONS } from "@/lib/messages";

export function NewRecapScreen() {
  return (
    <PageSection width="narrow" spacing="form">
      <SectionHeading
        as="h1"
        eyebrow="POST"
        title={ACTIONS.post}
        description="アプリが作ってくれた1年の Recap を、画像や動画で共有しましょう。"
      />
      <UploadForm />
    </PageSection>
  );
}
