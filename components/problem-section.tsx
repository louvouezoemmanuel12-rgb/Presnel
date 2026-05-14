"use client"

import { BarChart3, Scale, ShieldAlert, TrendingDown } from "lucide-react"
import { useAnimateOnScroll } from "@/hooks/use-animate-on-scroll"

const problems = [
  {
    icon: BarChart3,
    title: "Des marches opaques",
    description:
      "Les donnees immobilieres varient enormement d'un pays a l'autre. Comparer les prix entre Dakar, Paris et Dubai releve du casse-tete.",
  },
  {
    icon: ShieldAlert,
    title: "Des prix peu fiables",
    description:
      "Les estimations locales manquent souvent de transparence. Difficile de savoir si un bien est correctement evalue.",
  },
  {
    icon: Scale,
    title: "Des reglementations complexes",
    description:
      "Fiscalite, droit de propriete, frais de notaire : chaque pays a ses propres regles, et les erreurs coutent cher.",
  },
  {
    icon: TrendingDown,
    title: "Des opportunites manquees",
    description:
      "Sans vue d'ensemble sur les marches mondiaux, des milliers d'investisseurs passent a cote de biens rentables.",
  },
]

export function ProblemSection() {
  const { ref, isVisible } = useAnimateOnScroll()

  return (
    <section className="border-t border-border bg-background py-16 sm:py-24 lg:py-32">
      <div ref={ref} className="mx-auto max-w-7xl px-4 sm:px-6">
        <div
          className={`mx-auto max-w-2xl text-center transition-all duration-700 ${
            isVisible ? "animate-fade-in-up" : "opacity-0"
          }`}
        >
          <p className="text-sm font-medium uppercase tracking-widest text-primary">
            Le constat
          </p>
          <h2 className="mt-4 text-2xl font-bold tracking-tight text-foreground sm:text-3xl lg:text-5xl text-balance">
            {"Investir a l'international n'a jamais ete simple."}
          </h2>
          <p className="mt-4 text-sm text-muted-foreground sm:text-base text-pretty">
            {"Ce sont les obstacles que rencontrent chaque jour des milliers d'investisseurs."}
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:mt-16 sm:gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {problems.map((problem, i) => (
            <div
              key={problem.title}
              className={`group rounded-xl border border-border bg-card p-5 sm:p-6 transition-all duration-300 hover:border-border/80 hover:-translate-y-1 ${
                isVisible ? "animate-fade-in-up" : "opacity-0"
              } animate-delay-${(i + 1) * 100}`}
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-secondary transition-colors duration-300 group-hover:bg-primary/10 sm:h-12 sm:w-12">
                <problem.icon className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors duration-300 sm:h-6 sm:w-6" />
              </div>
              <h3 className="mt-4 text-base font-semibold text-card-foreground sm:text-lg">
                {problem.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {problem.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
