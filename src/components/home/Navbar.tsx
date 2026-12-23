import Link from "next/link";

type LienMenu = { label: string; href: string };

const liens: LienMenu[] = [
  { label: "Chercher une tâche", href: "/taches" },
  { label: "Déléguer une tâche", href: "/delegueur" },
  { label: "Pourquoi TaskD", href: "#pourquoi" },
];

export default function Navbar() {
  return (
    <header className="mx-auto flex w-full max-w-[1440px] items-center justify-between px-6 py-4">
      <div className="flex items-center gap-8">
        <Link href="/" className="text-2xl font-bold italic text-[#0B8BE9]">
          TaskD
        </Link>
        <nav className="hidden items-center gap-6 md:flex">
          {liens.map((lien) => (
            <Link
              key={lien.label}
              href={lien.href}
              className="text-sm font-medium text-gray-800 hover:text-[#0B8BE9]"
            >
              {lien.label}
            </Link>
          ))}
        </nav>
      </div>

      <div className="flex items-center gap-3">
        <Link
          href="/inscription"
          className="rounded-md border border-gray-800 px-4 py-2 text-sm font-medium text-gray-800 hover:bg-gray-100"
        >
          S&apos;inscrire
        </Link>
        <Link
          href="/connexion"
          className="rounded-md bg-[#0B8BE9] px-4 py-2 text-sm font-medium text-white hover:bg-[#0976c8]"
        >
          Se Connecter
        </Link>
      </div>
    </header>
  );
}