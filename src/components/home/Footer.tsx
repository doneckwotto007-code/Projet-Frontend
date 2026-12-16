type Colonne = { titre: string; liens: string[] };

const colonnes: Colonne[] = [
  {
    titre: "A propos",
    liens: ["Qui sommes nous", "Ce que nous proposons", "Fonctionnement", "Nouveauté"],
  },
  {
    titre: "Termes",
    liens: [
      "Confidentialité et sécurité",
      "Conditions d'utilisations",
      "Informations supplémentaires",
      "Devis d'échange",
    ],
  },
  {
    titre: "Partenaires",
    liens: ["MTN", "Google", "Alibaba", "Amazone"],
  },
];

const reseaux: string[] = ["f", "in", "t"];

export default function Footer() {
  return (
    <footer className="mt-10 bg-[#06122B] text-white">
      <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-12 md:grid-cols-4 md:px-8">
        <div>
          <p className="text-2xl font-bold italic">TaskD</p>
          <p className="mt-6 text-xs">Suivez nous sur:</p>
          <div className="mt-3 flex gap-2">
            {reseaux.map((r) => (
              <span
                key={r}
                className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-xs font-bold text-[#06122B]"
              >
                {r}
              </span>
            ))}
          </div>
        </div>

        {colonnes.map((colonne) => (
          <div key={colonne.titre}>
            <h4 className="text-sm font-semibold">{colonne.titre}</h4>
            <ul className="mt-4 space-y-3">
              {colonne.liens.map((lien) => (
                <li key={lien} className="text-xs text-gray-300">
                  {lien}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-gray-700 py-4 text-center text-xs text-gray-300">
        Student, Copyright 2022 - Tout droits réservés
      </div>
    </footer>
  );
}