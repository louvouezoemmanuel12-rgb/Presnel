import Image from "next/image"
import { ArrowRight } from "lucide-react"
import { AnimateIn } from "@/components/animate-in"

const steps = [
  {
    number: "01",
    label: "Decrivez",
    description: "Exprimez votre besoin en quelques mots : plombier, coiffeur, electricien...",
  },
  {
    number: "02",
    label: "Analyse IA",
    description: "Notre IA analyse localisation, budget, disponibilite et avis verifies.",
  },
  {
    number: "03",
    label: "Resultat",
    description: "Recevez la recommandation ideale : proche, fiable et disponible immediatement.",
  },
]

export function SolutionSection() {
  return (
    <section id="solution" className="bg-background py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <AnimateIn className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">
            La solution
          </p>
          <h2 className="text-2xl font-bold tracking-tight text-foreground text-balance sm:text-3xl md:text-4xl">
            Une application intelligente qui simplifie tout
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground text-pretty sm:text-lg">
            {"ProxiMatch utilise l'IA pour analyser vos besoins, votre localisation, votre budget et les avis fiables afin de vous recommander le service ideal."}
          </p>
        </AnimateIn>

        {/* Visual illustration */}
        <AnimateIn className="mx-auto mt-10 max-w-2xl" delay={100}>
          <div className="overflow-hidden rounded-2xl border border-border shadow-lg">
            <Image
              src="/images/solution-visual.jpg"
              alt="Illustration du processus ProxiMatch : decrire, analyser, recevoir le resultat"
              width={800}
              height={400}
              className="w-full h-auto object-cover"
            />
          </div>
        </AnimateIn>

        <div className="mx-auto mt-14 grid max-w-4xl gap-8 md:grid-cols-3">
          {steps.map((step, i) => (
            <AnimateIn key={i} delay={200 + i * 150} className="relative">
              <div className="flex flex-col items-center text-center">
                {/* Connector line for desktop */}
                {i < steps.length - 1 && (
                  <div className="absolute right-0 top-8 hidden translate-x-1/2 md:flex items-center">
                    <ArrowRight className="h-5 w-5 text-border" />
                  </div>
                )}

                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-lg shadow-primary/20 transition-transform duration-200 hover:scale-105">
                  <span className="text-lg font-bold">{step.number}</span>
                </div>

                <h3 className="mt-5 text-lg font-semibold text-foreground sm:text-xl">
                  {step.label}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </div>
            </AnimateIn>
          ))}
        </div>
      </div>
    </section>
  )
}
