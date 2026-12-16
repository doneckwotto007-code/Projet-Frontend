"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import styles from "./StatusScreen.module.css";

export type ScreenAction = {
  label: string;
  variant?: "primary" | "secondary" | "outline";
  href?: string;
  onClick?: () => void;
};

type Props = {
  illustration: ReactNode;
  title: string;
  children?: ReactNode;
  actions: ScreenAction[];
  /** Fond gris rond derrière l'illustration (désactivé pour l'écran Quiz). */
  disc?: boolean;
};

export default function StatusScreen({
  illustration,
  title,
  children,
  actions,
  disc = true,
}: Props) {
  return (
    <main className={styles.screen}>
      <section className={styles.card}>
        <div className={`${styles.illustration} ${disc ? styles.disc : ""}`}>
          {illustration}
        </div>

        <h1 className={styles.title}>{title}</h1>
        {children && <p className={styles.message}>{children}</p>}

        <div className={styles.actions}>
          {actions.map(({ label, variant = "primary", href, onClick }) => {
            const className = `${styles.button} ${styles[variant]}`;
            return href ? (
              <Link key={label} href={href} className={className}>
                {label}
              </Link>
            ) : (
              <button
                key={label}
                type="button"
                className={className}
                onClick={onClick}
              >
                {label}
              </button>
            );
          })}
        </div>
      </section>
    </main>
  );
}