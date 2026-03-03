import { Search, ShieldAlert, Clock, EyeOff } from "lucide-react"
import { AnimateIn } from "@/components/animate-in"

const problems = [
  {
    icon: Search,
    text: "Trop de resultats sans reelle personnalisation",
  },
  {
    icon: ShieldAlert,
    text: "Avis souvent trompeurs ou faux",
  },
  {
    icon: Clock,
    text: "Difficulte a trouver un prestataire rapidement en cas d'urgence",
  },
  {
    icon: EyeOff,
    text: "Les petits prestataires peinent a se faire connaitre",
  },
]

export function ProblemSection() {
  return (
    <section id="problem" className="bg-accent py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <AnimateIn className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">
            Le constat
          </p>
          <h2 className="text-2xl font-bold tracking-tight text-accent-foreground text-balance sm:text-3xl md:text-4xl">
            Chercher un service local peut etre complique et stressant
          </h2>
        </AnimateIn>

        <div className="mx-auto mt-12 grid max-w-4xl gap-4 sm:grid-cols-2">
          {problems.map((problem, i) => (
            <AnimateIn key={i} delay={i * 100}>
              <div className="flex items-start gap-4 rounded-xl border border-accent-foreground/10 bg-accent-foreground/5 p-5 transition-all duration-200 hover:bg-accent-foreground/10 hover:border-accent-foreground/15 hover:translate-y-[-2px]">
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <problem.icon className="h-5 w-5 text-primary" />
                </div>
                <p className="text-sm leading-relaxed text-accent-foreground/80 sm:text-base">
                  {problem.text}
                </p>
              </div>
            </AnimateIn>
          ))}
        </div>
      </div>
    </section>
  )
}
