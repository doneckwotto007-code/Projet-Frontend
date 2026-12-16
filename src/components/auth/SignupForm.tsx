"use client"; // nécessaire : état du formulaire (useState) et événement onSubmit

import { useState } from "react";
import Link from "next/link";
import { AuthField } from "@/components/auth/AuthField";
import styles from "@/components/auth/auth.module.css";

type Field = "nom" | "prenoms" | "telephone" | "email" | "profession" | "password";
type Values = Record<Field, string>;
type Errors = Partial<Record<Field, string>>;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^\+?\d{8,15}$/;

const EMPTY_VALUES: Values = {
  nom: "",
  prenoms: "",
  telephone: "",
  email: "",
  profession: "",
  password: "",
};

function validate(values: Values): Errors {
  const errors: Errors = {};

  if (!values.nom.trim()) {
    errors.nom = "Le nom est obligatoire.";
  } else if (values.nom.trim().length < 2) {
    errors.nom = "Le nom doit contenir au moins 2 caractères.";
  }

  if (!values.prenoms.trim()) {
    errors.prenoms = "Les prénoms sont obligatoires.";
  }

  // On retire espaces, points et tirets avant de tester le format
  const phone = values.telephone.replace(/[\s.-]/g, "");
  if (!phone) {
    errors.telephone = "Le téléphone est obligatoire.";
  } else if (!PHONE_REGEX.test(phone)) {
    errors.telephone = "Numéro invalide (8 à 15 chiffres, ex : +229 01 23 45 67).";
  }

  if (!values.email.trim()) {
    errors.email = "L'email est obligatoire.";
  } else if (!EMAIL_REGEX.test(values.email.trim())) {
    errors.email = "Veuillez saisir une adresse email valide.";
  }

  if (!values.profession.trim()) {
    errors.profession = "La profession est obligatoire.";
  }

  if (!values.password) {
    errors.password = "Le mot de passe est obligatoire.";
  } else if (values.password.length < 8) {
    errors.password = "Le mot de passe doit contenir au moins 8 caractères.";
  }

  return errors;
}

export function SignupForm() {
  const [values, setValues] = useState<Values>(EMPTY_VALUES);
  const [errors, setErrors] = useState<Errors>({});
  const [success, setSuccess] = useState(false);

  // Renvoie value, error et onChange pour un champ : évite de répéter 6 fois le même code
  function bind(field: Field) {
    return {
      value: values[field],
      error: errors[field],
      onChange: (event: React.ChangeEvent<HTMLInputElement>) => {
        setValues((prev) => ({ ...prev, [field]: event.target.value }));
        setErrors((prev) => ({ ...prev, [field]: undefined }));
        setSuccess(false);
      },
    };
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); // empêche le rechargement de la page

    const newErrors = validate(values);
    setErrors(newErrors);

    // Succès fictif : aucun back-end pour l'instant
    setSuccess(Object.keys(newErrors).length === 0);
  }

  return (
    // noValidate : on affiche nos messages en français, pas ceux du navigateur
    <form onSubmit={handleSubmit} noValidate className={styles.card}>
      <div className={styles.fields}>
        <div className={styles.row}>
          <AuthField
            id="nom"
            label="Nom"
            type="text"
            autoComplete="family-name"
            placeholder="Ex : Koffi"
            {...bind("nom")}
          />
          <AuthField
            id="prenoms"
            label="Prénoms"
            type="text"
            autoComplete="given-name"
            placeholder="Ex : Jean Marc"
            {...bind("prenoms")}
          />
        </div>
        <AuthField
          id="telephone"
          label="Téléphone"
          type="tel"
          autoComplete="tel"
          placeholder="Ex : +229 01 23 45 67"
          {...bind("telephone")}
        />
        <AuthField
          id="email"
          label="Email"
          type="email"
          autoComplete="email"
          placeholder="Ex : koffi@exemple.com"
          {...bind("email")}
        />
        <AuthField
          id="profession"
          label="Profession"
          type="text"
          autoComplete="organization-title"
          placeholder="Ex : Développeur web"
          {...bind("profession")}
        />
        <AuthField
          id="password"
          label="Mot de passe"
          type="password"
          autoComplete="new-password"
          placeholder="8 caractères minimum"
          {...bind("password")}
        />
      </div>

      {success && (
        <p role="status" className={styles.success}>
          Inscription réussie (simulation, aucun back-end pour l&apos;instant).
        </p>
      )}

      <button type="submit" className={styles.submit}>
        S&apos;inscrire
      </button>

      <p className={styles.switch}>
        Déjà inscrit ?{" "}
        <Link href="/connexion" className={styles.switchLink}>
          Connectez-vous ici
        </Link>
      </p>
    </form>
  );
}