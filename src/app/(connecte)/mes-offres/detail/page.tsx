"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import Icone from "@/components/app/Icone";
import Pastilles from "@/components/app/Pastilles";
import ui from "@/components/delegueur/ui.module.css";
import styles from "./page.module.css";

type Postulant = { id: number; nom: string; photo: string; score: number };

const COMPETENCES: string[] = [
  "Web Design",
  "Java",
  "Marketing",
  "DevOps",
  "Developpement mobile",
];

const TACHES: string[] = ["Back-End Developer", "Maintenance DevOps", "Front-End Developer"];

const DESCRIPTION_LONGUE =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ac augue ut adipiscing est magna turpis praesent volutpat volutpat. Amet, id eget aenean viverra a pulvinar. Eu varius sed ut libero ut bibendumLorem ipsum dolor sit amet, consectetur adipiscing elit. Ac augue ut adipiscing est magna turpis praesent volutpat volutpat. Amet, id eget aenean viverra a pulvinar. Eu varius sed ut libero ut bibendum";

const DESCRIPTION_COURTE =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ac augue ut adipiscing est magna turpis praesent volutpat volutpat. Amet, id eget aenean viverra a pulvinar. Eu varius sed ut libero ut bibendum…";

const DESCRIPTION_POSTULANT =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ac augue ut adipiscing est magna turpis praesent volutpat volutpat. Amet, id eget aenean viverra a pulvinar.";

const POSTULANTS: Postulant[] = [
  { id: 1, nom: "DASILVA Elene", photo: "/images/partenaire-1.png", score: 65 },
  { id: 2, nom: "DOMINGO Fulgence", photo: "/images/partenaire-2.png", score: 45 },
  { id: 3, nom: "AZIFAN Rose", photo: "/images/partenaire-3.png", score: 15 },
  { id: 4, nom: "TAKO Bernice", photo: "/images/partenaire-4.png", score: 65 },
  { id: 5, nom: "HESSANON Jim", photo: "/images/partenaire-5.png", score: 65 },
  { id: 6, nom: "DASILVA Elene", photo: "/images/partenaire-6.png", score: 65 },
];

function couleurScore(score: number): string {
  if (score >= 60) return "#16a34a";
  if (score >= 40) return "#facc15";
  return "#ef4444";
}

export default function PageDetailOffre() {
  const [onglet, setOnglet] = useState(0);
  const [recherche, setRecherche] = useState("");

  const terme = recherche.trim().toLowerCase();
  const postulants = POSTULANTS.filter((p) => p.nom.toLowerCase().includes(terme));

  return (
    <div className={styles.page}>
      <div className={`${styles.etroit} ${styles.barreHaute}`}>
        <label className={styles.recherche}>
          <Icone nom="recherche" />
          <input
            type="search"
            value={recherche}
            onChange={(e) => setRecherche(e.target.value)}
            placeholder="Recherche votre offre"
            aria-label="Rechercher un postulant"
            className={styles.champ}
          />
        </label>
        <Link href="/delegueur/taches" className={ui.btnPrimaire}>
          Ajouter une tâche
        </Link>
      </div>

      <article className={styles.offre}>
        <Image
          src="/images/offre-1.png"
          alt=""
          width={98}
          height={87}
          className={styles.vignette}
        />
        <div className={styles.offreCorps}>
          <h1 className={styles.titreOffre}>Conception de site web</h1>
          <p className={styles.texte}>{DESCRIPTION_LONGUE}</p>
          <div className={styles.infos}>
            <div>
              <p className={styles.libelle}>
                <Icone nom="horloge" />
                Deadline de la tâche
              </p>
              <p className={styles.valeur}>15 Janvier 2023</p>
            </div>
            <div className={styles.vert}>
              <p className={styles.libelle}>
                <Icone nom="sac" />
                tâches disponibles:
              </p>
              <p className={styles.valeur}>03</p>
            </div>
          </div>
        </div>
        <div className={styles.offreCote}>
          <p className={styles.budgetGrand}>
            <Icone nom="signet" taille={22} />
            EUR 30000 - 60000
          </p>
          <Pastilles elements={COMPETENCES} />
        </div>
        <button type="button" className={styles.menu} aria-label="Options de l'offre">
          ···
        </button>
      </article>

      <div className={styles.etroit}>
        <div className={styles.onglets} role="tablist">
          {TACHES.map((nom, index) => (
            <button
              key={nom}
              type="button"
              role="tab"
              aria-selected={index === onglet}
              onClick={() => setOnglet(index)}
              className={`${styles.onglet} ${index === onglet ? styles.ongletActif : ""}`}
            >
              <Icone nom="sac" />
              {nom}
            </button>
          ))}
        </div>

        <article className={styles.tache}>
          <Image
            src="/images/developpeur-backend.png"
            alt=""
            width={98}
            height={87}
            className={styles.vignette}
          />
          <div>
            <h2 className={styles.titreTache}>{TACHES[onglet]}</h2>
            <p className={styles.texte}>{DESCRIPTION_COURTE}</p>
            <Pastilles elements={COMPETENCES} variante="contour" />
          </div>
          <div className={styles.tacheCote}>
            <p className={styles.budget}>
              <Icone nom="signet" taille={20} />
              XOF 30000 - 60000
            </p>
            <div>
              <p className={styles.libelle}>
                <Icone nom="horloge" />
                Deadline de tâche
              </p>
              <p className={styles.valeur}>15 Janvier 2023</p>
            </div>
          </div>
          <button type="button" className={styles.menu} aria-label="Options de la tâche">
            ···
          </button>
        </article>

        <div className={styles.grille}>
          {postulants.map((p) => (
            <article key={p.id} className={styles.postulant}>
              <Image src={p.photo} alt="" width={98} height={87} className={styles.photo} />
              <div className={styles.postulantCorps}>
                <div className={styles.postulantEntete}>
                  <h3 className={styles.nom}>{p.nom}</h3>
                  <span
                    className={styles.score}
                    style={{
                      background: `conic-gradient(${couleurScore(p.score)} ${p.score * 3.6}deg, #e5e7eb 0)`,
                    }}
                  >
                    <span className={styles.scoreCentre}>{p.score}</span>
                  </span>
                </div>
                <p className={styles.metier}>
                  <Icone nom="utilisateur" taille={16} />
                  Expert en cybersécurité
                </p>
                <p className={styles.note}>
                  <Icone nom="etoile" plein taille={18} className={styles.etoile} />
                  <span className={styles.noteValeur}>4.0</span>
                  (54 avis)
                </p>
                <p className={styles.texte}>{DESCRIPTION_POSTULANT}</p>
                <Link
                  href="/mes-offres/postulant"
                  className={`${ui.btnContour} ${styles.voirPlus}`}
                >
                  Voir plus
                </Link>
              </div>
            </article>
          ))}
          {postulants.length === 0 && (
            <p className={styles.vide}>Aucun postulant ne correspond à votre recherche.</p>
          )}
        </div>
      </div>
    </div>
  );
}