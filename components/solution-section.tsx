import { ArrowRight } from "lucide-react"

const steps = [
  {
    number: "01",
    label: "Décrivez",
    description: "Exprimez votre besoin en quelques mots : plombier, coiffeur, électricien...",
  },
  {
    number: "02",
    label: "Analyse IA",
    description: "Notre IA analyse localisation, budget, disponibilité et avis vérifiés.",
  },
  {
    number: "03",
    label: "Résultat",
    description: "Recevez la recommandation idéale : proche, fiable et disponible immédiatement.",
  },
]

export function SolutionSection() {
  return (
    <section id="solution" className="bg-background py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">
            La solution
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-foreground text-balance md:text-4xl">
            Une application intelligente qui simplifie tout
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground text-pretty">
            {"ProxiMatch utilise l'IA pour analyser vos besoins, votre localisation, votre budget et les avis fiables afin de vous recommander le service idéal."}
          </p>
        </div>

        <div className="mx-auto mt-16 grid max-w-4xl gap-8 md:grid-cols-3">
          {steps.map((step, i) => (
            <div key={i} className="relative flex flex-col items-center text-center">
              {/* Connector arrow */}
              {i < steps.length - 1 && (
                <div className="absolute right-0 top-8 hidden translate-x-1/2 md:block">
                  <ArrowRight className="h-5 w-5 text-border" />
                </div>
              )}

              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
                <span className="text-lg font-bold">{step.number}</span>
              </div>

              <h3 className="mt-5 text-xl font-semibold text-foreground">
                {step.label}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
