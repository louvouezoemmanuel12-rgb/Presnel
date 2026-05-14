import { ArrowRight, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"

export function HeroSection() {
  return (
    <section className="relative flex min-h-[100dvh] items-center justify-center overflow-hidden pt-16">
      <Image
        src="/images/hero-bg.jpg"
        alt=""
        fill
        className="object-cover opacity-25"
        priority
      />
      <div className="absolute inset-0 bg-background/60" />

      <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-center px-4 py-16 text-center sm:px-6 sm:py-24 lg:py-32">
        <h1 className="max-w-4xl text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl md:text-5xl lg:text-7xl text-balance animate-fade-in-up">
          {"L'immobilier international,"}
          <br />
          <span className="text-primary">simplifie.</span>
        </h1>

        <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:mt-6 sm:text-lg md:text-xl text-pretty animate-fade-in-up animate-delay-200">
          Estimez, comparez et investissez dans plus de 150 pays.
          Une plateforme unique pour trouver le bien qui vous correspond,
          quel que soit votre budget.
        </p>

        <div className="mt-8 flex flex-col items-center gap-3 sm:mt-10 sm:flex-row sm:gap-4 w-full sm:w-auto animate-fade-in-up animate-delay-400">
          <Button
            size="lg"
            className="w-full sm:w-auto bg-primary text-primary-foreground hover:bg-primary/90 gap-2 px-6 py-5 sm:px-8 sm:py-6 text-base font-semibold transition-all duration-200 hover:scale-[1.02]"
          >
            Estimer un bien
            <ArrowRight className="h-4 w-4" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="w-full sm:w-auto gap-2 border-border bg-transparent px-6 py-5 sm:px-8 sm:py-6 text-base font-semibold text-foreground hover:bg-secondary transition-all duration-200"
          >
            <MapPin className="h-4 w-4" />
            Voir les marches
          </Button>
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 sm:mt-20 animate-fade-in-up animate-delay-600">
          {[
            { value: "150+", label: "pays couverts" },
            { value: "2M+", label: "biens references" },
            { value: "50K+", label: "utilisateurs actifs" },
          ].map((stat, i) => (
            <div key={stat.label} className="flex items-baseline gap-2">
              <span className="text-xl font-bold text-foreground sm:text-2xl">{stat.value}</span>
              <span className="text-xs text-muted-foreground sm:text-sm">{stat.label}</span>
              {i < 2 && (
                <span className="ml-6 hidden h-4 w-px bg-border sm:block" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
