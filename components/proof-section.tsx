import Image from "next/image"
import { Star, Quote } from "lucide-react"
import { AnimateIn } from "@/components/animate-in"

const testimonials = [
  {
    name: "Lucas",
    detail: "27 ans, Paris",
    comment:
      "J'ai trouve un plombier en moins de 5 minutes, fiable et proche de chez moi !",
    rating: 5,
    avatar: "/images/avatar-lucas.jpg",
  },
  {
    name: "Marie",
    detail: "32 ans, Lyon",
    comment:
      "ProxiMatch m'a fait gagner un temps fou pour trouver un coiffeur de qualite.",
    rating: 5,
    avatar: "/images/avatar-marie.jpg",
  },
]

const stats = [
  {
    value: "95%",
    label: "des utilisateurs trouvent un prestataire en moins de 3 minutes",
  },
  {
    value: "4.8/5",
    label: "note moyenne sur les prestataires recommandes",
  },
]

export function ProofSection() {
  return (
    <section id="proof" className="bg-background py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <AnimateIn className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">
            Temoignages
          </p>
          <h2 className="text-2xl font-bold tracking-tight text-foreground text-balance sm:text-3xl md:text-4xl">
            {"Ils nous font deja confiance"}
          </h2>
        </AnimateIn>

        {/* Stats */}
        <div className="mx-auto mt-10 flex max-w-2xl flex-col gap-4 sm:flex-row sm:gap-6">
          {stats.map((stat, i) => (
            <AnimateIn key={i} delay={i * 100} className="flex-1">
              <div className="rounded-2xl border border-border bg-card p-6 text-center transition-all duration-200 hover:shadow-md hover:border-primary/20">
                <p className="text-3xl font-bold text-primary sm:text-4xl">{stat.value}</p>
                <p className="mt-2 text-sm text-muted-foreground">{stat.label}</p>
              </div>
            </AnimateIn>
          ))}
        </div>

        {/* Testimonials */}
        <div className="mx-auto mt-10 grid max-w-3xl gap-6 sm:grid-cols-2">
          {testimonials.map((t, i) => (
            <AnimateIn key={i} delay={200 + i * 120}>
              <div className="rounded-2xl border border-border bg-card p-6 transition-all duration-200 hover:shadow-md hover:border-primary/20">
                <Quote className="mb-3 h-7 w-7 text-primary/20" />
                <p className="text-sm leading-relaxed text-foreground sm:text-base">
                  {`"${t.comment}"`}
                </p>
                <div className="mt-5 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Image
                      src={t.avatar}
                      alt={`Photo de ${t.name}`}
                      width={40}
                      height={40}
                      className="h-10 w-10 rounded-full object-cover border-2 border-border"
                    />
                    <div>
                      <p className="text-sm font-semibold text-foreground">
                        {t.name}
                      </p>
                      <p className="text-xs text-muted-foreground">{t.detail}</p>
                    </div>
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
            </AnimateIn>
          ))}
        </div>
      </div>
    </section>
  )
}
