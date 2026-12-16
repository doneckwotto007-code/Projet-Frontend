import { SafeImage } from "@/components/ui/SafeImage";

const advantages = [
  "Trouvez des collaborateurs facilement",
  "Gagnez en expérience et en réflexe sur les tâches qui vous sont confiées",
  "Restez productif",
  "Économisez votre énergie et gagnez en finance comme vous voulez",
];

export function TopProfessionals() {
  return (
    <section className="mx-auto mt-16 grid w-full max-w-6xl items-center gap-10 px-6 md:grid-cols-2">
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl rounded-br-[80px] bg-orange-100">
        <SafeImage
          src="/images/pro-photo.png"
          alt="Professionnel souriant devant son ordinateur"
          fill
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover"
        />
      </div>

      <div>
        <h2 className="text-2xl font-bold md:text-3xl">
          Faites partie des professionnels les plus sollicités
        </h2>
        <p className="mt-3 text-muted">
          Recevez des tâches rapides à réaliser et gagnez en ressources
          financières autant que vous voulez
        </p>
        <ul className="mt-6 space-y-3 text-sm">
          {advantages.map((advantage) => (
            <li key={advantage} className="flex items-start gap-3">
              <svg
                className="mt-0.5 shrink-0"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#16a34a"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M20 6 9 17l-5-5" />
              </svg>
              {advantage}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default TopProfessionals;