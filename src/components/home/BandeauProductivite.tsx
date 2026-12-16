import Image from "next/image";
import Link from "next/link";

export default function BandeauProductivite() {
  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-10 md:px-8">
      <div className="relative h-[240px] overflow-hidden rounded-2xl">
        <Image
          src="/images/bandeau_productivite.png"
          alt="Personne qui code sur un ordinateur"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[#0A3D75]/80" />
        <div className="relative z-10 flex h-full flex-col justify-center px-6 text-white md:px-12">
          <h2 className="max-w-sm text-2xl font-bold md:text-3xl">
            Donnez des tâches et gagnez en temps et en productivité
          </h2>
          <Link
            href="#"
            className="mt-5 w-fit rounded-md bg-[#0B8BE9] px-8 py-2 text-sm font-medium hover:bg-[#0976c8]"
          >
            Déléguer une tâche
          </Link>
        </div>
      </div>
    </section>
  );
}