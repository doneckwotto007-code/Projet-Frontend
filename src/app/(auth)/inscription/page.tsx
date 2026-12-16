import type { Metadata } from "next";
import Image from "next/image";
import { BackLink } from "@/components/auth/BackLink";
import { SignupForm } from "@/components/auth/SignupForm";
import authStyles from "@/components/auth/auth.module.css";
import styles from "./inscription.module.css";

export const metadata: Metadata = {
  title: "Inscription | TaskD",
};

export default function InscriptionPage() {
  return (
    <div className={authStyles.page}>
      <div className={styles.layout}>
        <div>
          <BackLink />
          <h1 className={authStyles.title}>Inscrivez-vous ici</h1>
          <p className={authStyles.subtitle}>
            Bénéficiez de tous les honneurs dont vous avez besoin
          </p>
          <Image
            src="/images/rocket.png"
            alt="Illustration d'un homme assis sur une fusée rouge"
            width={540}
            height={640}
            priority
            className={styles.illustration}
          />
        </div>
        <SignupForm />
      </div>
    </div>
  );
}