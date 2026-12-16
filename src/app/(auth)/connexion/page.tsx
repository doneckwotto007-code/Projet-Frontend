import type { Metadata } from "next";
import Image from "next/image";
import { BackLink } from "@/components/auth/BackLink";
import { LoginForm } from "@/components/auth/LoginForm";
import authStyles from "@/components/auth/auth.module.css";
import styles from "./connexion.module.css";

export const metadata: Metadata = {
  title: "Connexion | TaskD",
};

export default function ConnexionPage() {
  return (
    <div className={authStyles.page}>
      <BackLink />

      <h1 className={authStyles.title}>Connectez-vous</h1>
      <p className={authStyles.subtitle}>
        Bienvenue à vous. Accédez maintenant à votre univers
      </p>

      <div className={styles.layout}>
        <Image
          src="/images/login-illustrator.png"
          alt="Illustration d'un homme assis dans un fauteuil avec un ordinateur portable"
          width={590}
          height={598}
          priority
          className={styles.illustration}
        />
        <LoginForm />
      </div>
    </div>
  );
}