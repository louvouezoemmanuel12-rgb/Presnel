import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Lucas, 27 ans",
    location: "Paris",
    comment:
      "J'ai trouve un plombier en moins de 5 minutes, fiable et proche de chez moi !",
    rating: 5,
  },
  {
    name: "Marie, 32 ans",
    location: "Lyon",
    comment:
      "ProxiMatch m'a fait gagner un temps fou pour trouver un coiffeur de qualite.",
    rating: 5,
  },
];

const stats = [
  {
    value: "95%",
    label: "des utilisateurs trouvent un prestataire en moins de 3 minutes",
  },
  {
    value: "4.8/5",
    label: "note moyenne sur les prestataires recommandes",
  },
];

export function Proof() {
  return (
    <section id="proof" className="bg-background py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="mb-3 inline-block text-sm font-semibold uppercase tracking-widest text-primary">
            Temoignages
          </span>
          <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            {"Ils nous font deja confiance"}
          </h2>
        </div>

        {/* Testimonials */}
        <div className="mt-14 grid gap-8 md:grid-cols-2">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="relative rounded-2xl border border-border bg-card p-8"
            >
              <Quote className="absolute top-6 right-6 h-8 w-8 text-primary/15" />

              {/* Stars */}
              <div className="flex gap-1">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 fill-primary text-primary"
                  />
                ))}
              </div>

              <p className="mt-4 text-foreground leading-relaxed">
                {`"${testimonial.comment}"`}
              </p>

              <div className="mt-6 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    {testimonial.name}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {testimonial.location}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="flex flex-col items-center rounded-2xl bg-accent p-8 text-center"
            >
              <p className="text-4xl font-bold text-accent-foreground">
                {stat.value}
              </p>
              <p className="mt-2 text-sm text-accent-foreground/70">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
