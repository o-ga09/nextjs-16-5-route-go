import { cva, type VariantProps } from "class-variance-authority";

const skeletonVariants = cva("animate-pulse bg-main-100", {
  variants: {
    shape: {
      media: "aspect-media rounded-4xl",
      badge: "h-6 w-20 rounded-full",
      title: "h-9 w-3/4 rounded-xl",
      body: "h-20 rounded-xl",
    },
  },
});

/** 読み込み中のプレースホルダー。装飾なので支援技術からは隠す */
export function Skeleton({ shape }: VariantProps<typeof skeletonVariants>) {
  return <div className={skeletonVariants({ shape })} aria-hidden />;
}
