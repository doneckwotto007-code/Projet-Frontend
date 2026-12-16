import Link from "next/link";
import { MedalIllustration } from "@/components/update/Illustrations";
import styles from "./page.module.css";

export default function TacheCreeeSuccesPage() {
  return (
    <main className={styles.screen}>
      <section className={styles.card}>
        <div className={styles.illustration}>
          <MedalIllustration />
        </div>

        <h1 className={styles.title}>Félicitations</h1>
        <p className={styles.message}>
          Vous venez de créer une tâche. Continuez à optimiser votre travail en
          créant encore plus de tâches.
        </p>

        <div className={styles.actions}>
          <Link
            href="/creeeT"
            className={`${styles.button} ${styles.primary}`}
          >
            Ajouter une tâche
          </Link>
          <Link
            href="/delegueur/offre"
            className={`${styles.button} ${styles.secondary}`}
          >
            Ajouter une offre
          </Link>
          <Link
            href="/delegueur"
            className={`${styles.button} ${styles.outline}`}
          >
            Plus tard
          </Link>
        </div>
      </section>
    </main>
  );
}