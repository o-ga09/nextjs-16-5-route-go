import type { ReactNode } from "react";
import { Heading, Text } from "./typography";

type Props = {
  eyebrow: string;
  title: ReactNode;
  description: string;
  action: ReactNode;
};

export function Hero({ eyebrow, title, description, action }: Props) {
  return (
    <section className="bg-gradient-hero">
      <div className="mx-auto flex max-w-5xl flex-col items-start gap-5 px-4 py-16 sm:py-24">
        <span className="rounded-full bg-pink-bg px-3 py-1 text-xs font-bold tracking-wider text-pink-dark">
          {eyebrow}
        </span>
        <Heading as="h1" size="display">
          {title}
        </Heading>
        <div className="max-w-xl">
          <Text>{description}</Text>
        </div>
        {action}
      </div>
    </section>
  );
}
