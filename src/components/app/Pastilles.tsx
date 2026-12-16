import styles from "./Pastilles.module.css";

type Props = {
  elements: string[];
  variante?: "grise" | "contour";
};

export default function Pastilles({ elements, variante = "grise" }: Props) {
  return (
    <ul className={styles.liste}>
      {elements.map((element) => (
        <li
          key={element}
          className={`${styles.pastille} ${variante === "contour" ? styles.contour : ""}`}
        >
          {element}
        </li>
      ))}
    </ul>
  );
}