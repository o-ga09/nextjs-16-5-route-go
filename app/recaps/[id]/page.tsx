import type { Metadata } from "next";
import { Suspense } from "react";
import { BackLink } from "@/components/common/back-link";
import { PageSection } from "@/components/common/page-section";
import { RecapDetailSkeleton } from "@/components/features/recap/recap-detail-skeleton";
import { getRecap, listRecaps } from "@/lib/api";
import { ACTIONS, SITE } from "@/lib/messages";
import { RecapDetail } from "./_componets/recap-detail";

export async function generateStaticParams() {
  const recaps = await listRecaps();
  return recaps.map((r) => ({ id: r.id }));
}

export async function generateMetadata(props: PageProps<"/recaps/[id]">): Promise<Metadata> {
  const { id } = await props.params;
  const recap = await getRecap(id);
  if (!recap) return {};
  return { title: `${recap.title} | ${SITE.name}`, description: recap.description };
}

export default function RecapPage(props: PageProps<"/recaps/[id]">) {
  return (
    <PageSection>
      <BackLink href="/">{ACTIONS.backToList}</BackLink>
      {/* params は実行時データなので Suspense で包み、静的シェルを即時表示する */}
      <Suspense fallback={<RecapDetailSkeleton />}>
        <RecapDetail params={props.params} />
      </Suspense>
    </PageSection>
  );
}
