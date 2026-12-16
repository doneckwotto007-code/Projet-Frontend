import { Button } from "@/components/ui/Button";

export function ChallengeBox() {
  return (
    <section className="mt-10 flex flex-col items-start justify-between gap-4 rounded-xl border border-sky-300 bg-sky-50 p-6 md:flex-row md:items-center md:p-8">
      <h2 className="max-w-md text-lg font-semibold">
        Relevez les défis et surpassez-vous en compétences
      </h2>
      <Button href="/delegueur/taches" className="w-full md:w-72">
        Trouver une tâche
      </Button>
    </section>
  );
}