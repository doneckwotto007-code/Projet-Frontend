import Link from "next/link";
import { Logo } from "@/components/ui/Logo";

const columns = [
  {
    title: "A propos",
    items: ["Qui sommes nous", "Ce que nous proposons", "Fonctionnement", "Nouveauté"],
  },
  {
    title: "Termes",
    items: [
      "Confidentialité et sécurité",
      "Conditions d’utilisations",
      "Informations supplémentaires",
      "Devis d’echange",
    ],
  },
  { title: "Partenaires", items: ["MTN", "Google", "Alibaba", "Amazone"] },
];

export function AppFooter() {
  return (
    <footer className="bg-[#00122b] text-white">
      <div className="mx-auto max-w-[1440px] px-6 py-12 lg:px-[75px]">
        <div className="grid gap-10 md:grid-cols-4">
          <div>
            <Logo light />
            <p className="mt-8 text-sm">Suivez nous sur:</p>
            {/* Provisoire : remplace par les icônes SVG de Figma */}
            <div className="mt-3 flex gap-3">
              {["f", "in", "t"].map((s) => (
                <span
                  key={s}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-sm font-bold text-[#00122b]"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="font-semibold">{col.title}</h3>
              <ul className="mt-5 space-y-3 text-sm text-gray-300">
                {col.items.map((item) => (
                  <li key={item}>
                    <Link href="#" className="hover:text-white">
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="mt-10 border-t border-white/20 pt-6 text-center text-sm text-gray-300">
          Student, Copyright 2022 - Tout droits réservés
        </p>
      </div>
    </footer>
  );
}