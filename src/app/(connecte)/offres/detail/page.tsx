import Image from "next/image";
import Link from "next/link";
import BlocAvis from "@/components/app/BlocAvis";
import Icone from "@/components/app/Icone";
import Pastilles from "@/components/app/Pastilles";
import ui from "@/components/delegueur/ui.module.css";
import styles from "./page.module.css";

const COMPETENCES: string[] = [
  "Web Design",
  "Java",
  "Marketing",
  "DevOps",
  "Developpement mobile",
];

const PIECES: string[] = ["Fichier_de_l'avenir.jpg", "affiche _moi.jpg", "project_brief.jpg"];

export default function PageDetailOffreCandidat() {
  return (
    <div className={styles.page}>
      <Link href="/offres" className={styles.retour}>
        <Icone nom="fleche" taille={22} />
        Retour
      </Link>

      <article className={styles.offre}>
        <Image
          src="/images/offre-1.png"
          alt=""
          width={98}
          height={87}
          className={styles.vignette}
        />
        <div>
          <h1 className={styles.titre}>Conception de site web</h1>
          <p className={styles.texte}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ac augue ut adipiscing est
            magna turpis praesent volutpat volutpat. Amet, id eget aenean viverra a pulvinar. Eu
            varius sed ut libero ut bibendum.Lorem ipsum dolor sit amet, consectetur adipiscing
            elit. Ac augue ut adipiscing est magna turpis praesent volutpat volutpat. Amet, id eget
            aenean viverra a pulvinar. Eu varius sed ut libero ut bibendum…
          </p>

          <p className={styles.sousTitre}>Compétences voulues</p>
          <Pastilles elements={COMPETENCES} />

          <div className={styles.infos}>
            <div>
              <p className={styles.libelle}>
                <Icone nom="utilisateur" className={styles.bleu} />
                Délégueur de tâche
              </p>
              <p className={styles.valeur}>JAGOU Karis</p>
            </div>
            <div>
              <p className={styles.libelle}>
                <Icone nom="signet" className={styles.bleu} />
                Budget
              </p>
              <p className={styles.valeur}>XOF 30000 - 60000</p>
            </div>
            <div>
              <p className={styles.libelle}>
                <Icone nom="horloge" className={styles.bleu} />
                Deadline de tâche
              </p>
              <p className={styles.valeur}>15 Janvier 2023</p>
            </div>
          </div>

          <Link href="/delegueur/quiz/intro" className={`${ui.btnPrimaire} ${styles.postuler}`}>
            Postuler
          </Link>
        </div>
      </article>

      <div className={styles.colonnes}>
        <BlocAvis titre="Notes et avis de collaboration" />

        <aside className={styles.pieces}>
          <h2 className={styles.piecesTitre}>Pièces jointes</h2>
          <ul className={styles.fichiers}>
            {PIECES.map((nom, index) => (
              <li key={nom} className={`${styles.fichier} ${index === 0 ? styles.premier : ""}`}>
                <Icone nom="trombone" taille={16} />
                <span className={styles.fichierNom}>{nom}</span>
                <button
                  type="button"
                  aria-label={`Télécharger ${nom}`}
                  className={styles.telecharger}
                >
                  <Icone nom="telecharger" />
                </button>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </div>
  );
}