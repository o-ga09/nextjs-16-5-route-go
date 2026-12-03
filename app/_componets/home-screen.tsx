import { Hero } from "@/components/common/hero";
import { PageSection } from "@/components/common/page-section";
import { SectionHeading } from "@/components/common/section-heading";
import { RecapFeed } from "@/components/features/recap/recap-feed";
import { ButtonLink } from "@/components/ui/button";
import { ACTIONS, SITE } from "@/lib/messages";
import type { Recap } from "@/lib/types";

export function HomeScreen({ recaps }: { recaps: Recap[] }) {
  return (
    <>
      <Hero
        eyebrow={`YEAR RECAP ${SITE.year}`}
        title={
          <>
            今年のRecapを、
            <br />
            みんなとシェアしよう。
          </>
        }
        description="音楽、フィットネス、読書、ゲーム、旅行。各アプリが作ってくれた1年の振り返りを、画像や動画で投稿して見せ合えるサイトです。"
        action={
          <ButtonLink href="/new" size="lg">
            {ACTIONS.post}
          </ButtonLink>
        }
      />
      <PageSection spacing="feed" labelledBy="feed-title">
        <SectionHeading id="feed-title" eyebrow="RECENT" title="みんなの Recap" />
        <RecapFeed recaps={recaps} />
      </PageSection>
    </>
  );
}
