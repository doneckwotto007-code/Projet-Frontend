import Image from "next/image";
import Link from "next/link";
import ui from "@/components/delegueur/ui.module.css";
import styles from "./page.module.css";

export default function PageDelegueur() {
  return (
    <div className={styles.fond}>
      <section className={styles.section}>
        <h1 className={styles.titre}>Déléguez vos tâches, restez productif</h1>
        <p className={styles.sousTitre}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Adipiscing at
          convallis justo, pellentesque aliquet.
        </p>

        <Link href="/delegueur/offre" className={`${ui.btnPrimaire} ${styles.bouton}`}>
          Créer une offre
        </Link>

        <Image
          src="/images/offre.png"
          alt="Personnage devant des écrans d'ordinateur"
          width={720}
          height={600}
          priority
          className={styles.illustration}
        />
      </section>
    </div>
  );
}