"use client"

import { useAnimateOnScroll } from "@/hooks/use-animate-on-scroll"

const comparisons = [
  {
    country: "France",
    flag: "FR",
    result: "Appartement 35 m2 a Paris",
    detail: "5e arrondissement, studio renove, proche transports",
    category: "Standard",
  },
  {
    country: "Emirats Arabes Unis",
    flag: "AE",
    result: "Studio de 45 m2 a Dubai Marina",
    detail: "Vue mer partielle, piscine, salle de sport",
    category: "Standard",
  },
  {
    country: "Senegal",
    flag: "SN",
    result: "Villa 4 chambres a Dakar",
    detail: "Almadies, jardin, parking, quartier residentiel",
    category: "Luxe",
  },
  {
    country: "Portugal",
    flag: "PT",
    result: "T2 de 65 m2 a Lisbonne",
    detail: "Alfama, terrasse, renove, vue sur le Tage",
    category: "Standard",
  },
]

export function ComparisonSection() {
  const { ref, isVisible } = useAnimateOnScroll()

  return (
    <section id="pays" className="border-t border-border bg-secondary py-16 sm:py-24 lg:py-32">
      <div ref={ref} className="mx-auto max-w-7xl px-4 sm:px-6">
        <div
          className={`mx-auto max-w-2xl text-center ${
            isVisible ? "animate-fade-in-up" : "opacity-0"
          }`}
        >
          <p className="text-sm font-medium uppercase tracking-widest text-primary">
            Comparaison par pays
          </p>
          <h2 className="mt-4 text-2xl font-bold tracking-tight text-foreground sm:text-3xl lg:text-5xl text-balance">
            Un meme budget, des realites differentes.
          </h2>
          <p className="mt-4 text-sm text-muted-foreground sm:text-base text-pretty">
            {"Decouvrez ce que 200 000 EUR vous permettent d'acheter selon le pays."}
          </p>
        </div>

        <div
          className={`mt-10 mx-auto max-w-4xl sm:mt-16 ${
            isVisible ? "animate-fade-in-up animate-delay-200" : "opacity-0"
          }`}
        >
          <div className="mb-6 flex items-center justify-center gap-3 sm:mb-8">
            <span className="text-sm text-muted-foreground">Budget :</span>
            <span className="rounded-lg border border-border bg-card px-4 py-1.5 text-lg font-bold text-foreground sm:px-5 sm:py-2 sm:text-xl">
              {"200 000 EUR"}
            </span>
          </div>

          <div className="grid gap-3 sm:gap-4 sm:grid-cols-2">
            {comparisons.map((item, i) => (
              <div
                key={item.country}
                className={`group flex items-start gap-3 rounded-xl border border-border bg-card p-4 sm:gap-4 sm:p-5 transition-all duration-300 hover:border-border/80 hover:-translate-y-1 ${
                  isVisible ? "animate-fade-in-up" : "opacity-0"
                } animate-delay-${(i + 2) * 100}`}
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-secondary text-base font-bold text-muted-foreground sm:h-12 sm:w-12 sm:text-lg">
                  {item.flag}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-semibold text-card-foreground text-sm sm:text-base truncate">{item.country}</h3>
                    <span className="shrink-0 rounded-md bg-secondary px-2 py-0.5 text-[11px] font-medium text-muted-foreground">
                      {item.category}
                    </span>
                  </div>
                  <p className="mt-1 text-sm font-medium text-foreground">{item.result}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
