"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { KeyboardEvent } from "react";
import ui from "@/components/delegueur/ui.module.css";
import EtapeShell from "@/components/delegueur/EtapeShell";
import styles from "./page.module.css";

const SUGGESTIONS: string[] = [
  "Web Design",
  "Java",
  "Marketing",
  "DevOps",
  "Arduino",
  "IA",
  "Développement mobile",
];

const NIVEAUX: string[] = ["Débutant", "Intermédiaire", "Expert"];

export default function PageCompetences() {
  const [selection, setSelection] = useState<string[]>([]);
  const [saisie, setSaisie] = useState("");
  const [niveau, setNiveau] = useState("Expert");
  const [devise, setDevise] = useState("XOF");
  const [min, setMin] = useState("");
  const [max, setMax] = useState("");

  function basculer(competence: string) {
    setSelection((actuelle) =>
      actuelle.includes(competence)
        ? actuelle.filter((c) => c !== competence)
        : [...actuelle, competence],
    );
  }

  function surTouche(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key !== "Enter") return;
    e.preventDefault();
    const valeur = saisie.trim();
    if (valeur !== "" && !selection.includes(valeur)) {
      setSelection((actuelle) => [...actuelle, valeur]);
    }
    setSaisie("");
  }

  const plage = min !== "" && max !== "" ? `${devise} ${min} - ${max}` : "—";

  return (
    <EtapeShell titre="Trouvez le bon collaborateur qu'il vous faut !" etape={2}>
      <div className={`${ui.carte} ${ui.deuxColonnes}`}>
        <div className={styles.visuel}>
          <Image
            src="/images/competences.png"
            alt="Une professionnelle souriante, les bras croisés"
            fill
            priority
            className={styles.photo}
          />
        </div>

        <div className={styles.formulaire}>
          <div>
            <label htmlFor="saisie" className={ui.etiquette}>
              Compétences recherchées
            </label>
            <div className={styles.zoneCompetences}>
              {selection.map((c) => (
                <span key={c} className={styles.choisie}>
                  {c}
                  <button
                    type="button"
                    onClick={() => basculer(c)}
                    aria-label={`Retirer ${c}`}
                    className={styles.retirerChoisie}
                  >
                    ×
                  </button>
                </span>
              ))}
              <input
                id="saisie"
                type="text"
                value={saisie}
                onChange={(e) => setSaisie(e.target.value)}
                onKeyDown={surTouche}
                placeholder={selection.length === 0 ? "Tapez puis Entrée" : ""}
                className={styles.saisie}
              />
            </div>

            <div className={styles.suggestions}>
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => basculer(s)}
                  className={`${styles.pastille} ${
                    selection.includes(s) ? styles.pastilleChoisie : ""
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label htmlFor="niveau" className={ui.etiquette}>
              Niveau
            </label>
            <select
              id="niveau"
              value={niveau}
              onChange={(e) => setNiveau(e.target.value)}
              className={ui.champ}
            >
              {NIVEAUX.map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
          </div>

          <div>
            <p className={styles.titreBudget}>Budget alloué</p>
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
              <input
                type="number"
                min={0}
                aria-label="Budget minimum"
                placeholder="30000"
                value={min}
                onChange={(e) => setMin(e.target.value)}
                className={ui.champ}
              />
              <span>à</span>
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

          <div className={styles.plage}>
            <span className={styles.plageLabel}>Plage du budget</span>
            <span className={styles.plageValeur}>{plage}</span>
          </div>

          <div className={`${ui.boutons} ${styles.navigation}`}>
            <Link href="/delegueur/pieces-jointes" className={ui.btnContour}>
              Précédent
            </Link>
            <Link href="/delegueur/quiz" className={ui.btnPrimaire}>
              Suivant
            </Link>
          </div>
        </div>
      </div>
    </EtapeShell>
  );
}