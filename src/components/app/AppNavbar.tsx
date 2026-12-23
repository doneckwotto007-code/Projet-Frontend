import Link from "next/link";
import Icone from "@/components/app/Icone";
import styles from "./AppNavbar.module.css";

type Variante = "standard" | "tests";
type Lien = { label: string; href: string };

const LIENS: Record<Variante, Lien[]> = {
  standard: [
    { label: "Mes offres", href: "/mes-offres" },
    { label: "Trouver un postulant", href: "#" },
    { label: "Suivi de tâches", href: "#" },
    { label: "Historiques", href: "#" },
  ],
  tests: [
    { label: "Mes offres", href: "/mes-offres" },
    { label: "Mes tests", href: "#" },
    { label: "Suivi de tâches", href: "#" },
    { label: "Historiques", href: "#" },
  ],
};

type Props = { variante?: Variante; actif?: string };

export default function NavbarApp({ variante = "standard", actif = "Mes offres" }: Props) {
  return (
    <header className={styles.barre}>
      <div className={styles.interieur}>
        <div className={styles.gauche}>
          <Link href="/mes-offres" className={styles.logo}>
            TaskD
          </Link>
          <ul className={styles.liens}>
            {LIENS[variante].map((lien) => (
              <li key={lien.label}>
                <Link
                  href={lien.href}
                  className={`${styles.lien} ${lien.label === actif ? styles.actif : ""}`}
                >
                  {lien.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.droite}>
          <button type="button" className={styles.iconeBouton} aria-label="Messages">
            <Icone nom="message" taille={24} />
          </button>
          <button type="button" className={styles.iconeBouton} aria-label="Notifications">
            <Icone nom="cloche" taille={24} />
          </button>
          <span className={styles.avatar} />
        </div>
      </div>
    </header>
  );
}