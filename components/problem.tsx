import { AlertTriangle, SearchX, ShieldAlert, EyeOff } from "lucide-react";

const problems = [
  {
    icon: SearchX,
    text: "Trop de resultats sans reelle personnalisation",
  },
  {
    icon: ShieldAlert,
    text: "Avis souvent trompeurs ou faux",
  },
  {
    icon: AlertTriangle,
    text: "Difficulte a trouver un prestataire rapidement en cas d'urgence",
  },
  {
    icon: EyeOff,
    text: "Les petits prestataires peinent a se faire connaitre",
  },
];

export function Problem() {
  return (
    <section id="problem" className="bg-secondary py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="mb-3 inline-block text-sm font-semibold uppercase tracking-widest text-primary">
            Le probleme
          </span>
          <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            {"Chercher un service local peut etre complique et stressant"}
          </h2>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          {problems.map((problem, index) => (
            <div
              key={index}
              className="flex items-start gap-4 rounded-2xl border border-border bg-card p-6 transition-shadow hover:shadow-md"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10">
                <problem.icon className="h-5 w-5 text-primary" />
              </div>
              <p className="text-sm leading-relaxed text-foreground">
                {problem.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
