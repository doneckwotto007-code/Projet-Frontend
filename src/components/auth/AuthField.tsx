import type { ComponentProps } from "react";
import styles from "@/components/auth/auth.module.css";

type AuthFieldProps = {
  id: string;
  label: string;
  error?: string;
} & Omit<ComponentProps<"input">, "id">;

// Même rôle que ui/Input, mais stylé avec auth.module.css
export function AuthField({ id, label, error, ...rest }: AuthFieldProps) {
  return (
    <div>
      <label htmlFor={id} className={styles.label}>
        {label}
      </label>
      <input
        id={id}
        name={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`${styles.input} ${error ? styles.inputError : ""}`}
        {...rest}
      />
      {error && (
        <p id={`${id}-error`} className={styles.error}>
          {error}
        </p>
      )}
    </div>
  );
}