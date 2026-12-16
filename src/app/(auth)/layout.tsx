import styles from "./layout.module.css";

// Layout des pages d'authentification : pas de Navbar ni de Footer
export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <main className={styles.main}>{children}</main>;
}