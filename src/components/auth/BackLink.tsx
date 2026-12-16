import Link from "next/link";
import styles from "@/components/auth/auth.module.css";

// Lien « Retour » commun aux pages d'authentification
export function BackLink({ href = "/" }: { href?: string }) {
  return (
    <Link href={href} className={styles.back}>
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M19 12H5" />
        <path d="m12 19-7-7 7-7" />
      </svg>
      Retour
    </Link>
  );
}