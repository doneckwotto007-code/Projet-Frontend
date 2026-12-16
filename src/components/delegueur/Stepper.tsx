import styles from "./Stepper.module.css";

const etapes = ["Tâches", "Pièces jointes", "Compétences", "Tests"] as const;

type Props = { etape: 0 | 1 | 2 | 3 };

export default function Stepper({ etape }: Props) {
  return (
    <ol className={styles.liste}>
      {etapes.map((nom, index) => {
        const terminee = index < etape;
        const courante = index === etape;
        const statut = terminee
          ? styles.terminee
          : courante
            ? styles.courante
            : styles.aVenir;

        return (
          <li
            key={nom}
            aria-current={courante ? "step" : undefined}
            className={`${styles.etape} ${statut}`}
          >
            {terminee && <span className={styles.coche}>✓</span>}
            {courante && <span className={styles.pastille} />}
            {nom}
          </li>
        );
      })}
    </ol>
  );
}