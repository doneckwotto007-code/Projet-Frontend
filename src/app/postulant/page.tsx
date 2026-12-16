
"use client";

import { useState } from "react";
import styles from "./page.module.css";

type Candidat = {
  id: number;
  nom: string;
  prenom: string;
  metier: string;
  note: string;
  score: number;
  description: string;
  initiales: string;
  couleur: string;
};

const candidats: Candidat[] = [
  {
    id: 1,
    nom: "DASILVA",
    prenom: "Elene",
    metier: "Expert en cybersécurité",
    note: "4.0",
    score: 65,
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ac augue ut adipiscing est magna turpis praesent volutpat. Amet, id eget aenean viverra a pulvinar.",
    initiales: "DE",
    couleur: "rose",
  },
  {
    id: 2,
    nom: "DOMINGO",
    prenom: "Fulgence",
    metier: "Expert en cybersécurité",
    note: "4.0",
    score: 45,
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ac augue ut adipiscing est magna turpis praesent volutpat. Amet, id eget aenean viverra a pulvinar.",
    initiales: "DF",
    couleur: "bleu",
  },
  {
    id: 3,
    nom: "AZIFAN",
    prenom: "Rose",
    metier: "Expert en cybersécurité",
    note: "4.0",
    score: 15,
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ac augue ut adipiscing est magna turpis praesent volutpat. Amet, id eget aenean viverra a pulvinar.",
    initiales: "AR",
    couleur: "violet",
  },
  {
    id: 4,
    nom: "TAKO",
    prenom: "Bernice",
    metier: "Expert en cybersécurité",
    note: "4.0",
    score: 65,
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ac augue ut adipiscing est magna turpis praesent volutpat. Amet, id eget aenean viverra a pulvinar.",
    initiales: "TB",
    couleur: "vert",
  },
  {
    id: 5,
    nom: "HESSANON",
    prenom: "Jim",
    metier: "Expert en cybersécurité",
    note: "4.0",
    score: 65,
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ac augue ut adipiscing est magna turpis praesent volutpat. Amet, id eget aenean viverra a pulvinar.",
    initiales: "HJ",
    couleur: "sombre",
  },
  {
    id: 6,
    nom: "DASILVA",
    prenom: "Elene",
    metier: "Expert en cybersécurité",
    note: "4.0",
    score: 65,
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ac augue ut adipiscing est magna turpis praesent volutpat. Amet, id eget aenean viverra a pulvinar.",
    initiales: "DE",
    couleur: "orange",
  },
];

const onglets = [
  "Back-End Developer",
  "Maintenance DevOps",
  "Front-End Developer",
];

export default function TrouverPostulant() {
  const [ongletActif, setOngletActif] = useState(onglets[0]);
  const [recherche, setRecherche] = useState("");

  const candidatsFiltres = candidats.filter((candidat) =>
    `${candidat.nom} ${candidat.prenom}`
      .toLowerCase()
      .includes(recherche.toLowerCase())
  );

  return (
    <main className={styles.page}>
      <div className={styles.conteneur}>
        {/* Présentation de l'offre */}
        <section className={styles.offre}>
          <div className={styles.offreImage}>
            <span>WEB</span>
          </div>

          <div className={styles.offreDescription}>
            <h1>Conception de site web</h1>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              Ac augue ut adipiscing est magna turpis praesent volutpat.
              Amet, id eget aenean viverra a pulvinar. Eu varius sed ut
              libero et bibendum. Lorem ipsum dolor sit amet,
              consectetur adipiscing elit.
            </p>

            <div className={styles.competences}>
              {[
                "Web Design",
                "Java",
                "Marketing",
                "DevOps",
                "Développement mobile",
              ].map((competence) => (
                <span key={competence}>{competence}</span>
              ))}
            </div>

            <div className={styles.informationsMobiles}>
              <div>
                <span>◷</span>
                <p>
                  Deadline de la tâche
                  <strong>15 Janvier 2023</strong>
                </p>
              </div>

              <div>
                <span className={styles.vert}>♧</span>
                <p>
                  <span className={styles.vert}>tâches disponibles:</span>
                  <strong>03</strong>
                </p>
              </div>
            </div>
          </div>

          <div className={styles.offreInformations}>
            <h2>♧ XOF 30000 - 60000</h2>

            <div>
              <span>◷</span>
              <p>
                Deadline de tâche
                <strong>15 Janvier 2023</strong>
              </p>
            </div>
          </div>

          <button
            className={styles.options}
            aria-label="Options de l'offre"
          >
            ⋯
          </button>
        </section>

        {/* Onglets des catégories */}
        <nav className={styles.onglets}>
          {onglets.map((onglet) => (
            <button
              key={onglet}
              onClick={() => setOngletActif(onglet)}
              className={
                ongletActif === onglet
                  ? styles.ongletActif
                  : styles.onglet
              }
            >
              <span>♧</span>
              {onglet}
            </button>
          ))}
        </nav>

        {/* Liste des candidats */}
        <section className={styles.sectionCandidats}>
          <div className={styles.enteteCandidats}>
            <h2>{ongletActif}</h2>

            <input
              type="search"
              placeholder="Rechercher un postulant..."
              value={recherche}
              onChange={(e) => setRecherche(e.target.value)}
            />
          </div>

          <div className={styles.grilleCandidats}>
            {candidatsFiltres.map((candidat) => (
              <article
                key={candidat.id}
                className={styles.carteCandidat}
              >
                <div className={styles.enteteCarte}>
                  <div className={styles.profil}>
                    <div
                      className={`${styles.avatar} ${styles[candidat.couleur]}`}
                    >
                      {candidat.initiales}
                    </div>

                    <div className={styles.identite}>
                      <h3>
                        {candidat.nom} {candidat.prenom}
                      </h3>

                      <p>
                        <span>♙</span> {candidat.metier}
                      </p>

                      <div className={styles.note}>
                        <span>★</span>
                        <strong>{candidat.note}</strong>
                        <small>(54 avis)</small>
                      </div>
                    </div>
                  </div>

                  <div
                    className={`${styles.score} ${
                      candidat.score < 20
                        ? styles.scoreFaible
                        : candidat.score < 60
                        ? styles.scoreMoyen
                        : styles.scoreEleve
                    }`}
                  >
                    {candidat.score}
                  </div>
                </div>

                <p className={styles.descriptionCandidat}>
                  {candidat.description}
                </p>

                <button
                  className={styles.boutonVoir}
                  onClick={() =>
                    alert(
                      `Profil de ${candidat.nom} ${candidat.prenom}`
                    )
                  }
                >
                  Voir plus
                </button>
              </article>
            ))}
          </div>

          {candidatsFiltres.length === 0 && (
            <p className={styles.aucunResultat}>
              Aucun postulant trouvé.
            </p>
          )}
        </section>
      </div>
    </main>
  );
}
