import { cva } from "class-variance-authority";

/** バッジ・チップの配色。カテゴリのトーンと、汎用の ink / overlay を持つ */
export const toneBadge = cva("", {
  variants: {
    tone: {
      lime: "bg-primary text-primary-text",
      pink: "bg-pink text-white",
      teal: "bg-teal text-main-body",
      lavender: "bg-lavender text-main-body",
      blue: "bg-blue text-white",
      orange: "bg-orange text-main-body",
      ink: "bg-main-body text-white",
      overlay: "bg-main-body/70 text-white backdrop-blur",
    },
  },
  defaultVariants: { tone: "ink" },
});

/** メディアのプレースホルダー背景 */
export const toneGradient = cva("bg-gradient-to-br", {
  variants: {
    tone: {
      lime: "from-primary-bg to-primary-bg-darker",
      pink: "from-pink-bg to-pink/40",
      teal: "from-teal-bg to-teal/40",
      lavender: "from-lavender-bg to-lavender/50",
      blue: "from-blue-bg to-blue/40",
      orange: "from-orange-bg to-orange/40",
    },
  },
});
