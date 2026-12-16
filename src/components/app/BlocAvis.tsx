import Image from "next/image";
import Icone from "@/components/app/Icone";
import styles from "./BlocAvis.module.css";

type Avis = { id: number; nom: string; poste: string; etoiles: number; photo: string };

const AVIS: Avis[] = [
  { id: 1, nom: "GADO Renée", poste: "Expert en cybersécurité", etoiles: 4, photo: "/images/avis-1.png" },
  { id: 2, nom: "ADAMA Traoré", poste: "DG de la banque TANG", etoiles: 3, photo: "/images/avis-2.png" },
  { id: 3, nom: "AISSATOU Tama", poste: "Assistante clientèle", etoiles: 4, photo: "/images/avis-3.png" },
  { id: 4, nom: "ADAMA Traoré", poste: "DG de la banque TANG", etoiles: 3, photo: "/images/avis-4.png" },
];

const TEXTE =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ac augue ut adipiscing est magna turpis praesent volutpat volutpat. Amet, id eget aenean viverra a pulvinar.";

export default function BlocAvis({ titre }: { titre: string }) {
  return (
    <section className={styles.carte}>
      <div className={styles.entete}>
        <h2 className={styles.titre}>{titre}</h2>
        <span className={styles.nombre}>(54 avis)</span>
        <span className={styles.note}>
          <Icone nom="etoile" plein taille={16} className={styles.etoileOr} />
          4.0
        </span>
      </div>

      <ul className={styles.liste}>
        {AVIS.map((a) => (
          <li key={a.id} className={styles.ligne}>
            <Image src={a.photo} alt="" width={48} height={48} className={styles.photo} />
            <div>
              <p className={styles.nom}>
                {a.nom} <span className={styles.poste}>| {a.poste}</span>
              </p>
              <div className={styles.etoiles}>
                {[1, 2, 3, 4, 5].map((n) => (
                  <Icone
                    key={n}
                    nom="etoile"
                    plein={n <= a.etoiles}
                    taille={14}
                    className={n <= a.etoiles ? styles.pleine : styles.vide}
                  />
                ))}
                <span className={styles.date}>Aujourdhui , 09:27</span>
              </div>
              <p className={styles.texte}>{TEXTE}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}