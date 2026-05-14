"use client"

import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useAnimateOnScroll } from "@/hooks/use-animate-on-scroll"

export function VisionSection() {
  const { ref, isVisible } = useAnimateOnScroll()

  return (
    <section className="border-t border-border bg-secondary py-16 sm:py-24 lg:py-32">
      <div ref={ref} className="mx-auto max-w-7xl px-4 sm:px-6">
        <div
          className={`mx-auto max-w-3xl text-center ${
            isVisible ? "animate-fade-in-up" : "opacity-0"
          }`}
        >
          <p className="text-sm font-medium uppercase tracking-widest text-primary">
            Notre ambition
          </p>
          <h2 className="mt-4 text-2xl font-bold tracking-tight text-foreground sm:text-3xl lg:text-5xl text-balance">
            {"Rendre l'investissement immobilier international accessible a tous."}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:mt-6 sm:text-lg text-pretty">
            {"Nous construisons la plateforme de reference pour que chacun, ou qu'il soit, puisse investir dans l'immobilier mondial en toute confiance. Un seul outil, tous les marches."}
          </p>
          <div className="mt-8 flex flex-col items-center gap-4 sm:mt-10 sm:flex-row sm:justify-center">
            <Button
              size="lg"
              className="w-full sm:w-auto bg-primary text-primary-foreground hover:bg-primary/90 gap-2 px-6 py-5 sm:px-8 sm:py-6 text-base font-semibold transition-all duration-200 hover:scale-[1.02]"
            >
              Creer mon compte
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
