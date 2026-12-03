import type { ReactNode } from "react";
import { Heading, Text } from "./typography";

type Props = {
  title: ReactNode;
  eyebrow?: string;
  description?: string;
  /** ページの主見出しなら h1 */
  as?: "h1" | "h2";
  size?: "xl" | "lg";
  id?: string;
};

/** セクションの見出し。英字ラベル・タイトル・説明をまとめて扱う */
export function SectionHeading({ title, eyebrow, description, as = "h2", size = "xl", id }: Props) {
  return (
    <div className="mb-8 flex flex-col gap-1">
      {eyebrow && <Text tone="eyebrow">{eyebrow}</Text>}
      <Heading as={as} size={size} id={id}>
        {title}
      </Heading>
      {description && <Text>{description}</Text>}
    </div>
  );
}
