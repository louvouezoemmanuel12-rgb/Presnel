import { Star, Quote } from "lucide-react"

const testimonials = [
  {
    name: "Lucas",
    detail: "27 ans, Paris",
    comment:
      "J'ai trouvé un plombier en moins de 5 minutes, fiable et proche de chez moi !",
    rating: 5,
  },
  {
    name: "Marie",
    detail: "32 ans, Lyon",
    comment:
      "ProxiMatch m'a fait gagner un temps fou pour trouver un coiffeur de qualité.",
    rating: 5,
  },
]

const stats = [
  {
    value: "95%",
    label: "des utilisateurs trouvent un prestataire en moins de 3 minutes",
  },
  {
    value: "4.8/5",
    label: "note moyenne sur les prestataires recommandés",
  },
]

export function ProofSection() {
  return (
    <section id="proof" className="bg-background py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">
            Témoignages
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-foreground text-balance md:text-4xl">
            {"Ils nous font déjà confiance"}
          </h2>
        </div>

        {/* Stats */}
        <div className="mx-auto mt-12 flex max-w-2xl flex-col gap-6 md:flex-row md:gap-12">
          {stats.map((stat, i) => (
            <div
              key={i}
              className="flex-1 rounded-2xl border border-border bg-card p-6 text-center"
            >
              <p className="text-4xl font-bold text-primary">{stat.value}</p>
              <p className="mt-2 text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="mx-auto mt-12 grid max-w-3xl gap-8 md:grid-cols-2">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="rounded-2xl border border-border bg-card p-6"
            >
              <Quote className="mb-4 h-8 w-8 text-primary/20" />
              <p className="text-base leading-relaxed text-foreground">
                {`"${t.comment}"`}
              </p>
              <div className="mt-6 flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    {t.name}
                  </p>
                  <p className="text-xs text-muted-foreground">{t.detail}</p>
                </div>
                <div className="flex gap-0.5">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star
                      key={j}
                      className="h-4 w-4 fill-primary text-primary"
                    />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
