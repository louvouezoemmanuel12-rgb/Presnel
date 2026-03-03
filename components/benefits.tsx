import { Clock, CheckCircle2, Handshake } from "lucide-react";

const benefits = [
  {
    icon: Clock,
    title: "Gagnez du temps",
    description: "Trouvez le bon prestataire en un temps record.",
  },
  {
    icon: CheckCircle2,
    title: "Decidez en toute confiance",
    description: "Avis verifies et analyse IA pour recommandations fiables.",
  },
  {
    icon: Handshake,
    title: "Soutenez les prestataires locaux",
    description:
      "Ameliorez la visibilite et la performance des commerces et artisans locaux.",
  },
];

export function Benefits() {
  return (
    <section id="benefits" className="bg-secondary py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="mb-3 inline-block text-sm font-semibold uppercase tracking-widest text-primary">
            Avantages
          </span>
          <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            {"3 raisons de l'utiliser des aujourd'hui"}
          </h2>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="group flex flex-col items-center rounded-2xl border border-border bg-card p-8 text-center transition-all hover:border-primary/30 hover:shadow-lg"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 transition-colors group-hover:bg-primary/20">
                <benefit.icon className="h-7 w-7 text-primary" />
              </div>
              <h3 className="mt-6 text-lg font-semibold text-foreground">
                {benefit.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
