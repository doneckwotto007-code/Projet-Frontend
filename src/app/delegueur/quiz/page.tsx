"use client";

import Link from "next/link";
import { useState } from "react";
import ui from "@/components/delegueur/ui.module.css";
import EtapeShell from "@/components/delegueur/EtapeShell";
import styles from "./page.module.css";

type Reponse = { id: number; texte: string; correcte: boolean };
type Question = { id: number; enonce: string; reponses: Reponse[] };

let prochainId = 0;
const nouvelId = () => ++prochainId;

const reponseVide = (): Reponse => ({ id: nouvelId(), texte: "", correcte: false });

const questionVide = (): Question => ({
  id: nouvelId(),
  enonce: "",
  reponses: [reponseVide(), reponseVide(), reponseVide(), reponseVide()],
});

export default function PageTests() {
  const [questions, setQuestions] = useState<Question[]>(() => [questionVide()]);
  const [actif, setActif] = useState(0);

  const question = questions[actif];
  const valide = questions.every(
    (q) => q.enonce.trim() !== "" && q.reponses.some((r) => r.correcte),
  );

  function modifierQuestion(modif: (q: Question) => Question) {
    setQuestions((qs) => qs.map((q, i) => (i === actif ? modif(q) : q)));
  }

  function ajouterQuestion() {
    setQuestions((qs) => [...qs, questionVide()]);
    setActif(questions.length);
  }

  function supprimerQuestion(index: number) {
    if (questions.length === 1) return;
    setQuestions((qs) => qs.filter((_, i) => i !== index));
    setActif((a) => (index < a || a === questions.length - 1 ? Math.max(0, a - 1) : a));
  }

  function ajouterOption() {
    modifierQuestion((q) => ({ ...q, reponses: [...q.reponses, reponseVide()] }));
  }

  function changerTexte(id: number, texte: string) {
    modifierQuestion((q) => ({
      ...q,
      reponses: q.reponses.map((r) => (r.id === id ? { ...r, texte } : r)),
    }));
  }

  function basculerCorrecte(id: number) {
    modifierQuestion((q) => ({
      ...q,
      reponses: q.reponses.map((r) => (r.id === id ? { ...r, correcte: !r.correcte } : r)),
    }));
  }

  function supprimerReponse(id: number) {
    modifierQuestion((q) => ({ ...q, reponses: q.reponses.filter((r) => r.id !== id) }));
  }

  return (
    <EtapeShell
      titre="Jauger le niveau de vos futurs collaborateurs pour faire le bon choix !"
      etape={3}
    >
      <div className={styles.panneau}>
        <div className={styles.grille}>
          <aside className={styles.lateral}>
            <ul className={styles.listeQuestions}>
              {questions.map((q, index) => (
                <li key={q.id}>
                  <div
                    className={`${styles.questionLigne} ${
                      index === actif ? styles.questionActive : ""
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setActif(index)}
                      className={styles.questionBouton}
                    >
                      Question {index + 1}
                    </button>
                    {questions.length > 1 && (
                      <button
                        type="button"
                        onClick={() => supprimerQuestion(index)}
                        aria-label={`Supprimer la question ${index + 1}`}
                        className={styles.supprimerQuestion}
                      >
                        ✕
                      </button>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </aside>

          <div className={styles.principal}>
            <button type="button" onClick={ajouterQuestion} className={ui.btnContour}>
              ＋ Ajouter une Question
            </button>

            <div className={styles.editeur}>
              <div className={styles.enonceLigne}>
                <input
                  type="text"
                  value={question.enonce}
                  onChange={(e) =>
                    modifierQuestion((q) => ({ ...q, enonce: e.target.value }))
                  }
                  placeholder="Mettez votre question"
                  aria-label="Énoncé de la question"
                  className={ui.champ}
                />
                <button type="button" onClick={ajouterOption} className={styles.btnOption}>
                  ＋ Option
                </button>
              </div>

              <p className={styles.titreCorrect}>Correct</p>
              <ul className={styles.reponses}>
                {question.reponses.map((r, index) => (
                  <li key={r.id} className={styles.reponse}>
                    <input
                      type="checkbox"
                      checked={r.correcte}
                      onChange={() => basculerCorrecte(r.id)}
                      aria-label={`Réponse ${index + 1} correcte`}
                      className={styles.case}
                    />
                    <input
                      type="text"
                      value={r.texte}
                      onChange={(e) => changerTexte(r.id, e.target.value)}
                      placeholder={`Réponse ${index + 1}`}
                      className={ui.champ}
                    />
                    <button
                      type="button"
                      onClick={() => supprimerReponse(r.id)}
                      aria-label={`Supprimer la réponse ${index + 1}`}
                      className={styles.supprimerReponse}
                    >
                      ✕
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.pied}>
              <Link
                href="/"
                aria-disabled={!valide}
                onClick={(e) => {
                  if (!valide) e.preventDefault();
                }}
                className={`${ui.btnPrimaire} ${styles.terminer} ${
                  valide ? "" : styles.terminerInactif
                }`}
              >
                Terminer
              </Link>
              {!valide && (
                <p className={styles.aide}>
                  Chaque question doit avoir un énoncé et au moins une bonne réponse.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </EtapeShell>
  );
}