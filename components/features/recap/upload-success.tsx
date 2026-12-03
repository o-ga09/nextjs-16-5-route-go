import { EmptyState } from "@/components/common/empty-state";
import { ButtonLink } from "@/components/ui/button";

export function UploadSuccess() {
  return (
    <div className="animate-fade-in-up rounded-4xl bg-primary-bg p-10">
      <EmptyState
        layout="page"
        icon="🎉"
        title="投稿しました！"
        description="あなたの Recap がみんなに届きます。"
        action={
          <ButtonLink href="/" variant="dark">
            Recap 一覧へ
          </ButtonLink>
        }
      />
    </div>
  );
}
