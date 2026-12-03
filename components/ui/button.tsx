import { cva, type VariantProps } from "class-variance-authority";
import Link from "next/link";
import type { ComponentProps } from "react";

const buttonVariants = cva(
  "inline-flex items-center justify-center rounded-full font-bold transition-all duration-200 ease-out active:scale-95 disabled:cursor-not-allowed disabled:opacity-60",
  {
    variants: {
      variant: {
        primary: "bg-primary text-primary-text hover:bg-primary-dark active:bg-primary-darker",
        dark: "bg-main-body text-white hover:bg-main-900",
      },
      size: {
        md: "h-11 px-6 text-sm",
        lg: "h-12 px-8 text-base",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

type ButtonVariants = VariantProps<typeof buttonVariants>;

export function Button({
  variant,
  size,
  ...props
}: Omit<ComponentProps<"button">, "className"> & ButtonVariants) {
  return <button className={buttonVariants({ variant, size })} {...props} />;
}

export function ButtonLink({
  variant,
  size,
  ...props
}: Omit<ComponentProps<typeof Link>, "className"> & ButtonVariants) {
  return <Link className={buttonVariants({ variant, size })} {...props} />;
}
