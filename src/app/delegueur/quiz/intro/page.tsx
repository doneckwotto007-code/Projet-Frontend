import Link from "next/link";
import { QuizIllustration } from "@/components/update/Illustrations";
import styles from "./page.module.css";

export default function QuizIntroPage() {
  return (
    <main className={styles.screen}>
      <section className={styles.card}>
        <div className={styles.illustration}>
          <QuizIllustration />
        </div>

        <h1 className={styles.title}>Quiz test</h1>
        <p className={styles.message}>
          Vous serez soumis à un petit test pour confirmer vos compétences.
        </p>

        <div className={styles.actions}>
          <Link
            href="/delegueur/quiz"
            className={`${styles.button} ${styles.primary}`}
          >
            OK
          </Link>
        </div>
      </section>
    </main>
  );
}