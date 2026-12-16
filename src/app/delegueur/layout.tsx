import type { ReactNode } from "react";
import Footer from "@/components/home/Footer";
import Navbar from "@/components/home/Navbar";
import styles from "./layout.module.css";

export default function DeleguerLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Navbar />
      <main className={styles.principal}>{children}</main>
      <Footer />
    </>
  );
}