import Image from "next/image";
import Link from "next/link";
import Icone from "@/components/app/Icone";
import ui from "@/components/delegueur/ui.module.css";
import styles from "./page.module.css";

const PROFILS: string[] = ["Expert en sécurité informatique", "Informaticien réseau"];

export default function PageCompleterProfil() {
  return (
    <div className={styles.fond}>
      <div className={styles.page}>
        <div>
          <Link href="/" className={styles.retour}>
            <Icone nom="fleche" taille={22} />
            Retour
          </Link>
          <h1 className={styles.titre}>Completez votre profil</h1>
          <p className={styles.sousTitre}>
            Completer votre profil vous permettra de vous positionner auprès
            d&apos;un délégueur de tâche
          </p>
          <Image
            src="/images/complet_informations.png"
            alt="Illustration de CV avec loupe et crayon"
            width={600}
            height={435}
            priority
            className={styles.illustration}
          />
        </div>

        <section className={styles.carte}>
          <ul className={styles.profils}>
            {PROFILS.map((profil, index) => (
              <li key={profil}>
                <Link href="/profil/cv" className={styles.profil}>
                  <span className={styles.numero}>{index + 1}</span>
                  <span className={styles.profilNom}>{profil}</span>
                  <Icone nom="flecheDroite" taille={22} />
                </Link>
              </li>
            ))}
          </ul>

          <Link href="/profil/cv" className={styles.ajouter}>
            <Icone nom="plus" taille={16} />
            Ajouter un profil
          </Link>

          <div className={styles.bas}>
            <div className={ui.boutons}>
              <Link href="/" className={ui.btnContour}>
                Précédent
              </Link>
              <Link href="/offres" className={ui.btnPrimaire}>
                Suivant
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}