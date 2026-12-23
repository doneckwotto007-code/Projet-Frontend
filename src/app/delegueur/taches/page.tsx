"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import type { FormEvent } from "react";
import ui from "@/components/delegueur/ui.module.css";
import EtapeShell from "@/components/delegueur/EtapeShell";
import styles from "./page.module.css";

export default function PageTache() {
  const router = useRouter();

  function soumettre(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    router.push("/delegueur/pieces-jointes");
  }

  return (
    <EtapeShell
      titre="Déchargez vous de vos tâches et confier les à des collaborateurs"
      etape={0}
    >
      <div className={`${ui.carte} ${ui.deuxColonnes}`}>
        <div className={styles.visuel}>
          <Image
            src="/images/tache.png"
            alt="Deux collaborateurs qui consultent un dossier"
            fill
            priority
            className={styles.photo}
          />
        </div>

        <form onSubmit={soumettre} className={styles.formulaire}>
          <div>
            <label htmlFor="titre" className={ui.etiquette}>
              Donnez un nom à la tâche
            </label>
            <input
              id="titre"
              type="text"
              required
              placeholder="Conception de site web"
              className={`${ui.champ} ${ui.champActif}`}
            />
          </div>

          <div>
            <label htmlFor="description" className={ui.etiquette}>
              Décrivez un peu plus la tâche à faire
            </label>
            <textarea
              id="description"
              rows={8}
              required
              placeholder="Lorem ipsum dolor sit amet, consectetur adipiscing elit."
              className={`${ui.champ} ${styles.zoneTexte}`}
            />
          </div>

          <div>
            <label htmlFor="deadline" className={ui.etiquette}>
              Deadline
            </label>
            <input id="deadline" type="date" required className={ui.champ} />
          </div>

          <button type="submit" className={`${ui.btnPrimaire} ${styles.bouton}`}>
            Suivant
          </button>
        </form>
      </div>
    </EtapeShell>
  );
}