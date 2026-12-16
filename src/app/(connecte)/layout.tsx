import type { ReactNode } from "react";
import AppNavbar from "@/components/app/AppNavbar";
import Footer from "@/components/home/Footer";
import styles from "./layout.module.css";

export default function ConnecteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <AppNavbar />
      <main className={styles.principal}>{children}</main>
      <Footer />
    </>
  );
}