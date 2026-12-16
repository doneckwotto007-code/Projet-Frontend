import Link from "next/link";

// Provisoire : remplace par le logo exporté de Figma (public/images/logo.svg)
export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link
      href="/"
      className={`text-2xl font-bold italic ${light ? "text-white" : "text-primary"}`}
    >
      TaskD
    </Link>
  );
}