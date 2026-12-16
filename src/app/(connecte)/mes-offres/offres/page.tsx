"use client";

import Link from "next/link";
import { useState } from "react";
import Icone from "@/components/app/Icone";
import OffreCarte from "@/components/app/OffreCarte";
import ui from "@/components/delegueur/ui.module.css";
import styles from "./page.module.css";

const FILTRES: string[] = [
  "Web Design",
  "Java",
  "Marketing",
  "DevOps",
  "Developpement mobile",
  "Intelligence artificielle",
  "Datascience",
];

const COMPETENCES: string[] = [
  "Web Design",
  "Java",
  "Marketing",
  "DevOps",
  "Developpement mobile",
];

const DESCRIPTION =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ac augue ut adipiscing est magna turpis praesent volutpat volutpat. Amet, id eget aenean viverra a pulvinar. Eu varius sed ut libero ut bibendum…";

const OFFRES = [1, 2, 3, 4].map((id) => ({
  id,
  titre: "Conception de site web",
}));

export default function PageOffres() {
  const [recherche, setRecherche] = useState("");
  const [filtre, setFiltre] = useState("Web Design");
  const [deplie, setDeplie] = useState(false);

  const terme = recherche.trim().toLowerCase();
  const visibles = OFFRES.filter((offre) =>
    `${offre.titre} ${COMPETENCES.join(" ")}`.toLowerCase().includes(terme),
  );
  const fondre = !deplie && terme === "" && visibles.length > 3;

  return (
    <section className={styles.section}>
      <h1 className={styles.titre}>Faites vous remarquer dès le premier instant et prenez le devant</h1>

      <label className={styles.recherche}>
        <Icone nom="recherche" />
        <input
          type="search"
          value={recherche}
          onChange={(e) => setRecherche(e.target.value)}
          placeholder="Recherche votre offre"
          aria-label="Rechercher une offre"
          className={styles.champ}
        />
      </label>

      <div className={styles.filtres}>
        {FILTRES.map((nom) => (
          <button
            key={nom}
            type="button"
            onClick={() => setFiltre(nom)}
            className={`${styles.filtre} ${nom === filtre ? styles.filtreActif : ""}`}
          >
            {nom}
          </button>
        ))}
      </div>

      <div className={styles.liste}>
        {visibles.map((offre, index) => (
          <div
            key={offre.id}
            className={fondre && index === visibles.length - 1 ? styles.fondue : undefined}
          >
            <OffreCarte
              image="/images/offre-1.png"
              titre={offre.titre}
              description={DESCRIPTION}
              competences={COMPETENCES}
              budget="XOF 30000 - 60000"
              deadline="15 Janvier 2023"
              complement={{
                icone: "utilisateur",
                libelle: "Délégueur de tâche",
                valeur: "15 Janvier 2023",
              }}
              href="/offres/detail"
              actions={
                <>
                  <Link href="/offres/detail" className={`${ui.btnContour} ${styles.action}`}>
                    Voir plus
                  </Link>
                  <Link href="delegueur/quiz/intro" className={`${ui.btnPrimaire} ${styles.action}`}>
                    Postuler
                  </Link>
                </>
              }
            />
          </div>
        ))}
        {visibles.length === 0 && (
          <p className={styles.vide}>Aucune offre ne correspond à votre recherche.</p>
        )}
      </div>

      {fondre && (
        <button type="button" onClick={() => setDeplie(true)} className={styles.voirPlus}>
          Voir plus ...
        </button>
      )}
    </section>
  );
}