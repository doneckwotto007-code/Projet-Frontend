"use client";

import { MedalIllustration } from "@/components/update/Illustrations";
import styles from "./page.module.css";

// TODO: remplacer par les vraies données (params, props ou API)
const client = "KAKPA Karis";
const offre = "Conception de site Web";

export default function SelectionPage() {
  const accepter = () => {
    // TODO: appel API pour accepter l'offre
  };

  const refuser = () => {
    // TODO: appel API pour refuser l'offre
  };

  return (
    <main className={styles.screen}>
      <section className={styles.card}>
        <div className={styles.illustration}>
          <MedalIllustration />
        </div>

        <h1 className={styles.title}>Félicitations</h1>
        <p className={styles.message}>
          Vous venez d’être sélectionné(e) par <strong>{client}</strong> pour
          l’offre <span className={styles.highlight}>{offre}</span>
        </p>

        <div className={styles.actions}>
          <button
            type="button"
            className={`${styles.button} ${styles.primary}`}
            onClick={accepter}
          >
            Accepter
          </button>
          <button
            type="button"
            className={`${styles.button} ${styles.outline}`}
            onClick={refuser}
          >
            Refuser
          </button>
        </div>
      </section>
    </main>
  );
}