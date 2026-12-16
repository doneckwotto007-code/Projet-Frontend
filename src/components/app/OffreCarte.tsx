import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import Icone from "@/components/app/Icone";
import type { NomIcone } from "@/components/app/Icone";
import Pastilles from "@/components/app/Pastilles";
import styles from "./OffreCarte.module.css";

type Complement = {
  icone: NomIcone;
  libelle: string;
  valeur: string;
  vert?: boolean;
};

type Props = {
  image: string;
  titre: string;
  description: string;
  competences: string[];
  budget: string;
  deadline: string;
  complement: Complement;
  href?: string;
  menu?: boolean;
  actions?: ReactNode;
};

export function OffreCarte({
  image,
  titre,
  description,
  competences,
  budget,
  deadline,
  complement,
  href,
  menu = false,
  actions,
}: Props) {
  return (
    <article className={styles.carte}>
     {image ? (
        <Image
          src={image}
          alt=""
          width={98}
          height={87}
          unoptimized={image.startsWith("data:")}
          className={styles.image}
        />
      ) : (
        <div className={styles.image} aria-hidden="true" />
      )}

      <div className={styles.contenu}>
        <h2 className={styles.titre}>{href ? <Link href={href}>{titre}</Link> : titre}</h2>
        <p className={styles.description}>{description}</p>
        <Pastilles elements={competences} />
        {actions && <div className={styles.actions}>{actions}</div>}
      </div>

      <div className={styles.cote}>
        <p className={styles.budget}>
          <Icone nom="signet" taille={20} />
          {budget}
        </p>

        <div>
          <p className={styles.libelle}>
            <Icone nom="horloge" />
            Deadline de tâche
          </p>
          <p className={styles.valeur}>{deadline}</p>
        </div>

        <div className={complement.vert ? styles.vert : undefined}>
          <p className={styles.libelle}>
            <Icone nom={complement.icone} />
            {complement.libelle}
          </p>
          <p className={styles.valeur}>{complement.valeur}</p>
        </div>
      </div>

      {menu && (
        <button type="button" className={styles.menu} aria-label="Options de l'offre">
          ···
        </button>
      )}
    </article>
  );
}
export default OffreCarte;