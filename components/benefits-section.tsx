import { Clock, CheckCircle, Handshake } from "lucide-react"
import { AnimateIn } from "@/components/animate-in"

const benefits = [
  {
    icon: Clock,
    title: "Gagnez du temps",
    description: "Trouvez le bon prestataire en un temps record.",
  },
  {
    icon: CheckCircle,
    title: "Decidez en toute confiance",
    description: "Avis verifies et analyse IA pour recommandations fiables.",
  },
  {
    icon: Handshake,
    title: "Soutenez les prestataires locaux",
    description:
      "Ameliorez la visibilite et la performance des commerces et artisans locaux.",
  },
]

export function BenefitsSection() {
  return (
    <section id="benefits" className="bg-secondary py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <AnimateIn className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">
            Avantages
          </p>
          <h2 className="text-2xl font-bold tracking-tight text-secondary-foreground text-balance sm:text-3xl md:text-4xl">
            {"3 raisons de l'utiliser des aujourd'hui"}
          </h2>
        </AnimateIn>

        <div className="mx-auto mt-12 grid max-w-5xl gap-6 sm:grid-cols-2 md:grid-cols-3">
          {benefits.map((benefit, i) => (
            <AnimateIn key={i} delay={i * 120}>
              <div className="group rounded-2xl border border-border bg-card p-7 transition-all duration-300 hover:shadow-xl hover:shadow-primary/5 hover:border-primary/20 hover:translate-y-[-4px]">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 transition-all duration-300 group-hover:bg-primary group-hover:shadow-lg group-hover:shadow-primary/20">
                  <benefit.icon className="h-6 w-6 text-primary transition-colors duration-300 group-hover:text-primary-foreground" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-card-foreground">
                  {benefit.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {benefit.description}
                </p>
              </div>
            </AnimateIn>
          ))}
        </div>
      </div>
    </section>
  )
}
