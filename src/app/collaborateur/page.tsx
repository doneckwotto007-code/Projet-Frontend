import Link from "next/link";
import { CheckIllustration } from "@/components/update/Illustrations";
import styles from "./page.module.css";

export default function CollaborateurAjoutePage() {
  return (
    <main className={styles.screen}>
      <section className={styles.card}>
        <div className={styles.illustration}>
          <CheckIllustration />
        </div>

        <h1 className={styles.title}>Félicitations</h1>
        <p className={styles.message}>
          Vous venez d’ajouter un collaborateur à votre niche de travail.
        </p>

        <div className={styles.actions}>
          <Link
            href="/collaborateur"
            className={`${styles.button} ${styles.primary}`}
          >
            OK
          </Link>
        </div>
      </section>
    </main>
  );
}