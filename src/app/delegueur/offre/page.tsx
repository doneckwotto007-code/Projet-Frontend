"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import type { FormEvent } from "react";
import ui from "@/components/delegueur/ui.module.css";
import styles from "./page.module.css";

export default function PageOffre() {
  const router = useRouter();
  const [nom, setNom] = useState("");
  const [devise, setDevise] = useState("XOF");
  const [min, setMin] = useState("");
  const [max, setMax] = useState("");

  const budgetInvalide = min !== "" && max !== "" && Number(max) < Number(min);

  function soumettre(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (budgetInvalide) return;
    router.push("/delegueur/taches");
  }

  return (
    <div className={styles.fond}>
      <section className={styles.section}>
        <div className={styles.entete}>
          <h1 className={styles.titre}>Associez une ou plusieurs tâches</h1>
          <p className={styles.sousTitre}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Adipiscing at
            convallis justo, pellentesque aliquet.
          </p>
        </div>

        <div className={styles.grille}>
          <form onSubmit={soumettre} className={styles.formulaire}>
            <div>
              <label htmlFor="nom-offre" className={ui.etiquette}>
                Nom de l&apos;offre
              </label>
              <input
                id="nom-offre"
                type="text"
                required
                value={nom}
                onChange={(e) => setNom(e.target.value)}
                placeholder="Conception de site Web"
                className={`${ui.champ} ${ui.champActif}`}
              />
            </div>

            <div>
              <p className={styles.titreBudget}>Budget général</p>
              <div className={styles.budget}>
                <select
                  aria-label="Devise"
                  value={devise}
                  onChange={(e) => setDevise(e.target.value)}
                  className={ui.devise}
                >
                  <option value="XOF">XOF</option>
                  <option value="EUR">EUR</option>
                  <option value="USD">USD</option>
                </select>
                <div className={styles.champsBudget}>
                  <input
                    type="number"
                    min={0}
                    aria-label="Budget minimum"
                    placeholder="30000"
                    value={min}
                    onChange={(e) => setMin(e.target.value)}
                    className={ui.champ}
                  />
                  <input
                    type="number"
                    min={0}
                    aria-label="Budget maximum"
                    placeholder="60000"
                    value={max}
                    onChange={(e) => setMax(e.target.value)}
                    className={ui.champ}
                  />
                </div>
              </div>
              {budgetInvalide && (
                <p className={styles.erreur}>
                  Le maximum doit être supérieur ou égal au minimum.
                </p>
              )}
            </div>

            <div className={styles.action}>
              <button type="submit" disabled={budgetInvalide} className={ui.btnPrimaire}>
                Ajouter une tâche
              </button>
            </div>
          </form>

          <Image
            src="/images/offre.png"
            alt="Personnage assis à un bureau qui lève la main"
            width={640}
            height={560}
            className={styles.illustration}
          />
        </div>
      </section>
    </div>
  );
}