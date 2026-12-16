import { SafeImage } from "@/components/ui/SafeImage";

type Benefit = {
  title: string;
  text: string;
  color: string; // classe Tailwind de la pastille
  iconPath: string; // tracé SVG de l'icône
};

const benefits: Benefit[] = [
  {
    title: "Qualité de travail",
    text: "Confiez vos tâches à des professionnels compétents et obtenez un travail soigné.",
    color: "bg-red-500",
    iconPath: "M20 6 9 17l-5-5",
  },
  {
    title: "Optimiser vos tâches",
    text: "Déléguez le répétitif et concentrez-vous sur ce qui compte vraiment.",
    color: "bg-yellow-400",
    iconPath: "M13 2 3 14h9l-1 8 10-12h-9l1-8z",
  },
  {
    title: "Transaction sécurisée",
    text: "Chaque paiement est encadré pour protéger le client comme le prestataire.",
    color: "bg-green-500",
    iconPath:
      "m21 2-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0 3 3L22 7l-3-3m-3.5 3.5L19 4",
  },
];

export function WhyTaskD() {
  return (
    // id="pourquoi" : cible du lien « Pourquoi TaskD » de la navbar
    <section
      id="pourquoi"
      className="mt-6 scroll-mt-8 grid items-center gap-8 md:grid-cols-2"
    >
      <div className="rounded-2xl bg-sky-50 p-8 md:p-12">
        <h2 className="text-2xl font-bold md:text-3xl">
          Pourquoi TaskD vous sera t-il bénéfique ?
        </h2>
        <ul className="mt-8 space-y-6">
          {benefits.map((benefit) => (
            <li key={benefit.title} className="flex gap-4">
              <span
                className={`mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded ${benefit.color}`}
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="white"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d={benefit.iconPath} />
                </svg>
              </span>
              <div>
                <h3 className="font-semibold">{benefit.title}</h3>
                <p className="mt-1 text-sm text-muted">{benefit.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="relative mx-auto aspect-square w-full max-w-md">
        <SafeImage
          src="/images/why.png"
          alt="Illustration d'un homme assis dans un fauteuil jaune avec un ordinateur"
          fill
          sizes="(min-width: 768px) 448px, 100vw"
          className="object-contain"
        />
      </div>
    </section>
  );
}

export default WhyTaskD;