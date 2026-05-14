"use client"

import Image from "next/image"
import { Diamond, Home, Wallet } from "lucide-react"
import { useAnimateOnScroll } from "@/hooks/use-animate-on-scroll"

const categories = [
  {
    name: "Luxe",
    icon: Diamond,
    description:
      "Quartiers premium, finitions haut de gamme, prestations exclusives. Pour les investisseurs qui cherchent le meilleur.",
    image: "/images/luxe.jpg",
    price: "A partir de 500 000 EUR",
  },
  {
    name: "Standard",
    icon: Home,
    description:
      "Confort moderne, bon emplacement, rapport qualite-prix equilibre. Le choix le plus courant pour habiter ou louer.",
    image: "/images/standard.jpg",
    price: "De 100 000 a 500 000 EUR",
  },
  {
    name: "Economique",
    icon: Wallet,
    description:
      "Accessibilite maximale, zones emergentes, budget optimise. Ideal pour un premier investissement ou la diaspora.",
    image: "/images/economique.jpg",
    price: "Moins de 100 000 EUR",
  },
]

export function ClassificationSection() {
  const { ref, isVisible } = useAnimateOnScroll()

  return (
    <section id="biens" className="border-t border-border bg-background py-16 sm:py-24 lg:py-32">
      <div ref={ref} className="mx-auto max-w-7xl px-4 sm:px-6">
        <div
          className={`mx-auto max-w-2xl text-center ${
            isVisible ? "animate-fade-in-up" : "opacity-0"
          }`}
        >
          <p className="text-sm font-medium uppercase tracking-widest text-primary">
            Nos categories
          </p>
          <h2 className="mt-4 text-2xl font-bold tracking-tight text-foreground sm:text-3xl lg:text-5xl text-balance">
            Trois niveaux de standing, un seul objectif.
          </h2>
          <p className="mt-4 text-sm text-muted-foreground sm:text-base text-pretty">
            Chaque bien est classe selon son standing, son emplacement et ses finitions pour vous aider a comparer facilement.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:mt-16 sm:gap-6 md:grid-cols-3">
          {categories.map((category, i) => (
            <div
              key={category.name}
              className={`group overflow-hidden rounded-xl border border-border bg-card transition-all duration-300 hover:border-border/80 hover:-translate-y-1 ${
                isVisible ? "animate-fade-in-up" : "opacity-0"
              } animate-delay-${(i + 1) * 100}`}
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={category.image}
                  alt={`Immobilier categorie ${category.name}`}
                  fill
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <span className="inline-flex items-center rounded-md bg-background/80 backdrop-blur-sm px-3 py-1 text-xs font-medium text-foreground">
                    {category.price}
                  </span>
                </div>
              </div>
              <div className="p-5 sm:p-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary">
                    <category.icon className="h-5 w-5 text-muted-foreground" />
                  </div>
                  <h3 className="text-lg font-bold text-card-foreground sm:text-xl">{category.name}</h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {category.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
