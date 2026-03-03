import { Search, ShieldAlert, Clock, EyeOff } from "lucide-react"

const problems = [
  {
    icon: Search,
    text: "Trop de résultats sans réelle personnalisation",
  },
  {
    icon: ShieldAlert,
    text: "Avis souvent trompeurs ou faux",
  },
  {
    icon: Clock,
    text: "Difficulté à trouver un prestataire rapidement en cas d'urgence",
  },
  {
    icon: EyeOff,
    text: "Les petits prestataires peinent à se faire connaître",
  },
]

export function ProblemSection() {
  return (
    <section id="problem" className="bg-accent py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">
            Le constat
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-accent-foreground text-balance md:text-4xl">
            Chercher un service local peut être compliqué et stressant
          </h2>
        </div>

        <div className="mx-auto mt-14 grid max-w-4xl gap-6 md:grid-cols-2">
          {problems.map((problem, i) => (
            <div
              key={i}
              className="flex items-start gap-4 rounded-xl border border-border/30 bg-accent-foreground/5 p-6 transition-colors hover:bg-accent-foreground/10"
            >
              <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-primary/10">
                <problem.icon className="h-5 w-5 text-primary" />
              </div>
              <p className="text-base leading-relaxed text-accent-foreground/80">
                {problem.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
