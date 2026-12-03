import { Panel } from "@/components/common/panel";
import { Text } from "@/components/common/typography";
import { IconBox } from "@/components/ui/icon-box";
import type { Recap } from "@/lib/types";

export function AuthorPanel({ recap }: { recap: Pick<Recap, "author" | "createdAt" | "likes"> }) {
  return (
    <Panel>
      <IconBox>{recap.author.emoji}</IconBox>
      <div>
        <Text tone="strong">{recap.author.name}</Text>
        <Text tone="caption">{recap.createdAt} に投稿</Text>
      </div>
      <span className="ml-auto text-sm text-main-body-lighter">♥ {recap.likes}</span>
    </Panel>
  );
}
