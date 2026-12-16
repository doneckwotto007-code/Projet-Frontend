"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { ChangeEvent, DragEvent } from "react";
import EtapeShell from "@/components/delegueur/EtapeShell";
import ui from "@/components/delegueur/ui.module.css";
import styles from "./page.module.css";

type PieceJointe = {
  id: string;
  nom: string;
  taille: number;
  apercu: string | null;
};

const FORMAT_OK = /\.(jpe?g|png|pdf|docx|pptx?)$/i;

function formaterTaille(octets: number): string {
  if (octets < 1024 * 1024) {
    return `${Math.max(1, Math.round(octets / 1024))} Ko`;
  }
  return `${(octets / (1024 * 1024)).toFixed(1)} Mo`;
}

export default function PagePiecesJointes() {
  const [pieces, setPieces] = useState<PieceJointe[]>([]);
  const [survol, setSurvol] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const apercusRef = useRef<string[]>([]);

  useEffect(() => {
    const apercus = apercusRef.current;
    return () => apercus.forEach((url) => URL.revokeObjectURL(url));
  }, []);

  function ajouter(fichiers: FileList | null) {
    if (!fichiers) return;

    const nouvelles: PieceJointe[] = Array.from(fichiers)
      .filter((f) => FORMAT_OK.test(f.name))
      .map((f) => {
        const apercu = f.type.startsWith("image/") ? URL.createObjectURL(f) : null;
        if (apercu) apercusRef.current.push(apercu);
        return {
          id: `${f.name}-${f.size}-${f.lastModified}`,
          nom: f.name,
          taille: f.size,
          apercu,
        };
      });

    setPieces((actuelles) => {
      const ids = new Set(actuelles.map((p) => p.id));
      return [...actuelles, ...nouvelles.filter((p) => !ids.has(p.id))];
    });
  }

  function retirer(piece: PieceJointe) {
    if (piece.apercu) URL.revokeObjectURL(piece.apercu);
    setPieces((actuelles) => actuelles.filter((p) => p.id !== piece.id));
  }

  function surChoix(e: ChangeEvent<HTMLInputElement>) {
    ajouter(e.target.files);
    e.target.value = "";
  }

  function surDepot(e: DragEvent<HTMLDivElement>) {
    e.preventDefault();
    setSurvol(false);
    ajouter(e.dataTransfer.files);
  }

  return (
    <EtapeShell
      titre="Faites parvenir des pièces jointes nécessaires à votre collaborateur"
      etape={1}
    >
      <div className={`${ui.carte} ${ui.deuxColonnes}`}>
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setSurvol(true);
          }}
          onDragLeave={() => setSurvol(false)}
          onDrop={surDepot}
          className={`${styles.zone} ${survol ? styles.zoneSurvol : ""}`}
        >
          <h2 className={styles.zoneTitre}>
            Glisser déposer les images et/ou documents
          </h2>
          <p className={styles.formats}>format: jpg, png, pdf, docx, ppt</p>

          <div className={styles.separateur}>
            <span className={styles.trait} />
            <span>OU</span>
            <span className={styles.trait} />
          </div>

          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className={`${ui.btnPrimaire} ${styles.btnAjouter}`}
          >
            Ajouter un fichier
          </button>
          <input
            ref={inputRef}
            type="file"
            multiple
            accept=".jpg,.jpeg,.png,.pdf,.docx,.ppt,.pptx"
            onChange={surChoix}
            className={styles.entree}
          />
        </div>

        <div className={styles.colonneListe}>
          <div className={styles.defilement}>
            {pieces.length === 0 && <p className={styles.vide}>Aucun fichier ajouté</p>}

            {pieces.map((piece) => (
              <div key={piece.id} className={styles.piece}>
                {piece.apercu ? (
                  <Image
                    src={piece.apercu}
                    alt={`Aperçu de ${piece.nom}`}
                    width={72}
                    height={72}
                    unoptimized
                    className={styles.apercu}
                  />
                ) : (
                  <div className={styles.icone}>📄</div>
                )}

                <div className={styles.infos}>
                  <p className={styles.nom}>{piece.nom}</p>
                  <p className={styles.taille}>{formaterTaille(piece.taille)}</p>
                  <div className={styles.barre}>
                    <div className={styles.barreRemplie} />
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => retirer(piece)}
                  aria-label={`Retirer ${piece.nom}`}
                  className={styles.retirer}
                >
                  ✕
                </button>
              </div>
            ))}
          </div>

          <div className={`${ui.boutons} ${styles.navigation}`}>
            <Link href="/delegueur/taches" className={ui.btnContour}>
              Précédent
            </Link>
            <Link href="/delegueur/competences" className={ui.btnPrimaire}>
              Suivant
            </Link>
          </div>
        </div>
      </div>
    </EtapeShell>
  );
}