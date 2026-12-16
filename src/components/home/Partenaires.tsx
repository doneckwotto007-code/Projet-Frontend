import Image from "next/image";
import styles from "./Partenaires.module.css";

type Partenaire = { nom: string; fichier: string };

const partenaires: Partenaire[] = [
  { nom: "Sèmè City", fichier: "seme-city.png" },
  { nom: "Google", fichier: "google.png" },
  { nom: "Amazon", fichier: "amazon.png" },
  { nom: "MTN", fichier: "mtn.png" },
  { nom: "Ministère", fichier: "ministere.png" },
];

export default function Partenaires() {
  return (
    <section className={styles.section}>
      <p className={styles.titre}>Accompagné par</p>
      {partenaires.map((p) => (
        <Image
          key={p.nom}
          src={`/images/${p.fichier}`}
          alt={p.nom}
          width={120}
          height={32}
          className={styles.logo}
        />
      ))}
    </section>
  );
}