"use client"; // nécessaire : état du formulaire (useState) et événement onSubmit

import { useState } from "react";
import Link from "next/link";
import { AuthField } from "@/components/auth/AuthField";
import styles from "@/components/auth/auth.module.css";

type Errors = {
  identifier?: string;
  password?: string;
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(identifier: string, password: string): Errors {
  const errors: Errors = {};
  const value = identifier.trim();

  if (!value) {
    errors.identifier = "Le nom d'utilisateur ou l'email est obligatoire.";
  } else if (value.includes("@")) {
    // Contient un @ : on le traite comme un email
    if (!EMAIL_REGEX.test(value)) {
      errors.identifier = "Veuillez saisir une adresse email valide.";
    }
  } else if (value.length < 3) {
    errors.identifier = "Le nom d'utilisateur doit contenir au moins 3 caractères.";
  }

  if (!password) {
    errors.password = "Le mot de passe est obligatoire.";
  }

  return errors;
}

export function LoginForm() {
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [success, setSuccess] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); // empêche le rechargement de la page

    const newErrors = validate(identifier, password);
    setErrors(newErrors);

    // Succès fictif : aucun back-end pour l'instant
    setSuccess(Object.keys(newErrors).length === 0);
  }

  return (
    // noValidate : on affiche nos messages en français, pas ceux du navigateur
    <form onSubmit={handleSubmit} noValidate className={styles.card}>
      <div className={styles.fields}>
        <AuthField
          id="identifier"
          label="Nom d'utilisateur ou email"
          type="text"
          autoComplete="username"
          placeholder="Ex : koffi@exemple.com"
          value={identifier}
          error={errors.identifier}
          onChange={(e) => {
            setIdentifier(e.target.value);
            setSuccess(false);
            setErrors((prev) => ({ ...prev, identifier: undefined }));
          }}
        />
        <AuthField
          id="password"
          label="Mot de passe"
          type="password"
          autoComplete="current-password"
          placeholder="Votre mot de passe"
          value={password}
          error={errors.password}
          onChange={(e) => {
            setPassword(e.target.value);
            setSuccess(false);
            setErrors((prev) => ({ ...prev, password: undefined }));
          }}
        />
      </div>

      {success && (
        <p role="status" className={styles.success}>
          Connexion réussie (simulation, aucun back-end pour l&apos;instant).
        </p>
      )}

      <button type="submit" className={styles.submit}>
        Se connecter
      </button>

      <p className={styles.switch}>
        Pas encore inscrit ?{" "}
        <Link href="/inscription" className={styles.switchLink}>
          Inscrivez-vous ici
        </Link>
      </p>
    </form>
  );
}