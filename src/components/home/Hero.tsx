import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative mx-auto w-full max-w-[1440px] h-[600px] rounded-3xl overflow-hidden">
      <div className="relative h-[420px] overflow-hidden rounded-2xl md:h-[480px]">
        <Image
          src="/images/hero.png"
          alt="Une professionnelle qui travaille sur son ordinateur"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/45" />

        <div className="relative z-10 flex h-full flex-col justify-center px-6 text-white md:px-12">
          <h1 className="max-w-md text-3xl font-bold leading-tight md:text-4xl">
            Déléguez facilement les tâches n&apos;importe quand et n&apos;importe où
          </h1>
          <p className="mt-3 text-sm md:text-base">
            Soyez moins acculés par vos tâches !
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="#"
              className="rounded-md bg-[#0B8BE9] px-5 py-2 text-sm font-medium hover:bg-[#0976c8]"
            >
              Déléguer une tâche
            </Link>
            <Link
              href="#"
              className="rounded-md border border-white px-5 py-2 text-sm font-medium hover:bg-white/10"
            >
              Trouver une tâche
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}