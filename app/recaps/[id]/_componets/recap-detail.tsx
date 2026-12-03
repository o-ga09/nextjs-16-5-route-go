import { notFound } from "next/navigation";
import { CardGrid, CardGridItem } from "@/components/common/card-grid";
import { DetailGrid } from "@/components/common/detail-grid";
import { SubSection } from "@/components/common/page-section";
import { Stack } from "@/components/common/stack";
import { Heading, Text } from "@/components/common/typography";
import { AuthorPanel } from "@/components/features/recap/author-panel";
import { CategoryBadge } from "@/components/features/recap/category-badge";
import { MediaGallery } from "@/components/features/recap/media-gallery";
import { RecapCard } from "@/components/features/recap/recap-card";
import { ShareButton } from "@/components/features/recap/share-button";
import { getRecap, listRecaps } from "@/lib/api";
import { formatRecapMeta, pickRelated } from "@/lib/recap";

export async function RecapDetail({ params }: { params: PageProps<"/recaps/[id]">["params"] }) {
  const { id } = await params;
  const recap = await getRecap(id);
  if (!recap) notFound();

  const related = pickRelated(await listRecaps(), recap);

  return (
    <>
      <DetailGrid>
        <MediaGallery media={recap.media} />
        <Stack gap={5}>
          <div>
            <CategoryBadge category={recap.category} />
          </div>
          <Text tone="meta">{formatRecapMeta(recap)}</Text>
          <Heading as="h1">{recap.title}</Heading>
          <Text tone="lead">{recap.description}</Text>
          <AuthorPanel recap={recap} />
          <div>
            <ShareButton title={recap.title} />
          </div>
        </Stack>
      </DetailGrid>

      {related.length > 0 && (
        <SubSection labelledBy="related-title">
          <Stack gap={6}>
            <Heading id="related-title" size="lg">
              同じカテゴリの Recap
            </Heading>
            <CardGrid>
              {related.map((r) => (
                <CardGridItem key={r.id}>
                  <RecapCard recap={r} />
                </CardGridItem>
              ))}
            </CardGrid>
          </Stack>
        </SubSection>
      )}
    </>
  );
}
