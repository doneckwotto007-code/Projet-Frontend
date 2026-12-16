"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import type { FormEvent } from "react";
import Icone from "@/components/app/Icone";
import ui from "@/components/delegueur/ui.module.css";
import styles from "./page.module.css";

const MOIS: string[] = [
  "Janvier",
  "Février",
  "Mars",
  "Avril",
  "Mai",
  "Juin",
  "Juillet",
  "Août",
  "Septembre",
  "Octobre",
  "Novembre",
  "Décembre",
];

const ANNEES: number[] = Array.from({ length: 31 }, (_, i) => 2000 + i);

type SelecteurProps = { nom: string; mois: string; annee: string };

function SelecteurDate({ nom, mois, annee }: SelecteurProps) {
  return (
    <div className={styles.paire}>
      <select aria-label={`Mois ${nom}`} defaultValue={mois} className={ui.champ}>
        {MOIS.map((m) => (
          <option key={m} value={m}>
            {m}
          </option>
        ))}
      </select>
      <select aria-label={`Année ${nom}`} defaultValue={annee} className={ui.champ}>
        {ANNEES.map((a) => (
          <option key={a} value={String(a)}>
            {a}
          </option>
        ))}
      </select>
    </div>
  );
}

function BlocExperience({ id, onSupprimer }: { id: number; onSupprimer?: () => void }) {
  return (
    <div className={styles.bloc}>
      <div>
        <label htmlFor={`exp-nom-${id}`} className={styles.etiquette}>
          Nom de l&apos;experience
        </label>
        <input
          id={`exp-nom-${id}`}
          type="text"
          placeholder="Conception de site web"
          className={ui.champ}
        />
      </div>

      <div className={styles.dates}>
        <div>
          <p className={styles.etiquette}>Date</p>
          <SelecteurDate nom="de début" mois="Décembre" annee="2022" />
        </div>
        <div>
          <p className={styles.etiquette}>Date</p>
          <SelecteurDate nom="de fin" mois="Novembre" annee="2023" />
        </div>
      </div>

      <div>
        <label htmlFor={`exp-activite-${id}`} className={styles.etiquette}>
          Activité
        </label>
        <textarea
          id={`exp-activite-${id}`}
          rows={5}
          placeholder="Conception de site web"
          className={`${ui.champ} ${styles.zone}`}
        />
      </div>

      {onSupprimer && (
        <button type="button" onClick={onSupprimer} className={styles.supprimer}>
          Supprimer
        </button>
      )}
    </div>
  );
}

function BlocCompetence({ id, onSupprimer }: { id: number; onSupprimer?: () => void }) {
  return (
    <div className={styles.bloc}>
      <div>
        <label htmlFor={`comp-nom-${id}`} className={styles.etiquette}>
          Nom de la compétence
        </label>
        <input
          id={`comp-nom-${id}`}
          type="text"
          placeholder="Conception de site web"
          className={ui.champ}
        />
      </div>

      <div>
        <label htmlFor={`comp-fonction-${id}`} className={styles.etiquette}>
          Fonction
        </label>
        <textarea
          id={`comp-fonction-${id}`}
          rows={5}
          placeholder="Conception de site web"
          className={`${ui.champ} ${styles.zone}`}
        />
      </div>

      {onSupprimer && (
        <button type="button" onClick={onSupprimer} className={styles.supprimer}>
          Supprimer
        </button>
      )}
    </div>
  );
}

export default function PageCreerCv() {
  const router = useRouter();
  const [experiences, setExperiences] = useState<number[]>([1]);
  const [competences, setCompetences] = useState<number[]>([1]);

  const ajouterExperience = () =>
    setExperiences((liste) => [...liste, Math.max(...liste, 0) + 1]);
  const retirerExperience = (id: number) =>
    setExperiences((liste) => liste.filter((x) => x !== id));

  const ajouterCompetence = () =>
    setCompetences((liste) => [...liste, Math.max(...liste, 0) + 1]);
  const retirerCompetence = (id: number) =>
    setCompetences((liste) => liste.filter((x) => x !== id));

  function enregistrer(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    router.push("/profil/completer");
  }

  return (
    <div className={styles.fond}>
      <form onSubmit={enregistrer} className={styles.page}>
        <Link href="/profil/completer" className={styles.retour}>
          <Icone nom="fleche" taille={22} />
          Retour
        </Link>
        <h1 className={styles.titre}>Créer votre CV</h1>
        <p className={styles.sousTitre}>
          Completer votre CV vous permettra de vous positionner auprès d&apos;un
          délégueur de tâche
        </p>

        <div className={styles.fonction}>
          <input
            type="text"
            required
            aria-label="Votre fonction"
            placeholder="Entrer votre fonction"
            className={ui.champ}
          />
        </div>

        <div className={styles.grille}>
          <div className={styles.colonne}>
            <section className={styles.carte}>
              <h2 className={styles.carteTitre}>Expérience</h2>
              <div className={styles.blocs}>
                {experiences.map((id, index) => (
                  <BlocExperience
                    key={id}
                    id={id}
                    onSupprimer={index > 0 ? () => retirerExperience(id) : undefined}
                  />
                ))}
              </div>
              <button type="button" onClick={ajouterExperience} className={styles.ajouter}>
                <Icone nom="plus" taille={16} />
                Ajouter une Expérience
              </button>
            </section>

            <section className={styles.carte}>
              <h2 className={styles.carteTitre}>Competence</h2>
              <div className={styles.blocs}>
                {competences.map((id, index) => (
                  <BlocCompetence
                    key={id}
                    id={id}
                    onSupprimer={index > 0 ? () => retirerCompetence(id) : undefined}
                  />
                ))}
              </div>
              <button type="button" onClick={ajouterCompetence} className={styles.ajouter}>
                <Icone nom="plus" taille={16} />
                Ajouter une compétence
              </button>
            </section>
          </div>

          <div className={styles.colonne}>
            <section className={styles.carte}>
              <h2 className={styles.carteTitre}>Biographie</h2>
              <textarea
                rows={8}
                aria-label="Biographie"
                placeholder="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ac augue ut adipiscing est magna turpis praesent volutpat volutpat."
                className={`${ui.champ} ${styles.zone}`}
              />
            </section>
            <button type="submit" className={`${ui.btnPrimaire} ${styles.enregistrer}`}>
              Enregistrer
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}