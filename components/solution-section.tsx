"use client"

import { Search, Layers, Globe, LineChart } from "lucide-react"
import { useAnimateOnScroll } from "@/hooks/use-animate-on-scroll"

const features = [
  {
    icon: Search,
    title: "Estimation en quelques clics",
    description:
      "Renseignez une adresse ou importez une photo : obtenez une estimation detaillee adaptee au marche local, en quelques secondes.",
  },
  {
    icon: Layers,
    title: "Classification par standing",
    description:
      "Chaque bien est classe automatiquement en Luxe, Standard ou Economique selon ses caracteristiques, son emplacement et ses finitions.",
  },
  {
    icon: Globe,
    title: "Comparaison entre pays",
    description:
      "Visualisez ce que votre budget vous permet d'acheter dans differents pays. Une meme somme, des realites tres differentes.",
  },
  {
    icon: LineChart,
    title: "Simulation de rentabilite",
    description:
      "Projetez le rendement locatif et la valorisation de chaque bien pour prendre des decisions fondees sur des chiffres concrets.",
  },
]

export function SolutionSection() {
  const { ref, isVisible } = useAnimateOnScroll()

  return (
    <section id="services" className="border-t border-border bg-secondary py-16 sm:py-24 lg:py-32">
      <div ref={ref} className="mx-auto max-w-7xl px-4 sm:px-6">
        <div
          className={`mx-auto max-w-2xl text-center ${
            isVisible ? "animate-fade-in-up" : "opacity-0"
          }`}
        >
          <p className="text-sm font-medium uppercase tracking-widest text-primary">
            Nos services
          </p>
          <h2 className="mt-4 text-2xl font-bold tracking-tight text-foreground sm:text-3xl lg:text-5xl text-balance">
            Tout ce dont vous avez besoin pour investir sereinement.
          </h2>
        </div>

        <div className="mt-10 grid gap-4 sm:mt-16 sm:gap-6 lg:grid-cols-2">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className={`group flex flex-col gap-4 rounded-xl border border-border bg-card p-5 sm:flex-row sm:gap-5 sm:p-8 transition-all duration-300 hover:border-border/80 hover:-translate-y-1 ${
                isVisible ? "animate-fade-in-up" : "opacity-0"
              } animate-delay-${(index + 1) * 100}`}
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-secondary transition-colors duration-300 group-hover:bg-primary/10 sm:h-14 sm:w-14">
                <feature.icon className="h-6 w-6 text-muted-foreground group-hover:text-primary transition-colors duration-300 sm:h-7 sm:w-7" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-card-foreground sm:text-xl">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
