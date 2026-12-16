"use client"; // nécessaire : useRef + clic sur les flèches du carrousel

import { useRef } from "react";
import { SafeImage } from "@/components/ui/SafeImage";
import { testimonials } from "@/lib/testimonials";

export function Testimonials() {
  const trackRef = useRef<HTMLDivElement>(null);

  // Fait défiler la piste de 80 % de sa largeur : vers la gauche (-1) ou la droite (1)
  function scroll(direction: 1 | -1) {
    const track = trackRef.current;
    if (!track) return;
    track.scrollBy({
      left: direction * track.clientWidth * 0.8,
      behavior: "smooth",
    });
  }

  return (
    <section className="mt-20">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Nos utilisateurs disent</h2>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => scroll(-1)}
            aria-label="Témoignage précédent"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-ink hover:bg-gray-100"
          >
            ‹
          </button>
          <button
            type="button"
            onClick={() => scroll(1)}
            aria-label="Témoignage suivant"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-ink hover:bg-gray-100"
          >
            ›
          </button>
        </div>
      </div>

      <div
        ref={trackRef}
        className="mt-6 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4"
      >
        {testimonials.map((t) => (
          <article
            key={t.name}
            className="flex min-w-[85%] snap-start items-center gap-5 rounded-2xl bg-gray-100 p-5 md:min-w-[55%]"
          >
            <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-xl bg-gray-300">
              <SafeImage
                src={t.photo}
                alt={t.name}
                fill
                sizes="80px"
                className="object-cover"
              />
            </div>
            <div>
              <h3 className="font-semibold">{t.name}</h3>
              <p className="text-sm">{t.role}</p>
              <p className="mt-3 text-sm text-muted">{t.text}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

// Export par défaut en plus de l'export nommé : les deux styles d'import fonctionnent
export default Testimonials;
