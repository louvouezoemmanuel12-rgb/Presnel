import { Clock, CheckCircle, Handshake } from "lucide-react"

const benefits = [
  {
    icon: Clock,
    title: "Gagnez du temps",
    description: "Trouvez le bon prestataire en un temps record.",
  },
  {
    icon: CheckCircle,
    title: "Décidez en toute confiance",
    description: "Avis vérifiés et analyse IA pour recommandations fiables.",
  },
  {
    icon: Handshake,
    title: "Soutenez les prestataires locaux",
    description:
      "Améliorez la visibilité et la performance des commerces et artisans locaux.",
  },
]

export function BenefitsSection() {
  return (
    <section id="benefits" className="bg-secondary py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">
            Avantages
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-secondary-foreground text-balance md:text-4xl">
            {"3 raisons de l'utiliser dès aujourd'hui"}
          </h2>
        </div>

        <div className="mx-auto mt-14 grid max-w-5xl gap-8 md:grid-cols-3">
          {benefits.map((benefit, i) => (
            <div
              key={i}
              className="group rounded-2xl border border-border bg-card p-8 transition-all hover:shadow-lg hover:shadow-primary/5"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 transition-colors group-hover:bg-primary/20">
                <benefit.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mt-5 text-lg font-semibold text-card-foreground">
                {benefit.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
