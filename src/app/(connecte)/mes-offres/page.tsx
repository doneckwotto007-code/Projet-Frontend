import Link from "next/link";
import styles from "./page.module.css";
import { SafeImage } from "@/components/ui/SafeImage";

const STATS = [
  { valeur: 45, libelle: "Tâches réalisées", couleur: styles.vert, icone: "✔" },
  { valeur: 45, libelle: "Recommandations", couleur: styles.jaune, icone: "★" },
  { valeur: 45, libelle: "Heures de travail", couleur: styles.orange, icone: "◔" },
];

const AVIS = [
  { nom: "GADO Renée", poste: "Expert en cybersécurité", note: 4 },
  { nom: "ADAMA Traoré", poste: "DG de la banque TANG", note: 3 },
  { nom: "AISSATOU Tama", poste: "Assistante clientèle", note: 4 },
  { nom: "ADAMA Traoré", poste: "DG de la banque TANG", note: 3 },
];

const TEXTE_AVIS =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ac augue ut adipiscing est magna turpis praesent volutpat volutpat. Amet, id eget aenean viverra a pulvinar.";

const EXPERIENCES = [
  { titre: "JFRH Enterprise", detail: "Expert en cybersécurité", periode: "Septembre 2017 - Aujourdhui" },
  { titre: "JFRH Enterprise", detail: "Expert en cybersécurité", periode: "Septembre 2017 - Aujourdhui" },
  { titre: "JFRH Enterprise", detail: "Expert en cybersécurité", periode: "Septembre 2017 - Aujourdhui" },
];

const FORMATIONS = [
  { titre: "Ecole polytechnique d’abomey Calavi", detail: "Diplome d’ingenieur informatique", periode: "Septembre 2017 - Aujourdhui" },
  { titre: "Ecole secondaire les rois", detail: "Obtention du Baccalaureat", periode: "Septembre 2017 - Aujourdhui" },
  { titre: "JFRH Enterprise", detail: "Expert en cybersécurité", periode: "Septembre 2017 - Aujourdhui" },
];

function Etoiles({ note }: { note: number }) {
  return (
    <span className={styles.etoiles} aria-label={`${note} sur 5`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <span key={n} className={n <= note ? styles.etoilePleine : styles.etoileVide}>
          ★
        </span>
      ))}
    </span>
  );
}

function Chronologie({ elements }: { elements: typeof EXPERIENCES }) {
  return (
    <ul className={styles.chrono}>
      {elements.map((el, i) => (
        <li key={i} className={styles.chronoItem}>
          <strong>{el.titre}</strong>
          <span>{el.detail}</span>
          <small>{el.periode}</small>
        </li>
      ))}
    </ul>
  );
}

export default function PagePostulant() {
  return (
    <section className={styles.section}>
      <Link href="/mes-offres" className={styles.retour}>
        <span aria-hidden>←</span> Retour
      </Link>

      {/* Carte profil */}
      <div className={styles.carteProfil}>
        <div className={styles.haut}>
          <SafeImage
            src="/images/postulant.png"
            alt="HESSANON Jim"
            className={styles.photo}
          />

          <div className={styles.infos}>
            <h1 className={styles.nom}>
              <strong>HESSANON</strong> Jim
            </h1>
            <p>Expert en cybersécurité</p>
            <p>Jimhessanon@gmail.com</p>
            <p>+229 61000000</p>
          </div>

          <div className={styles.donut} style={{ ["--quiz" as string]: "65%" }}>
            <div className={styles.donutTexte}>
              <strong>65%</strong>
              <span>quiz</span>
            </div>
          </div>
        </div>

        <div className={styles.actions}>
          <button type="button" className={styles.accepter}>Accepter</button>
          <button type="button" className={styles.quiz}>Nouveau quiz</button>
          <button type="button" className={styles.refuser}>Refuser</button>
        </div>

        <div className={styles.stats}>
          {STATS.map((s) => (
            <div key={s.libelle} className={`${styles.stat} ${s.couleur}`}>
              <span className={styles.statIcone}>{s.icone}</span>
              <div>
                <strong>{s.valeur}</strong>
                <span>{s.libelle}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Avis + Portfolio */}
      <div className={styles.grille}>
        <div className={styles.carte}>
          <div className={styles.carteEntete}>
            <h2>Notes et avis</h2>
            <span className={styles.nbAvis}>(54 avis)</span>
            <span className={styles.moyenne}>★ 4.0</span>
          </div>
          <div className={styles.defilant}>
            {AVIS.map((a, i) => (
              <article key={i} className={styles.avis}>
                <div className={styles.avisTete}>
                  <span className={styles.avatar}>{a.nom.charAt(0)}</span>
                  <div>
                    <p className={styles.avisNom}>
                      <strong>{a.nom}</strong> | {a.poste}
                    </p>
                    <div className={styles.avisMeta}>
                      <Etoiles note={a.note} />
                      <small>Aujourdhui , 09:27</small>
                    </div>
                  </div>
                </div>
                <p className={styles.avisTexte}>{TEXTE_AVIS}</p>
              </article>
            ))}
          </div>
        </div>

        <div className={styles.carte}>
          <div className={styles.carteEntete}>
            <h2>Portfolio</h2>
            <button type="button" className={styles.cv}>Télécharger CV</button>
          </div>
          <div className={styles.defilant}>
            <h3 className={styles.rubrique}>EXPERIENCES PROFESSIONELLE</h3>
            <Chronologie elements={EXPERIENCES} />
            <h3 className={styles.rubrique}>FORMATION ACADEMIQUE</h3>
            <Chronologie elements={FORMATIONS} />
          </div>
        </div>
      </div>
    </section>
  );
}