"use client"; // nécessaire : état de la recherche et du nombre d'offres affichées

import { useMemo, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { OffreCarte } from "@/components/app/OffreCarte";
import type { Offer } from "@/lib/offers";

const PAGE_SIZE = 4;

export function OffersList({ offers }: { offers: Offer[] }) {
  const [query, setQuery] = useState("");
  const [visible, setVisible] = useState(PAGE_SIZE);

  // Filtre sur le titre, la description et les compétences ; recalculé seulement si besoin
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return offers;
    return offers.filter((offer) =>
      `${offer.title} ${offer.description} ${offer.skills.join(" ")}`
        .toLowerCase()
        .includes(q),
    );
  }, [offers, query]);

  const shown = filtered.slice(0, visible);
  const hasMore = filtered.length > visible;

  return (
    <>
      <div className="relative mt-12 max-w-[453px]">
        <Icon
          name="search"
          className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
        />
        <input
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setVisible(PAGE_SIZE); // on repart du début à chaque recherche
          }}
          placeholder="Recherche votre offre"
          aria-label="Rechercher une offre"
          className="h-[50px] w-full rounded-lg border border-gray-300 bg-white pl-11 pr-4 text-sm placeholder:text-gray-400 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
        />
      </div>

      {filtered.length === 0 ? (
        <p className="mt-16 text-gray-500">
          Aucune offre ne correspond à votre recherche.
        </p>
      ) : (
        <div className="relative mt-14">
          <div className="space-y-5">
            {shown.map((offer) => (
              <OffreCarte
                key={offer.id}
                image={offer.image}
                titre={offer.title}
                description={offer.description}
                competences={offer.skills}
                budget={`${offer.currency} ${offer.budgetMin} - ${offer.budgetMax}`}
                deadline={offer.deadline}
                complement={{
                  icone: "sac",
                  libelle: "tâches disponibles:",
                  valeur: String(offer.availableTasks).padStart(2, "0"),
                  vert: true,
                }}
                href="/mes-offres/detail"
                menu
              />
            ))}
          </div>
          {/* Dégradé qui estompe la dernière carte, comme sur la maquette */}
          {hasMore && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-[linear-gradient(to_top,#fafafa,transparent)]"
            />
          )}
        </div>
      )}

      {hasMore && (
        <div className="relative -mt-10 text-center">
          <button
            type="button"
            onClick={() => setVisible((v) => v + PAGE_SIZE)}
            className="text-xl font-bold underline"
          >
            Voir plus ...
          </button>
        </div>
      )}
    </>
  );
}