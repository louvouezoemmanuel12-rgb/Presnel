"use client"

import { Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useAnimateOnScroll } from "@/hooks/use-animate-on-scroll"

const plans = [
  {
    name: "Decouverte",
    price: "0",
    period: "",
    description: "Explorez la plateforme et consultez les annonces librement.",
    features: [
      "Recherche et exploration",
      "Consultation des annonces",
      "Alertes e-mail basiques",
    ],
    cta: "Commencer gratuitement",
    featured: false,
  },
  {
    name: "Investisseur",
    price: "19",
    period: "/mois",
    description: "Pour ceux qui veulent aller plus loin dans leur analyse avant d'acheter.",
    features: [
      "Estimations detaillees",
      "Simulation de rentabilite",
      "Comparaison multi-pays",
      "Historique des prix",
      "Alertes personnalisees",
    ],
    cta: "Choisir Investisseur",
    featured: true,
  },
  {
    name: "Professionnel",
    price: "Sur mesure",
    period: "",
    description: "Pour les agences, promoteurs et gestionnaires de patrimoine.",
    features: [
      "Acces equipe illimite",
      "Mise en avant de vos biens",
      "Tableau de bord complet",
      "Acces API",
      "Accompagnement dedie",
    ],
    cta: "Nous contacter",
    featured: false,
  },
]

export function PricingSection() {
  const { ref, isVisible } = useAnimateOnScroll()

  return (
    <section id="tarifs" className="border-t border-border bg-background py-16 sm:py-24 lg:py-32">
      <div ref={ref} className="mx-auto max-w-7xl px-4 sm:px-6">
        <div
          className={`mx-auto max-w-2xl text-center ${
            isVisible ? "animate-fade-in-up" : "opacity-0"
          }`}
        >
          <p className="text-sm font-medium uppercase tracking-widest text-primary">
            Tarifs
          </p>
          <h2 className="mt-4 text-2xl font-bold tracking-tight text-foreground sm:text-3xl lg:text-5xl text-balance">
            Des formules adaptees a chaque profil.
          </h2>
          <p className="mt-4 text-sm text-muted-foreground sm:text-base text-pretty">
            {"Que vous debutiez ou que vous geriez un portefeuille, il y a une offre pour vous."}
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:mt-16 sm:gap-6 lg:grid-cols-3">
          {plans.map((plan, i) => (
            <div
              key={plan.name}
              className={`relative rounded-xl border p-6 sm:p-8 transition-all duration-300 hover:-translate-y-1 ${
                plan.featured
                  ? "border-primary/50 bg-card"
                  : "border-border bg-card hover:border-border/80"
              } ${
                isVisible ? "animate-fade-in-up" : "opacity-0"
              } animate-delay-${(i + 1) * 100}`}
            >
              {plan.featured && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="inline-flex items-center rounded-full bg-primary px-4 py-1 text-xs font-semibold text-primary-foreground">
                    Recommande
                  </span>
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-lg font-semibold text-card-foreground">{plan.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{plan.description}</p>
              </div>

              <div className="mb-6 flex items-baseline gap-1">
                {plan.price !== "Sur mesure" ? (
                  <>
                    <span className="text-3xl font-bold text-foreground sm:text-4xl">{plan.price} EUR</span>
                    {plan.period && (
                      <span className="text-sm text-muted-foreground">{plan.period}</span>
                    )}
                  </>
                ) : (
                  <span className="text-xl font-bold text-foreground sm:text-2xl">{plan.price}</span>
                )}
              </div>

              <Button
                className={`w-full transition-all duration-200 ${
                  plan.featured
                    ? "bg-primary text-primary-foreground hover:bg-primary/90"
                    : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                }`}
              >
                {plan.cta}
              </Button>

              <ul className="mt-6 flex flex-col gap-3 sm:mt-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check className={`mt-0.5 h-4 w-4 shrink-0 ${plan.featured ? "text-primary" : "text-muted-foreground"}`} />
                    <span className="text-sm text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
