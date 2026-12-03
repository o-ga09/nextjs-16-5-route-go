import { DetailGridPlaceholder } from "@/components/common/detail-grid";
import { Skeleton } from "@/components/common/skeleton";
import { Stack } from "@/components/common/stack";

export function RecapDetailSkeleton() {
  return (
    <DetailGridPlaceholder>
      <Skeleton shape="media" />
      <Stack>
        <Skeleton shape="badge" />
        <Skeleton shape="title" />
        <Skeleton shape="body" />
      </Stack>
    </DetailGridPlaceholder>
  );
}
