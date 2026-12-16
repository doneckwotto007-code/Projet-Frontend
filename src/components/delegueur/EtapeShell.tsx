import type { ReactNode } from "react";
import Stepper from "@/components/delegueur/Stepper";
import styles from "./EtapeShell.module.css";

type Props = {
  titre: string;
  etape: 0 | 1 | 2 | 3;
  children: ReactNode;
};

export default function EtapeShell({ titre, etape, children }: Props) {
  return (
    <section className={styles.conteneur}>
      <h1 className={styles.titre}>{titre}</h1>
      <div className={styles.stepper}>
        <Stepper etape={etape} />
      </div>
      <div className={styles.contenu}>{children}</div>
    </section>
  );
}