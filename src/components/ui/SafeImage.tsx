"use client"; // nécessaire : onError est un événement du navigateur

import { useState } from "react";
import Image, { type ImageProps } from "next/image";

type SafeImageProps = ImageProps & { fallback?: React.ReactNode };

// Comme <Image>, mais affiche `fallback` si le fichier est introuvable
export function SafeImage({ fallback = null, alt, ...props }: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) return <>{fallback}</>;
  return <Image alt={alt} onError={() => setFailed(true)} {...props} />;
}