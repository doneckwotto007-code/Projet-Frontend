"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./Stepper.module.css";

const ETAPES = [
  { label: "Tâches", href: "/delegueur/taches" },
  { label: "Pièces jointes", href: "/delegueur/pieces-jointes" },
  { label: "Compétences", href: "/delegueur/competences" },
  { label: "Tests", href: "/delegueur/quiz" },
];

export function Stepper() {
  const pathname = usePathname();
  const indexActif = ETAPES.findIndex((e) => pathname.startsWith(e.href));

  return (
    <nav aria-label="Étapes de la tâche" className={styles.nav}>
      <ul className={styles.liste}>
        {ETAPES.map((etape, i) => {
          const actif = i === indexActif;
          const fait = indexActif !== -1 && i < indexActif;
          const classes = [styles.lien, actif && styles.actif, fait && styles.fait]
            .filter(Boolean)
            .join(" ");

          return (
            <li key={etape.href}>
              <Link
                href={etape.href}
                aria-current={actif ? "page" : undefined}
                className={classes}
              >
                {actif && <span className={styles.puce} aria-hidden="true" />}
                {fait && <span aria-hidden="true">✓</span>}
                {etape.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export default Stepper;