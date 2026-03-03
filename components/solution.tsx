import { CircleDot, ArrowRight, Sparkles } from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Decrivez votre besoin",
    description: "Entrez ce que vous recherchez : plombier, coiffeur, electricien...",
  },
  {
    number: "02",
    title: "L'IA analyse en temps reel",
    description:
      "Notre algorithme croise localisation, disponibilite, avis verifies et budget.",
  },
  {
    number: "03",
    title: "Recevez la meilleure recommandation",
    description:
      "Le prestataire ideal, proche et disponible immediatement, vous est propose.",
  },
];

export function Solution() {
  return (
    <section id="solution" className="bg-background py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="mb-3 inline-block text-sm font-semibold uppercase tracking-widest text-primary">
            La solution
          </span>
          <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Une application intelligente qui simplifie tout
          </h2>
          <p className="mt-4 text-pretty text-muted-foreground leading-relaxed">
            {"ProxiMatch utilise l'IA pour analyser vos besoins, votre localisation, votre budget et les avis fiables afin de vous recommander le service ideal."}
          </p>
        </div>

        {/* Steps flow */}
        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {steps.map((step, index) => (
            <div key={index} className="relative flex flex-col items-center text-center">
              {/* Connector line (desktop) */}
              {index < steps.length - 1 && (
                <div className="absolute top-8 left-[calc(50%+40px)] hidden h-px w-[calc(100%-80px)] bg-border md:block">
                  <ArrowRight className="absolute -right-2 -top-2 h-4 w-4 text-primary" />
                </div>
              )}

              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10">
                <span className="font-mono text-lg font-bold text-primary">
                  {step.number}
                </span>
              </div>

              <h3 className="mt-5 text-lg font-semibold text-foreground">
                {step.title}
              </h3>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted-foreground">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        {/* Visual CTA */}
        <div className="mt-16 flex justify-center">
          <div className="inline-flex items-center gap-3 rounded-full border border-border bg-secondary px-6 py-3">
            <Sparkles className="h-5 w-5 text-primary" />
            <span className="text-sm font-medium text-foreground">
              {"Probleme → IA → Solution en quelques secondes"}
            </span>
            <CircleDot className="h-5 w-5 text-primary" />
          </div>
        </div>
      </div>
    </section>
  );
}
