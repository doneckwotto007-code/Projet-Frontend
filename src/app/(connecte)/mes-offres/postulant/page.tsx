"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import BlocAvis from "@/components/app/BlocAvis";
import Icone from "@/components/app/Icone";
import type { NomIcone } from "@/components/app/Icone";
import ui from "@/components/delegueur/ui.module.css";
import styles from "./page.module.css";

const SCORE = 65;

type Statistique = { nombre: number; libelle: string; icone: NomIcone; couleur: string };
type Parcours = { titre: string; detail: string; periode: string };

const STATS: Statistique[] = [
  { nombre: 45, libelle: "Tâches réalisées", icone: "coche", couleur: "vert" },
  { nombre: 45, libelle: "Recommandations", icone: "trophee", couleur: "jaune" },
  { nombre: 45, libelle: "Heures de travail", icone: "horloge", couleur: "orange" },
];

const PERIODE = "Septembre 2017 - Aujourdhui";

const EXPERIENCES: Parcours[] = [
  { titre: "JFRH Enterprise", detail: "Expert en cybersécurité", periode: PERIODE },
  { titre: "JFRH Enterprise", detail: "Expert en cybersécurité", periode: PERIODE },
  { titre: "JFRH Enterprise", detail: "Expert en cybersécurité", periode: PERIODE },
];

const FORMATIONS: Parcours[] = [
  {
    titre: "Ecole polytechnique d'abomey Calavi",
    detail: "Diplome d'ingenieur informatique",
    periode: PERIODE,
  },
  { titre: "Ecole secondaire les rois", detail: "Obtention du Baccalaureat", periode: PERIODE },
  { titre: "JFRH Enterprise", detail: "Expert en cybersécurité", periode: PERIODE },
];

function Chronologie({ elements }: { elements: Parcours[] }) {
  return (
    <ul className={styles.chrono}>
      {elements.map((e, index) => (
        <li key={`${e.titre}-${index}`}>
          <p className={styles.etapeTitre}>{e.titre}</p>
          <p className={styles.etapeDetail}>{e.detail}</p>
          <p className={styles.etapePeriode}>{e.periode}</p>
        </li>
      ))}
    </ul>
  );
}

export default function PageProfilPostulant() {
  const [decision, setDecision] = useState<"" | "accepte" | "refuse">("");

  return (
    <div className={styles.page}>
      <Link href="/mes-offres/detail" className={styles.retour}>
        <Icone nom="fleche" taille={22} />
        Retour
      </Link>

      <section className={styles.entete}>
        <div className={styles.haut}>
          <div className={styles.identite}>
            <Image
              src="/images/postulant.png"
              alt="Portrait de HESSANON Jim"
              width={164}
              height={164}
              className={styles.avatar}
            />
            <div>
              <h1 className={styles.nom}>
                HESSANON <span>Jim</span>
              </h1>
              <ul className={styles.contacts}>
                <li className={styles.contact}>
                  <Icone nom="sac" taille={22} className={styles.contactIcone} />
                  Expert en cybersécurité
                </li>
                <li className={styles.contact}>
                  <Icone nom="mail" taille={22} className={styles.contactIcone} />
                  Jimhessanon@gmail.com
                </li>
                <li className={styles.contact}>
                  <Icone nom="telephone" taille={22} className={styles.contactIcone} />
                  +229 61000000
                </li>
              </ul>
            </div>
          </div>

          <div
            className={styles.anneau}
            style={{
              background: `conic-gradient(var(--bleu) 0 ${SCORE}%, #fbbf24 ${SCORE}% 100%)`,
            }}
          >
            <div className={styles.anneauCentre}>
              <span className={styles.anneauNombre}>{SCORE}%</span>
              <span className={styles.anneauLibelle}>quiz</span>
            </div>
          </div>
        </div>

        <div className={styles.actions}>
          <button type="button" onClick={() => setDecision("accepte")} className={ui.btnPrimaire}>
            Accepter
          </button>
          <button type="button" className={styles.sombre}>
            Nouveau quiz
          </button>
          <button type="button" onClick={() => setDecision("refuse")} className={ui.btnContour}>
            Refuser
          </button>
        </div>
        {decision && (
          <p className={styles.decision}>
            {decision === "accepte"
              ? "Vous avez accepté ce postulant."
              : "Vous avez refusé ce postulant."}
          </p>
        )}

        <div className={styles.stats}>
          {STATS.map((s) => (
            <div key={s.libelle} className={`${styles.stat} ${styles[s.couleur]}`}>
              <span className={styles.statRond}>
                <Icone nom={s.icone} taille={28} />
              </span>
              <div>
                <p className={styles.statNombre}>{s.nombre}</p>
                <p className={styles.statLibelle}>{s.libelle}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className={styles.colonnes}>
        <BlocAvis titre="Notes et avis" />

        <section className={styles.portfolio}>
          <div className={styles.portfolioEntete}>
            <h2 className={styles.portfolioTitre}>Portfolio</h2>
            <button type="button" className={ui.btnContour}>
              Télécharger CV
            </button>
          </div>
          <div className={styles.portfolioCorps}>
            <h3 className={styles.rubrique}>EXPERIENCES PROFESSIONELLE</h3>
            <Chronologie elements={EXPERIENCES} />
            <h3 className={styles.rubrique}>FORMATION ACADEMIQUE</h3>
            <Chronologie elements={FORMATIONS} />
          </div>
        </section>
      </div>
    </div>
  );
}