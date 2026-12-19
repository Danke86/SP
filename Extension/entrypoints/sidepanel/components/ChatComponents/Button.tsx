import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";

type Variant = "primary" | "secondary";

type ButtonProps = {
  variant?: Variant;
} & ComponentProps<"button">;

export function Button({
  variant = "primary",
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      className={twMerge(
        "transition-colors rounded px-2 py-1 disabled:opacity-30 disabled:cursor-not-allowed",
        getVariantStyles(variant),
        className,
      )}
    ></button>
  );
}

function getVariantStyles(variant: Variant) {
  switch (variant) {
    case "primary":
      return "bg-emerald-700 hover:bg-emerald-400";
    case "secondary":
      return "bg-zinc-700 hover:bg-zinc-600 text-zinc-400";
    default:
      throw new Error(`Invalid variant: ${variant satisfies never}`);
  }
}
