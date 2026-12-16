import Link from "next/link";
import type { ComponentProps } from "react";

type Variant = "primary" | "outline" | "outline-light";

const variants: Record<Variant, string> = {
  primary: "bg-primary text-white hover:bg-primary-dark",
  outline: "border border-ink text-ink hover:bg-gray-50",
  // Pour les fonds sombres (hero)
  "outline-light": "border border-white text-white hover:bg-white/10",
};

type ButtonProps = {
  variant?: Variant;
  href?: string;
} & ComponentProps<"button">;

export function Button({
  variant = "primary",
  href,
  className = "",
  children,
  ...rest
}: ButtonProps) {
  const classes = `inline-flex items-center justify-center rounded-md px-5 py-2.5 text-sm font-medium transition-colors ${variants[variant]} ${className}`;

  // Avec href → lien Next.js ; sans href → vrai <button> (formulaires)
  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }
  return (
    <button className={classes} {...rest}>
      {children}
    </button>
  );
}